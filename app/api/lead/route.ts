import { NextResponse } from 'next/server'
import { submitLeadToWebhook } from '@/lib/leadWebhook'
import { guardSubmission, recordQuoteRequest } from '@/lib/quoteRequests'

type LeadRequestBody = {
  form_type?: 'quote' | 'quote_draft' | 'contact'
  payload?: Record<string, unknown>
  website?: string // honeypot
  turnstileToken?: string
}

function str(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

// Turns the generic quote tool's payload into the lines repeated back to the customer.
function genericQuoteDetails(payload: Record<string, unknown>) {
  const lines: string[] = []
  const bagTypes = Array.isArray(payload.bag_types) ? payload.bag_types.map(str).filter(Boolean) : []
  const sizes = Array.isArray(payload.sizes) ? (payload.sizes as Array<Record<string, unknown>>) : []

  if (str(payload.business_type)) lines.push(`Business type: ${str(payload.business_type)}`)
  if (sizes.length) {
    for (const row of sizes.slice(0, 12)) {
      const cases = Number(row.cases) || 0
      lines.push(`${str(row.type)}, ${str(row.size)}: ${cases} ${cases === 1 ? 'case' : 'cases'}`)
    }
  } else if (bagTypes.length) {
    lines.push(`Bag type: ${bagTypes.join(', ')}`)
  }
  const printOption = str(payload.print_option)
  const printColors = str(payload.print_colors) || (typeof payload.print_colors === 'number' ? String(payload.print_colors) : '')
  if (printOption) lines.push(`Printing: ${printOption}${printColors ? ` (${printColors} color${printColors === '1' ? '' : 's'})` : ''}`)
  if (str(payload.artwork_ready)) lines.push(`Artwork: ${str(payload.artwork_ready)}`)
  if (str(payload.shipping_type)) lines.push(`Shipping: ${str(payload.shipping_type)}`)

  const custom = printOption && !/no print|not sure/i.test(printOption)
  const first = bagTypes[0] || 'Paper Bags'
  const summary = `${first}${bagTypes.length > 1 ? ' + more' : ''}${custom ? ' Custom Print' : ''}`
  return { lines, summary }
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  let body: LeadRequestBody

  try {
    body = (await request.json()) as LeadRequestBody
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 })
  }

  const formType = body.form_type
  const payload = body.payload

  // Only the full quote form carries the bot check; drafts and contact forms are unchanged.
  if (formType === 'quote') {
    const guard = await guardSubmission(request, { honeypot: body.website, turnstileToken: body.turnstileToken, action: 'generic_quote' })
    if (guard.action === 'silent-accept') return NextResponse.json({ ok: true })
    if (guard.action === 'reject') return NextResponse.json({ error: guard.error }, { status: guard.status })
  }

  if (formType !== 'quote' && formType !== 'quote_draft' && formType !== 'contact') {
    return NextResponse.json({ error: 'form_type must be "quote", "quote_draft", or "contact".' }, { status: 400 })
  }
  if (!payload || typeof payload !== 'object') {
    return NextResponse.json({ error: 'payload object is required.' }, { status: 400 })
  }

  if (formType === 'quote_draft') {
    const hasContactInfo = ['name', 'email', 'phone', 'company'].some((key) => {
      const value = payload[key]
      return typeof value === 'string' && value.trim().length > 0
    })

    if (!hasContactInfo) {
      return NextResponse.json({ error: 'At least one contact field is required.' }, { status: 400 })
    }
  }

  const email = typeof payload.email === 'string' ? payload.email.trim() : ''
  if (formType !== 'quote_draft' && (!email || !EMAIL_REGEX.test(email))) {
    return NextResponse.json({ error: 'Valid email is required.' }, { status: 400 })
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : ''
  if (formType !== 'quote_draft' && !name) {
    return NextResponse.json({ error: 'Name is required.' }, { status: 400 })
  }

  let webhookPayload = payload
  if (formType === 'quote') {
    const { lines, summary } = genericQuoteDetails(payload)
    const quoteRequest = await recordQuoteRequest({
      source: 'generic-quote',
      customer: { name, company: str(payload.company), email, phone: str(payload.phone) },
      summary,
      detailLines: lines,
      notes: str(payload.notes),
    })
    if (quoteRequest) {
      webhookPayload = { request_id: quoteRequest.id, confirmation_email: quoteRequest.email.status, ...payload }
    }
  }

  const result = await submitLeadToWebhook(formType, webhookPayload)
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status })
  }

  return NextResponse.json({ ok: true })
}
