import { TRUST_FACTS, TRUST_FACT_KEYS, type TrustFactKey } from './trustFacts'
import { cx } from './cx'

type TrustListProps = {
  /** Which verified facts to show, in order. Defaults to all of them. Free text is not accepted on purpose. */
  facts?: TrustFactKey[]
  /** light = on cream/white, dark = on green/dark bands, hero = inside .page-hero (adapts to high contrast). */
  tone?: 'light' | 'dark' | 'hero'
  /** 1 (default) or 2 columns from sm. */
  columns?: 1 | 2
  className?: string
}

const TEXT = { light: 'text-body', dark: 'text-white/85', hero: 'muted-text' } as const
const DOT = { light: 'bg-brand', dark: 'bg-white', hero: 'bg-current' } as const

/**
 * A compact list of the verified trust facts (strings live in trustFacts.ts).
 * Only those facts may appear: no invented stats, ratings, testimonials or logos.
 */
export default function TrustList({ facts = TRUST_FACT_KEYS, tone = 'light', columns = 1, className }: TrustListProps) {
  return (
    <ul className={cx('grid gap-x-8 gap-y-2.5 text-[15px] leading-snug', columns === 2 && 'sm:grid-cols-2', TEXT[tone], className)}>
      {facts.map((key) => (
        <li key={key} className="flex items-start gap-3">
          <span aria-hidden="true" className={cx('mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full', DOT[tone])} />
          <span>{TRUST_FACTS[key]}</span>
        </li>
      ))}
    </ul>
  )
}
