import nodemailer from 'nodemailer'
import MailComposer from 'nodemailer/lib/mail-composer'
import { ImapFlow } from 'imapflow'

export type OutgoingMail = {
  to: string
  subject: string
  text: string
  html: string
  messageId: string
  inReplyTo?: string
  references?: string[]
  /** undefined = use QUOTE_BCC from env; null = no Bcc */
  bcc?: string | null
  attachments?: Array<{ filename: string; path: string }>
}

export type SendResult = { savedToSent: boolean; sentFolderError?: string }

function env(name: string): string {
  return (process.env[name] || '').trim()
}

export function mailConfigured(): boolean {
  return Boolean(env('SMTP_HOST') && env('SMTP_USER') && env('SMTP_PASS'))
}

function fromAddress() {
  return { name: env('QUOTE_FROM_NAME') || 'Marc Castella | BagSupplyCo', address: env('SMTP_USER') }
}

// Sends from Marc's real mailbox (not a no-reply) so customer replies land in his inbox,
// then saves the exact same message into his Sent folder so the Mail app shows the whole thread.
export async function sendThreadedMail(mail: OutgoingMail): Promise<SendResult> {
  if (!mailConfigured()) throw new Error('SMTP is not configured (SMTP_HOST / SMTP_USER / SMTP_PASS).')

  const from = fromAddress()
  const bcc = mail.bcc === undefined ? env('QUOTE_BCC') : mail.bcc || ''

  const composer = new MailComposer({
    from,
    to: mail.to,
    bcc: bcc || undefined,
    replyTo: from,
    subject: mail.subject,
    text: mail.text,
    html: mail.html,
    messageId: mail.messageId,
    inReplyTo: mail.inReplyTo,
    references: mail.references,
    date: new Date(),
    attachments: mail.attachments,
  })
  const compiled = composer.compile()
  const envelope = compiled.getEnvelope() // includes the Bcc recipient; the Bcc header itself is stripped
  const raw = await compiled.build()

  const port = Number(env('SMTP_PORT') || 465)
  const transporter = nodemailer.createTransport({
    host: env('SMTP_HOST'),
    port,
    secure: port === 465,
    auth: { user: env('SMTP_USER'), pass: env('SMTP_PASS') },
    connectionTimeout: 15_000,
    greetingTimeout: 15_000,
    socketTimeout: 30_000,
  })

  await transporter.sendMail({ envelope, raw })

  // The email is already sent at this point; a Sent-folder failure must not cause a resend.
  try {
    await appendToSent(raw)
    return { savedToSent: true }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    console.error('Quote confirmation sent, but saving to Sent failed:', message)
    return { savedToSent: false, sentFolderError: message }
  }
}

async function appendToSent(raw: Buffer): Promise<void> {
  const host = env('IMAP_HOST') || env('SMTP_HOST')
  const folder = env('IMAP_SENT_FOLDER') || 'Sent'
  const client = new ImapFlow({
    host,
    port: Number(env('IMAP_PORT') || 993),
    secure: true,
    auth: { user: env('SMTP_USER'), pass: env('SMTP_PASS') },
    logger: false,
  })
  await client.connect()
  try {
    await client.append(folder, raw, ['\\Seen'])
  } finally {
    await client.logout().catch(() => undefined)
  }
}
