'use client'

import { FormEvent, useState } from 'react'
import { Heading } from '@/components/ui'

type NewsletterSignupProps = {
  heading: string
  subheading: string
  microcopy: string
  source: string
  compact?: boolean
}

export default function NewsletterSignup({
  heading,
  subheading,
  microcopy,
  source,
  compact = false,
}: NewsletterSignupProps) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = email.trim()
    if (!trimmed) {
      setStatus('error')
      setMessage('Please enter an email address.')
      return
    }

    setStatus('loading')
    setMessage('')

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed, source }),
      })

      if (!response.ok) {
        const payload = await response.json().catch(() => null)
        setStatus('error')
        setMessage(payload?.error || 'Unable to subscribe right now. Please try again.')
        return
      }

      setStatus('success')
      setMessage('Subscribed. You are on the list.')
      setEmail('')
    } catch {
      setStatus('error')
      setMessage('Unable to subscribe right now. Please try again.')
    }
  }

  return (
    <div className="grid grid-cols-1 gap-8 rounded-xl border border-line bg-white p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-12 lg:p-8">
      <div className="min-w-0">
        <Heading level={2} size={compact ? 'step' : 'band'} className="max-w-[28ch] break-words">
          {heading}
        </Heading>
        <p className="mt-3 max-w-2xl text-body">{subheading}</p>
      </div>

      <div className="min-w-0">
        <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <label className="grid w-full min-w-0 gap-1.5 text-sm font-semibold text-ink">
            Email address
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="min-h-[48px] w-full rounded-lg border border-line-strong bg-white px-4 text-base font-normal text-ink focus-visible:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              required
            />
          </label>
          <button
            type="submit"
            disabled={status === 'loading'}
            className="btn-primary whitespace-nowrap disabled:pointer-events-none disabled:opacity-70"
          >
            {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>

        <p className="mt-3 text-sm text-muted-text">{microcopy}</p>
        {message && (
          <p
            className={`mt-2 text-sm font-semibold ${status === 'success' ? 'text-brand' : 'text-error'}`}
            role="status"
            aria-live="polite"
          >
            {message}
          </p>
        )}
      </div>
    </div>
  )
}
