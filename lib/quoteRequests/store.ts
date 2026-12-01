import fs from 'fs/promises'
import path from 'path'

// Quote requests hold customer contact info, so they live in .local/ (gitignored),
// never in data/ (which is committed).
const STORE_DIR = process.env.QUOTE_REQUEST_STORE_DIR || path.join(process.cwd(), '.local')
const STORE_PATH = path.join(STORE_DIR, 'quote-requests.json')
const FIRST_SEQUENCE = 1001

import crypto from 'crypto'

export type QuoteRequestStatus = 'queued' | 'sent' | 'failed' | 'skipped'

// Customer-facing progress shown on their private request page. Marc changes it in /admin/requests.
export const PROGRESS_STEPS = ['received', 'quote_sent', 'approved', 'in_production', 'shipped'] as const
export type RequestProgress = (typeof PROGRESS_STEPS)[number] | 'closed'
export const PROGRESS_LABELS: Record<RequestProgress, string> = {
  received: 'Request received',
  quote_sent: 'Quote sent',
  approved: 'Approved',
  in_production: 'In production',
  shipped: 'Shipped',
  closed: 'Closed',
}

/** Unguessable token for the customer's private page (bagsupplyco.com/q/<token>). */
export function newPageToken(): string {
  return crypto.randomBytes(16).toString('base64url')
}

export type QuoteRequestRecord = {
  id: string // REQ-1001
  token?: string // private page token; older records may not have one
  progress?: RequestProgress // defaults to 'received'
  progressUpdatedAt?: string
  createdAt: string
  source: 'makeyourquote' | 'generic-quote'
  customer: { name: string; company: string; email: string; phone: string }
  summary: string // short label used in the subject, e.g. "#25 Custom Print"
  detailLines: string[] // what the customer asked for, repeated back in the email
  notes: string
  email: {
    status: QuoteRequestStatus
    messageId: string // RFC 5322 Message-ID of the confirmation; later emails reply to this
    subject: string
    attempts: number
    lastError?: string
    sentAt?: string
    savedToSent?: boolean
  }
}

type Store = { lastSequence: number; requests: QuoteRequestRecord[] }

// Single PM2 process, so an in-process promise chain is enough to serialize writes.
let lock: Promise<unknown> = Promise.resolve()
function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = lock.then(fn, fn)
  lock = run.catch(() => undefined)
  return run
}

async function readStore(): Promise<Store> {
  try {
    const raw = await fs.readFile(STORE_PATH, 'utf8')
    const parsed = JSON.parse(raw) as Store
    return { lastSequence: parsed.lastSequence || FIRST_SEQUENCE - 1, requests: parsed.requests || [] }
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return { lastSequence: FIRST_SEQUENCE - 1, requests: [] }
    }
    throw error
  }
}

async function writeStore(store: Store): Promise<void> {
  await fs.mkdir(STORE_DIR, { recursive: true })
  const tmp = `${STORE_PATH}.${process.pid}.tmp`
  await fs.writeFile(tmp, JSON.stringify(store, null, 2), 'utf8')
  await fs.rename(tmp, STORE_PATH)
}

export function createRequest(
  build: (id: string) => Omit<QuoteRequestRecord, 'id'>,
): Promise<QuoteRequestRecord> {
  return withLock(async () => {
    const store = await readStore()
    store.lastSequence += 1
    const id = `REQ-${store.lastSequence}`
    const record: QuoteRequestRecord = { id, ...build(id) }
    store.requests.push(record)
    await writeStore(store)
    return record
  })
}

export function updateRequest(
  id: string,
  update: (record: QuoteRequestRecord) => void,
): Promise<QuoteRequestRecord | null> {
  return withLock(async () => {
    const store = await readStore()
    const record = store.requests.find((item) => item.id === id)
    if (!record) return null
    update(record)
    await writeStore(store)
    return record
  })
}

export async function listQueued(): Promise<QuoteRequestRecord[]> {
  const store = await withLock(readStore)
  return store.requests.filter((item) => item.email.status === 'queued')
}

export async function getRequest(id: string): Promise<QuoteRequestRecord | null> {
  const store = await withLock(readStore)
  return store.requests.find((item) => item.id === id) || null
}

// True if this email already submitted a request within the window (blocks double-submits).
export async function recentRequestFor(email: string, withinMs: number): Promise<QuoteRequestRecord | null> {
  const store = await withLock(readStore)
  const cutoff = Date.now() - withinMs
  const target = email.toLowerCase()
  for (let i = store.requests.length - 1; i >= 0; i -= 1) {
    const item = store.requests[i]
    if (Date.parse(item.createdAt) < cutoff) break
    if (item.customer.email.toLowerCase() === target) return item
  }
  return null
}

export async function getRequestByToken(token: string): Promise<QuoteRequestRecord | null> {
  if (!/^[A-Za-z0-9_-]{16,64}$/.test(token)) return null
  const store = await withLock(readStore)
  const found = store.requests.find((item) => item.token && item.token.length === token.length && item.token === token)
  return found || null
}

export async function listRequests(): Promise<QuoteRequestRecord[]> {
  const store = await withLock(readStore)
  return [...store.requests].reverse()
}
