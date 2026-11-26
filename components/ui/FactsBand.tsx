import { cx } from './cx'

export type Fact = { value: string; label: string }

type FactsBandProps = {
  /** Two to four short facts. Only true facts (see trustFacts.ts); never invented stats. */
  facts: Fact[]
  /**
   * green = homepage hero (white text on the green band).
   * hero  = inside .page-hero: follows the hero's --ink-rgb / --muted-rgb so high-contrast mode still reads.
   */
  tone?: 'green' | 'hero'
  className?: string
}

/** The fact row along the bottom of a green hero: a hairline, then 2 columns (4 from md). */
export default function FactsBand({ facts, tone = 'green', className }: FactsBandProps) {
  const valueClass =
    tone === 'green'
      ? 'block break-words font-display text-2xl font-extrabold text-white sm:text-[1.75rem]'
      : 'block break-words font-display text-2xl font-extrabold text-[rgb(var(--ink-rgb))] sm:text-[1.75rem]'
  const labelClass = tone === 'green' ? 'mt-1 block text-sm leading-snug text-white/75' : 'muted-text mt-1 block text-sm leading-snug'
  return (
    <div className={cx('border-t border-white/15', className)}>
      <dl className="section-container grid grid-cols-2 gap-x-6 gap-y-6 py-7 md:grid-cols-4 md:gap-x-10 md:py-8">
        {facts.map((fact) => (
          <div key={fact.label} className="min-w-0">
            <dt className="sr-only">{fact.label}</dt>
            <dd>
              <span className={valueClass} style={{ fontStretch: '78%' }}>
                {fact.value}
              </span>
              <span className={labelClass}>{fact.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
