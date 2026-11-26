'use client'

import { useId, useState } from 'react'

/**
 * Review text for a long review (> 280 chars). The full text is always in the DOM, word for word;
 * collapsed it is only clamped visually (CSS line-clamp), and "Read more" expands it. There is no "Read less".
 */
export default function ReviewText({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false)
  const id = useId()
  return (
    <>
      <p id={id} className={expanded ? 'whitespace-pre-line' : 'line-clamp-6 whitespace-pre-line'}>
        {text}
      </p>
      {expanded ? null : (
        <button
          type="button"
          aria-controls={id}
          aria-expanded={false}
          onClick={() => setExpanded(true)}
          className="mt-2 self-start font-semibold text-brand underline decoration-1 underline-offset-4 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Read more
        </button>
      )}
    </>
  )
}
