import crypto from 'crypto'
import { buildConfirmationEmail, buildSubject } from '@/lib/quoteRequests/email'
import { mailConfigured, sendThreadedMail } from '@/lib/quoteRequests/mailer'
import {
  createRequest,
  getRequest,
  listQueued,
  newPageToken,
  recentRequestFor,
  updateRequest,
  type QuoteRequestRecord,
} from '@/lib/quoteRequests/store'

export { HONEYPOT_FIELD, guardSubmission } from '@/lib/quoteRequests/spamGuard'
export type { QuoteRequestRecord } from '@/lib/quoteRequests/store'

const MAX_ATTEMPTS = 3
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000 // same email within 10 min → no second confirmation
const STALE_AFTER_MS = 3 * 24 * 60 * 60 * 1000 // never send a confirmation more than 3 days late
// Confirmations go out 8am–6pm ET; overnight requests wait for the 8am cron run.
// Override with QUOTE_SEND_HOURS="8-18" (24h clock, ET). "0-24" = send any time.
function sendHours(): [number, number] {
  const match = /^(\d{1,2})-(\d{1,2})$/.exec((process.env.QUOTE_SEND_HOURS || '').trim())
  if (match) return [Number(match[1]), Number(match[2])]
  return [8, 18]
}

export type NewQuoteRequest = {
  source: QuoteRequestRecord['source']
  customer: QuoteRequestRecord['customer']
  summary: string
  detailLines: string[]
  notes?: string
}

export function confirmationsEnabled(): boolean {
  return (process.env.QUOTE_CONFIRM_ENABLED || '').trim().toLowerCase() === 'true' && mailConfigured()
}

export function isBusinessHours(now = new Date()): boolean {
  const hour = Number(
    new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', hourCycle: 'h23' }).format(now),
  )
  const [start, end] = sendHours()
  return hour >= start && hour < end
}

function newMessageId(id: string): string {
  const domain = (process.env.SMTP_USER || '').split('@')[1] || 'bagsupplyco.com'
  return `<${id}.${crypto.randomBytes(6).toString('hex')}@${domain}>`
}

/**
 * Saves the request and sends the confirmation now (business hours) or leaves it queued
 * for the cron drain. Never throws: a mail problem must not lose the lead or break the form.
 */
export async function recordQuoteRequest(input: NewQuoteRequest): Promise<QuoteRequestRecord | null> {
  try {
    const duplicate = await recentRequestFor(input.customer.email, DUPLICATE_WINDOW_MS)
    const enabled = confirmationsEnabled()

    const record = await createRequest((id) => ({
      token: newPageToken(),
      progress: 'received',
      createdAt: new Date().toISOString(),
      source: input.source,
      customer: input.customer,
      summary: input.summary,
      detailLines: input.detailLines,
      notes: (input.notes || '').slice(0, 1000),
      email: {
        status: !enabled || duplicate ? 'skipped' : 'queued',
        messageId: duplicate ? duplicate.email.messageId : newMessageId(id),
        subject: buildSubject(id, input.summary),
        attempts: 0,
        lastError: duplicate ? `Duplicate of ${duplicate.id}; no second confirmation sent.` : enabled ? undefined : 'Confirmations disabled.',
      },
    }))

    if (record.email.status === 'queued' && isBusinessHours()) {
      return (await sendConfirmation(record.id)) || record
    }
    return record
  } catch (error) {
    console.error('recordQuoteRequest failed:', error)
    return null
  }
}

export async function sendConfirmation(id: string): Promise<QuoteRequestRecord | null> {
  const record = await getRequest(id)
  if (!record || record.email.status !== 'queued') return record

  // Mark the attempt before sending so a crash mid-send can't loop forever.
  await updateRequest(id, (r) => {
    r.email.attempts += 1
  })

  try {
    const { text, html } = buildConfirmationEmail(record)
    const result = await sendThreadedMail({
      to: record.customer.email,
      subject: record.email.subject,
      text,
      html,
      messageId: record.email.messageId,
    })
    return updateRequest(id, (r) => {
      r.email.status = 'sent'
      r.email.sentAt = new Date().toISOString()
      r.email.savedToSent = result.savedToSent
      r.email.lastError = result.sentFolderError ? `Sent OK; Sent-folder copy failed: ${result.sentFolderError}` : undefined
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    const updated = await updateRequest(id, (r) => {
      r.email.lastError = message
      if (r.email.attempts >= MAX_ATTEMPTS) r.email.status = 'failed'
    })
    if (updated?.email.status === 'failed') await alertDiscord(updated)
    return updated
  }
}

/** Called every 5 minutes by cron. Sends queued confirmations during business hours. */
export async function drainOutbox(): Promise<{ sent: number; failed: number; skipped: number; waiting: number }> {
  const totals = { sent: 0, failed: 0, skipped: 0, waiting: 0 }
  const queued = await listQueued()
  if (!queued.length) return totals

  if (!confirmationsEnabled()) {
    totals.waiting = queued.length
    return totals
  }
  if (!isBusinessHours()) {
    totals.waiting = queued.length
    return totals
  }

  for (const item of queued) {
    if (Date.now() - Date.parse(item.createdAt) > STALE_AFTER_MS) {
      await updateRequest(item.id, (r) => {
        r.email.status = 'skipped'
        r.email.lastError = 'Too old to auto-confirm; follow up manually.'
      })
      totals.skipped += 1
      continue
    }
    const result = await sendConfirmation(item.id)
    if (result?.email.status === 'sent') totals.sent += 1
    else if (result?.email.status === 'failed') totals.failed += 1
    else totals.waiting += 1
  }
  return totals
}

async function alertDiscord(record: QuoteRequestRecord): Promise<void> {
  const url = process.env.QUOTE_WEBHOOK_URL
  if (!url) return
  await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    cache: 'no-store',
    body: JSON.stringify({
      username: 'Bag Supply Co Quotes',
      allowed_mentions: { parse: [] },
      content: `⚠️ Confirmation email for ${record.id} (${record.customer.name}, ${record.customer.email}) FAILED after ${record.email.attempts} tries: ${record.email.lastError || 'unknown error'}. Email them manually.`,
    }),
  }).catch((error) => console.error('Discord alert failed:', error))
}

export function requestPageUrl(record: QuoteRequestRecord): string {
  if (!record.token) return ''
  const site = (process.env.SITE_URL || 'https://bagsupplyco.com').replace(/\/$/, '')
  return `${site}/q/${record.token}`
}
