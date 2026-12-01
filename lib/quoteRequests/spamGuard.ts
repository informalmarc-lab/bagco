// Protects the quote forms from bots. This matters more once the forms send email:
// without it, a bot can type anyone's address into the form and make bagsupplyco.com email them,
// which damages the domain's sender reputation.

export const HONEYPOT_FIELD = 'website' // hidden field; humans never fill it

const RATE_LIMITS: Record<string, number> = { artwork_upload: 10 } // per form; default below
const DEFAULT_RATE_LIMIT = 5 // submissions
const RATE_WINDOW_MS = 60 * 60 * 1000 // per hour, per IP
const hits = new Map<string, number[]>()

export function clientIp(request: Request): string {
  const h = request.headers
  return (
    h.get('cf-connecting-ip') ||
    h.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    h.get('x-real-ip') ||
    'unknown'
  )
}

export function rateLimited(ip: string, action = 'default'): boolean {
  const limit = RATE_LIMITS[action] ?? DEFAULT_RATE_LIMIT
  const key = `${action}:${ip}`
  const now = Date.now()
  const recent = (hits.get(key) || []).filter((t) => now - t < RATE_WINDOW_MS)
  if (recent.length >= limit) {
    hits.set(key, recent)
    return true
  }
  recent.push(now)
  hits.set(key, recent)
  if (hits.size > 5000) {
    // Keep memory bounded; drop the oldest entries.
    for (const key of Array.from(hits.keys()).slice(0, 1000)) hits.delete(key)
  }
  return false
}

export function honeypotTripped(value: unknown): boolean {
  return typeof value === 'string' && value.trim().length > 0
}

export function turnstileEnabled(): boolean {
  return Boolean((process.env.TURNSTILE_SECRET_KEY || '').trim())
}

const DEFAULT_HOSTNAMES = ['bagsupplyco.com', 'www.bagsupplyco.com']

function allowedHostnames(): string[] {
  const configured = (process.env.TURNSTILE_HOSTNAMES || '')
    .split(',')
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean)
  return configured.length ? configured : DEFAULT_HOSTNAMES
}

export async function verifyTurnstile(token: unknown, ip: string, action: string): Promise<boolean> {
  if (!turnstileEnabled()) return true
  if (typeof token !== 'string' || !token || token.length > 2048) return false
  let json: { success?: boolean; action?: string; hostname?: string }
  try {
    const body = new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY as string, response: token })
    if (ip && ip !== 'unknown') body.set('remoteip', ip)
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    })
    json = (await response.json()) as typeof json
  } catch (error) {
    // Deliberate choice: if Cloudflare itself is unreachable, let the lead through rather than lose
    // a real customer. Honeypot + rate limit still apply. A bad or missing token is always rejected.
    console.error('Turnstile verification unreachable, allowing submission:', error)
    return true
  }
  return (
    json.success === true &&
    json.action === action &&
    allowedHostnames().includes((json.hostname || '').toLowerCase())
  )
}

export type GuardResult =
  | { action: 'continue' }
  | { action: 'silent-accept' } // bot: pretend success, do nothing
  | { action: 'reject'; status: number; error: string }

export async function guardSubmission(
  request: Request,
  fields: { honeypot?: unknown; turnstileToken?: unknown; action: string },
): Promise<GuardResult> {
  if (honeypotTripped(fields.honeypot)) return { action: 'silent-accept' }
  const ip = clientIp(request)
  if (rateLimited(ip, fields.action)) {
    return {
      action: 'reject',
      status: 429,
      error: 'Too many requests. Please try again later or text us at (704) 862-9256.',
    }
  }
  if (!(await verifyTurnstile(fields.turnstileToken, ip, fields.action))) {
    return { action: 'reject', status: 403, error: 'Please complete the verification check and try again.' }
  }
  return { action: 'continue' }
}
