'use client'

import Link from 'next/link'
import { FormEvent, useState } from 'react'
import { Heading } from '@/components/ui'

// Field look comes from the global #main-content input rule (48px, visible border, brand focus ring).
const FIELD = 'w-full min-w-0 rounded-lg px-3.5 py-2.5'
const LABEL = 'grid min-w-0 gap-1.5 text-sm font-semibold text-ink'
const LEGEND = 'text-lg font-bold text-ink'

type SubmitState = 'idle' | 'submitting' | 'success' | 'error'

const INDUSTRY_OPTIONS = [
  'Pharmacy',
  'Dispensary',
  'Veterinary',
  'Smoke Shop',
  'Distributor',
  'Other',
] as const

const SHIPPING_OPTIONS = ['Standard', 'Drop Ship', 'Blind Ship', 'Not Sure'] as const

const initialForm = {
  name: '',
  email: '',
  phone: '',
  company: '',
  bagType: '',
  quantity: '',
  industry: 'Pharmacy',
  shippingPreference: 'Standard',
  existingCustomer: 'No',
  message: '',
  website: '',
}

export default function ContactForm() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState<SubmitState>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'submitting') return
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error')
      setErrorMessage('Please complete Name, Email, and Message.')
      return
    }

    setStatus('submitting')
    setErrorMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          submissionType: 'Contact Form',
          sourcePage: typeof window !== 'undefined' ? window.location.pathname : '/contact',
          submitted_at: new Date().toISOString(),
        }),
      })

      if (!response.ok) {
        const payload = await response.json().catch(() => null)
        throw new Error(payload?.error || 'Failed to submit the form.')
      }

      setStatus('success')
    } catch {
      setStatus('error')
      setErrorMessage(
        'Something went wrong sending your request. Please try again or text us at (704) 862-9256.',
      )
    }
  }

  if (status === 'success') {
    return (
      <section className="rounded-xl border border-line bg-white p-6 text-center sm:p-8" role="status" aria-live="polite">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand text-white">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5 10 17l9-10" />
          </svg>
        </span>
        <Heading level={2} size="band" className="mt-5">
          Message sent. We&apos;ll be in touch soon.
        </Heading>
        <p className="mx-auto mt-3 max-w-md text-body">
          Thanks for reaching out. We&apos;ll review your details and follow up shortly. You can also text us directly at
          {' '}
          (704) 862-9256 for a faster response.
        </p>
        <Link href="/" className="btn-primary mt-6">
          Back to home
        </Link>
      </section>
    )
  }

  return (
    <section className="min-w-0 rounded-xl border border-line bg-white p-5 sm:p-7">
      <Heading level={2} size="band">
        Send a message
      </Heading>
      <p className="mt-3 text-body">
        Tell us your requirements and we&apos;ll respond with a structured recommendation.
      </p>

      <form onSubmit={submit} className="mt-6 grid gap-6">
        <fieldset className="grid min-w-0 gap-4">
          <legend className={LEGEND}>Your details</legend>
          <div className="grid grid-cols-1 gap-4 pt-1 md:grid-cols-2">
            <label className={LABEL}>
              Full name *
              <input
                required
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                className={FIELD}
              />
            </label>
            <label className={LABEL}>
              Email address *
              <input
                required
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                className={FIELD}
              />
            </label>
            <label className={LABEL}>
              Phone number
              <input
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))}
                className={FIELD}
              />
            </label>
            <label className={LABEL}>
              Company name
              <input
                type="text"
                autoComplete="organization"
                value={form.company}
                onChange={(event) => setForm((prev) => ({ ...prev, company: event.target.value }))}
                className={FIELD}
              />
            </label>
          </div>
        </fieldset>

        <div className="border-t border-line pt-6">
          <fieldset className="grid min-w-0 gap-4">
            <legend className={LEGEND}>Your bags</legend>
            <div className="grid grid-cols-1 gap-4 pt-1 md:grid-cols-2">
              <label className={LABEL}>
                Industry
                <select
                  value={form.industry}
                  onChange={(event) => setForm((prev) => ({ ...prev, industry: event.target.value }))}
                  className={FIELD}
                >
                  {INDUSTRY_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <label className={LABEL}>
                Shipping preference
                <select
                  value={form.shippingPreference}
                  onChange={(event) => setForm((prev) => ({ ...prev, shippingPreference: event.target.value }))}
                  className={FIELD}
                >
                  {SHIPPING_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <label className={LABEL}>
                Bag type
                <input
                  type="text"
                  placeholder="Pharmacy, Veterinary, Custom, etc."
                  value={form.bagType}
                  onChange={(event) => setForm((prev) => ({ ...prev, bagType: event.target.value }))}
                  className={FIELD}
                />
              </label>
              <label className={LABEL}>
                Quantity
                <input
                  type="text"
                  value={form.quantity}
                  onChange={(event) => setForm((prev) => ({ ...prev, quantity: event.target.value }))}
                  className={FIELD}
                />
              </label>
            </div>

            <fieldset className="grid gap-2">
              <legend className="text-sm font-semibold text-ink">Existing customer?</legend>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
                {['Yes', 'No'].map((option) => (
                  <label key={option} className="inline-flex min-h-[44px] items-center gap-2 text-body">
                    <input
                      type="radio"
                      name="existingCustomer"
                      value={option}
                      checked={form.existingCustomer === option}
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, existingCustomer: event.target.value }))
                      }
                    />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>
          </fieldset>
        </div>

        <label className={`${LABEL} border-t border-line pt-6`}>
          Message *
          <textarea
            required
            rows={5}
            value={form.message}
            onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
            className={`${FIELD} py-3`}
          />
        </label>

        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(event) => setForm((prev) => ({ ...prev, website: event.target.value }))}
          className="hidden"
          aria-hidden="true"
        />

        <button type="submit" disabled={status === 'submitting'} className="btn-primary w-full justify-center disabled:pointer-events-none disabled:opacity-70">
          {status === 'submitting' ? (
            <span className="inline-flex items-center gap-2">
              <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent motion-reduce:animate-none" />
              Sending...
            </span>
          ) : (
            'Send message'
          )}
        </button>

        {status === 'error' && (
          <p className="text-sm font-semibold text-error" role="alert">
            {errorMessage}
          </p>
        )}
      </form>
    </section>
  )
}
