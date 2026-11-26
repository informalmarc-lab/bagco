import type { ReactNode } from 'react'
import { cx } from './cx'

export type FaqItem = { question: string; answer: ReactNode | string }

type FaqAccordionProps = {
  items: FaqItem[]
  className?: string
}

/**
 * Native <details>/<summary> FAQ list exactly like the homepage ("+" turns into "×" when open). No JS.
 *
 * This component does NOT emit FAQPage JSON-LD. Pages keep their own
 * <StructuredData data={buildFaqJsonLd(items)} /> so existing schema output does not change.
 * String answers render in a <p>; ReactNode answers render in a <div> (so they may contain lists or paragraphs).
 */
export default function FaqAccordion({ items, className }: FaqAccordionProps) {
  return (
    <div className={cx('divide-y divide-line border-y border-line', className)}>
      {items.map((item) => (
        <details key={item.question} className="group py-5">
          <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
            {item.question}
            <span aria-hidden="true" className="text-2xl font-normal text-brand group-open:rotate-45 motion-safe:transition-transform">
              +
            </span>
          </summary>
          {typeof item.answer === 'string' ? (
            <p className="mt-2 max-w-2xl text-body">{item.answer}</p>
          ) : (
            <div className="mt-2 max-w-2xl text-body">{item.answer}</div>
          )}
        </details>
      ))}
    </div>
  )
}
