'use client'

import { useState } from 'react'

const OPTIONS: Array<[string, string]> = [
  ['received', 'Request received'],
  ['quote_sent', 'Quote sent'],
  ['approved', 'Approved'],
  ['in_production', 'In production'],
  ['shipped', 'Shipped'],
  ['closed', 'Closed'],
]

export default function AdminRequestStatus({ id, initial }: { id: string; initial: string }) {
  const [value, setValue] = useState(initial)
  const [state, setState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')

  const change = async (next: string) => {
    const previous = value
    setValue(next)
    setState('saving')
    const res = await fetch(`/api/admin/quote-requests/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ progress: next }),
    }).catch(() => null)
    if (res?.ok) {
      setState('saved')
      setTimeout(() => setState('idle'), 1500)
    } else {
      setValue(previous)
      setState('error')
    }
  }

  return (
    <span className="inline-flex items-center gap-2">
      <select
        value={value}
        onChange={(e) => change(e.target.value)}
        disabled={state === 'saving'}
        className="rounded-md border border-[#D9CDB8] bg-white px-2 py-1 text-sm"
        aria-label={`Status for ${id}`}
      >
        {OPTIONS.map(([v, label]) => (
          <option key={v} value={v}>
            {label}
          </option>
        ))}
      </select>
      {state === 'saved' && <span className="text-xs text-[#1E4D2B]">Saved</span>}
      {state === 'error' && <span className="text-xs text-red-700">Failed</span>}
    </span>
  )
}
