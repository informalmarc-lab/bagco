import { type QuoteRequestRecord } from '@/lib/quoteRequests/store'

// Customer-facing copy rules (Marc's standing rules):
// - Never name the manufacturer. BagSupplyCo only.
// - No prices in the confirmation; Marc sends the formal quote himself.
// - No discount or promo codes.

const PHONE = '704-862-9256'
const SITE = 'bagsupplyco.com'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function firstName(name: string): string {
  const first = name.trim().split(/\s+/)[0] || ''
  // Don't greet "Hi JOHN" or "Hi j" awkwardly; fall back to a neutral greeting.
  if (first.length < 2) return ''
  return first.charAt(0).toUpperCase() + first.slice(1)
}

export function buildSubject(id: string, summary: string): string {
  return `BagSupplyCo quote request ${id} – ${summary}`.slice(0, 160)
}

export function buildConfirmationEmail(record: QuoteRequestRecord): { text: string; html: string } {
  const greetingName = firstName(record.customer.name)
  const greeting = greetingName ? `Hi ${greetingName},` : 'Hi there,'
  const site = (process.env.SITE_URL || 'https://bagsupplyco.com').replace(/\/$/, '')
  const pageUrl = record.token ? `${site}/q/${record.token}` : ''
  const uploadBase = (process.env.ARTWORK_UPLOAD_URL || '').trim()
  const uploadUrl = uploadBase ? `${uploadBase}${uploadBase.includes('?') ? '&' : '?'}ref=${encodeURIComponent(record.id)}` : ''

  const intro =
    'Thanks for reaching out to BagSupplyCo. I received your quote request and I’m putting together your formal quote now.'
  const estimateNote =
    record.source === 'makeyourquote'
      ? 'The estimate on our website is a starting point. Your formal quote will confirm final pricing, setup charges, and shipping.'
      : ''
  const pageLine = pageUrl ? `Your request page (check status and upload your artwork): ${pageUrl}` : ''
  const artworkLine = pageUrl
    ? 'If anything above is wrong, just reply to this email.'
    : uploadUrl
    ? `If anything above is wrong, just reply to this email. If your artwork or logo is ready, you can send it here: ${uploadUrl}`
    : 'If anything above is wrong, or your artwork or logo is ready, just reply to this email and attach it.'
  const threadLine = `Your request number is ${record.id}. Replying to this email keeps everything in one thread.`

  const text = [
    greeting,
    '',
    intro,
    '',
    'Here’s what you asked for:',
    ...record.detailLines.map((line) => `  • ${line}`),
    ...(record.notes ? [`  • Notes: ${record.notes}`] : []),
    '',
    ...(estimateNote ? [estimateNote, ''] : []),
    ...(pageLine ? [pageLine, ''] : []),
    artworkLine,
    '',
    threadLine,
    '',
    'Marc Castella',
    'VP of Operations, BagSupplyCo',
    `${PHONE} | ${SITE}`,
  ].join('\n')

  const p = (content: string) => `<p style="margin:0 0 14px">${content}</p>`
  const pageHtml = pageUrl
    ? `<a href="${escapeHtml(pageUrl)}" style="display:inline-block;background:#1E4D2B;color:#ffffff;text-decoration:none;font-weight:bold;padding:10px 18px;border-radius:6px">View your request &amp; upload artwork</a>`
    : ''
  const artworkHtml = pageUrl
    ? escapeHtml(artworkLine)
    : uploadUrl
    ? `If anything above is wrong, just reply to this email. If your artwork or logo is ready, you can send it here: <a href="${escapeHtml(uploadUrl)}">${escapeHtml(uploadUrl)}</a>`
    : escapeHtml(artworkLine)

  const html = `<!DOCTYPE html>
<html><body style="margin:0;padding:0;background:#ffffff">
<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#222;max-width:600px;padding:16px">
${p(escapeHtml(greeting))}
${p(escapeHtml(intro))}
<p style="margin:0 0 6px">Here’s what you asked for:</p>
<ul style="margin:0 0 14px;padding-left:20px">
${record.detailLines.map((line) => `<li>${escapeHtml(line)}</li>`).join('\n')}
${record.notes ? `<li>Notes: ${escapeHtml(record.notes)}</li>` : ''}
</ul>
${estimateNote ? p(escapeHtml(estimateNote)) : ''}
${pageHtml ? `<p style="margin:0 0 18px">${pageHtml}</p>` : ''}
${p(artworkHtml)}
${p(escapeHtml(threadLine))}
<p style="margin:18px 0 0">Marc Castella<br>VP of Operations, BagSupplyCo<br>${PHONE} | <a href="https://${SITE}">${SITE}</a></p>
</div>
</body></html>`

  return { text, html }
}
