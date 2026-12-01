import crypto from 'crypto'
import fs from 'fs/promises'
import path from 'path'
import { mirrorQuoteToDiscord } from '@/lib/discordMirror'
import { mailConfigured, sendThreadedMail } from '@/lib/quoteRequests/mailer'
import { getRequest, type QuoteRequestRecord } from '@/lib/quoteRequests/store'

// Files live in .uploads/artwork/<UPL-id>/ (gitignored, large).
// The small index lives in .local/artwork-uploads.json alongside quote requests.
const UPLOAD_ROOT = process.env.ARTWORK_UPLOAD_DIR || path.join(process.cwd(), '.uploads', 'artwork')
const INDEX_DIR = process.env.QUOTE_REQUEST_STORE_DIR || path.join(process.cwd(), '.local')
const INDEX_PATH = path.join(INDEX_DIR, 'artwork-uploads.json')
const FIRST_SEQUENCE = 1001
const LINK_TTL_MS = 90 * 24 * 60 * 60 * 1000 // download links in Marc's email work for 90 days
const ATTACH_LIMIT_BYTES = 15 * 1024 * 1024 // attach files to Marc's email if they total ≤15 MB

export const MAX_FILES = 10
export const MAX_FILE_BYTES = 50 * 1024 * 1024 // 50 MB each
export const MAX_TOTAL_BYTES = 90 * 1024 * 1024 // Cloudflare free plan caps requests at 100 MB; leave room for form overhead
export const ALLOWED_EXTENSIONS = ['ai', 'eps', 'pdf', 'svg', 'png', 'jpg', 'jpeg', 'psd', 'tif', 'tiff', 'zip']

export type StoredFile = { name: string; storedAs: string; size: number }
export type ArtworkUpload = {
  id: string // UPL-1001
  createdAt: string
  name: string
  company: string
  email: string
  phone: string
  reference: string // what the customer typed: REQ-1001, quote #, PO #
  requestId?: string // matched REQ record, if any
  notes: string
  files: StoredFile[]
  notifiedMarc: boolean
  confirmedCustomer: boolean
  errors: string[]
}

type Index = { lastSequence: number; uploads: ArtworkUpload[] }

let lock: Promise<unknown> = Promise.resolve()
function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = lock.then(fn, fn)
  lock = run.catch(() => undefined)
  return run
}

async function readIndex(): Promise<Index> {
  try {
    return JSON.parse(await fs.readFile(INDEX_PATH, 'utf8')) as Index
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return { lastSequence: FIRST_SEQUENCE - 1, uploads: [] }
    throw error
  }
}

async function writeIndex(index: Index): Promise<void> {
  await fs.mkdir(INDEX_DIR, { recursive: true })
  const tmp = `${INDEX_PATH}.${process.pid}.tmp`
  await fs.writeFile(tmp, JSON.stringify(index, null, 2), 'utf8')
  await fs.rename(tmp, INDEX_PATH)
}

function nextId(): Promise<string> {
  return withLock(async () => {
    const index = await readIndex()
    index.lastSequence += 1
    await writeIndex(index)
    return `UPL-${index.lastSequence}`
  })
}

function saveRecord(record: ArtworkUpload): Promise<void> {
  return withLock(async () => {
    const index = await readIndex()
    const at = index.uploads.findIndex((u) => u.id === record.id)
    if (at >= 0) index.uploads[at] = record
    else index.uploads.push(record)
    await writeIndex(index)
  })
}

export async function getUpload(id: string): Promise<ArtworkUpload | null> {
  const index = await withLock(readIndex)
  return index.uploads.find((u) => u.id === id) || null
}

export function extensionOf(name: string): string {
  const match = /\.([A-Za-z0-9]+)$/.exec(name)
  return match ? match[1].toLowerCase() : ''
}

function safeFileName(name: string): string {
  const base = path.basename(name).normalize('NFKD').replace(/[^\w.\- ]+/g, '').replace(/\s+/g, '_')
  return base.replace(/^\.+/, '').slice(0, 120) || 'file'
}

export function filePathFor(upload: ArtworkUpload, file: StoredFile): string {
  return path.join(UPLOAD_ROOT, upload.id, file.storedAs)
}

// ---- Signed download links (so Marc can open files from any device without logging in) ----

function signingKey(): string {
  const key = process.env.BAGCO_ADMIN_SECRET || ''
  if (!key) throw new Error('BAGCO_ADMIN_SECRET is required to sign download links.')
  return key
}

function signature(uploadId: string, storedAs: string, exp: number): string {
  return crypto.createHmac('sha256', signingKey()).update(`${uploadId}/${storedAs}/${exp}`).digest('hex')
}

export function downloadUrl(upload: ArtworkUpload, file: StoredFile): string {
  const exp = Date.now() + LINK_TTL_MS
  const site = (process.env.SITE_URL || 'https://bagsupplyco.com').replace(/\/$/, '')
  const params = new URLSearchParams({ u: upload.id, f: file.storedAs, exp: String(exp), sig: signature(upload.id, file.storedAs, exp) })
  return `${site}/api/artwork-upload/file?${params.toString()}`
}

export function verifyDownload(uploadId: string, storedAs: string, exp: string, sig: string): boolean {
  const expNum = Number(exp)
  if (!Number.isFinite(expNum) || expNum < Date.now()) return false
  const expected = signature(uploadId, storedAs, expNum)
  if (sig.length !== expected.length) return false
  return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))
}

// ---- Main flow ----

export type IncomingUpload = {
  name: string
  company: string
  email: string
  phone: string
  reference: string
  notes: string
  files: File[]
}

function fmtSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  return `${Math.max(1, Math.round(bytes / 1024))} KB`
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function findRequestId(reference: string): string | undefined {
  const match = /REQ-?\s*(\d{4,})/i.exec(reference)
  return match ? `REQ-${match[1]}` : undefined
}

function firstName(name: string): string {
  const first = name.trim().split(/\s+/)[0] || ''
  return first.length < 2 ? '' : first.charAt(0).toUpperCase() + first.slice(1)
}

/** Saves files, then notifies Marc (email + Discord) and confirms to the customer. Throws only if files can't be saved. */
export async function handleUpload(input: IncomingUpload): Promise<ArtworkUpload> {
  const id = await nextId()
  const dir = path.join(UPLOAD_ROOT, id)
  await fs.mkdir(dir, { recursive: true })

  const used = new Set<string>()
  const files: StoredFile[] = []
  for (const file of input.files) {
    let storedAs = safeFileName(file.name)
    for (let n = 2; used.has(storedAs.toLowerCase()); n += 1) {
      const ext = extensionOf(storedAs)
      storedAs = `${storedAs.replace(new RegExp(`\\.${ext}$`), '')}-${n}${ext ? `.${ext}` : ''}`
    }
    used.add(storedAs.toLowerCase())
    await fs.writeFile(path.join(dir, storedAs), Buffer.from(await file.arrayBuffer()))
    files.push({ name: file.name.slice(0, 200), storedAs, size: file.size })
  }

  const requestId = findRequestId(input.reference)
  const request = requestId ? await getRequest(requestId) : null

  const record: ArtworkUpload = {
    id,
    createdAt: new Date().toISOString(),
    name: input.name,
    company: input.company,
    email: input.email,
    phone: input.phone,
    reference: input.reference,
    requestId: request ? request.id : undefined,
    notes: input.notes.slice(0, 2000),
    files,
    notifiedMarc: false,
    confirmedCustomer: false,
    errors: [],
  }
  await saveRecord(record)

  // Notifications must never lose the upload; record errors instead of throwing.
  await notifyDiscord(record).catch((e) => record.errors.push(`discord: ${String(e)}`))
  if (mailConfigured()) {
    await emailMarc(record, request)
      .then(() => (record.notifiedMarc = true))
      .catch((e) => record.errors.push(`marc email: ${e instanceof Error ? e.message : String(e)}`))
    await emailCustomer(record, request)
      .then(() => (record.confirmedCustomer = true))
      .catch((e) => record.errors.push(`customer email: ${e instanceof Error ? e.message : String(e)}`))
  } else {
    record.errors.push('SMTP not configured; no emails sent.')
  }
  await saveRecord(record)
  return record
}

function threadHeaders(request: QuoteRequestRecord | null) {
  if (!request) return {}
  return { inReplyTo: request.email.messageId, references: [request.email.messageId] }
}

function newMessageId(id: string): string {
  const domain = (process.env.SMTP_USER || '').split('@')[1] || 'bagsupplyco.com'
  return `<${id}.${crypto.randomBytes(6).toString('hex')}@${domain}>`
}

async function emailMarc(record: ArtworkUpload, request: QuoteRequestRecord | null): Promise<void> {
  const to = (process.env.QUOTE_BCC || process.env.SMTP_USER || '').trim()
  if (!to) throw new Error('No QUOTE_BCC/SMTP_USER to notify.')
  const total = record.files.reduce((sum, f) => sum + f.size, 0)
  const attach = total <= ATTACH_LIMIT_BYTES
  const links = record.files.map((f) => ({ f, url: downloadUrl(record, f) }))
  const who = `${record.name}${record.company ? ` (${record.company})` : ''}`
  const subject = request ? `Re: ${request.email.subject}` : `Artwork received ${record.id} – ${record.company || record.name}`

  const text = [
    `New artwork upload ${record.id} from ${who}`,
    `Email: ${record.email}${record.phone ? ` | Phone: ${record.phone}` : ''}`,
    `Reference: ${record.reference || 'none given'}${request ? ` (matched ${request.id})` : ''}`,
    ...(record.notes ? [`Notes: ${record.notes}`] : []),
    '',
    `Files (${record.files.length}, ${fmtSize(total)})${attach ? ' – also attached' : ''}:`,
    ...links.map(({ f, url }) => `- ${f.name} (${fmtSize(f.size)}): ${url}`),
    '',
    'Download links work for 90 days. Files are also on the server in .uploads/artwork/' + record.id,
  ].join('\n')
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:#222">
<p><b>New artwork upload ${record.id}</b> from ${escapeHtml(who)}<br>
Email: ${escapeHtml(record.email)}${record.phone ? ` | Phone: ${escapeHtml(record.phone)}` : ''}<br>
Reference: ${escapeHtml(record.reference || 'none given')}${request ? ` (matched ${request.id})` : ''}</p>
${record.notes ? `<p>Notes: ${escapeHtml(record.notes)}</p>` : ''}
<p>Files (${record.files.length}, ${fmtSize(total)})${attach ? ' – also attached' : ''}:</p>
<ul>${links.map(({ f, url }) => `<li><a href="${escapeHtml(url)}">${escapeHtml(f.name)}</a> (${fmtSize(f.size)})</li>`).join('')}</ul>
<p style="color:#666">Download links work for 90 days.</p></div>`

  await sendThreadedMail({
    to,
    subject,
    text,
    html,
    messageId: newMessageId(`${record.id}-internal`),
    ...threadHeaders(request),
    bcc: null,
    attachments: attach ? record.files.map((f) => ({ filename: f.name, path: filePathFor(record, f) })) : undefined,
  })
}

async function emailCustomer(record: ArtworkUpload, request: QuoteRequestRecord | null): Promise<void> {
  const greetingName = firstName(record.name)
  const subject = request ? `Re: ${request.email.subject}` : `BagSupplyCo – we received your artwork (${record.id})`
  const fileLines = record.files.map((f) => f.name)
  const intro = `Thanks — I received your artwork${request ? ` for quote request ${request.id}` : ''}. I’ll review it and follow up if anything needs to change before we set up your order.`
  const text = [
    greetingName ? `Hi ${greetingName},` : 'Hi there,',
    '',
    intro,
    '',
    'Files received:',
    ...fileLines.map((n) => `  • ${n}`),
    '',
    'If you need to send another version, just reply to this email.',
    '',
    'Marc Castella',
    'VP of Operations, BagSupplyCo',
    '704-862-9256 | bagsupplyco.com',
  ].join('\n')
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#222;max-width:600px">
<p>${escapeHtml(greetingName ? `Hi ${greetingName},` : 'Hi there,')}</p>
<p>${escapeHtml(intro)}</p>
<p style="margin-bottom:6px">Files received:</p>
<ul>${fileLines.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}</ul>
<p>If you need to send another version, just reply to this email.</p>
<p>Marc Castella<br>VP of Operations, BagSupplyCo<br>704-862-9256 | <a href="https://bagsupplyco.com">bagsupplyco.com</a></p></div>`

  await sendThreadedMail({
    to: record.email,
    subject,
    text,
    html,
    messageId: newMessageId(record.id),
    ...threadHeaders(request),
    bcc: null, // Marc already gets the internal notice in the same thread
  })
}

async function notifyDiscord(record: ArtworkUpload): Promise<void> {
  const total = record.files.reduce((sum, f) => sum + f.size, 0)
  const body = {
    username: 'Bag Supply Co Artwork',
    allowed_mentions: { parse: [] },
    content: [
      `🎨 Artwork upload ${record.id}${record.requestId ? ` for ${record.requestId}` : ''} from ${record.name}${record.company ? ` (${record.company})` : ''} – ${record.email}`,
      `Reference: ${record.reference || 'none'} | ${record.files.length} file(s), ${fmtSize(total)}: ${record.files.map((f) => f.name).join(', ')}`.slice(0, 1500),
      'Download links are in your email.',
    ].join('\n'),
  }
  const url = process.env.QUOTE_WEBHOOK_URL
  await Promise.all([
    url
      ? fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), cache: 'no-store' })
      : Promise.resolve(),
    mirrorQuoteToDiscord(body),
  ])
}

export async function listUploadsForRequest(requestId: string): Promise<ArtworkUpload[]> {
  const index = await withLock(readIndex)
  return index.uploads.filter((u) => u.requestId === requestId)
}
