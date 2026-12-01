import crypto from 'crypto'
import { NextResponse } from 'next/server'
import { drainOutbox } from '@/lib/quoteRequests'

export const dynamic = 'force-dynamic'

function authorized(request: Request): boolean {
  const secret = (process.env.CRON_SECRET || '').trim()
  const given = request.headers.get('x-cron-secret') || ''
  if (!secret || given.length !== secret.length) return false
  return crypto.timingSafeEqual(Buffer.from(given), Buffer.from(secret))
}

// Cron hits this every 5 minutes from the server itself:
//   curl -fsS -X POST -H "x-cron-secret: <CRON_SECRET>" http://127.0.0.1:3000/api/internal/quote-outbox
export async function POST(request: Request) {
  if (!authorized(request)) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  const totals = await drainOutbox()
  return NextResponse.json({ ok: true, ...totals })
}
