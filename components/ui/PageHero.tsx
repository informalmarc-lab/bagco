import type { ReactNode } from 'react'
import Eyebrow from './Eyebrow'
import FactsBand, { type Fact } from './FactsBand'
import Heading from './Heading'
import { cx } from './cx'

type PageHeroProps = {
  /** Keep each page's existing H1 text exactly. */
  title: ReactNode
  /** Optional small label above the H1. The homepage has none; use only when it adds information. */
  eyebrow?: ReactNode
  lede?: ReactNode
  /** Usually <Button size="lg" href="/makeyourquote" arrow>Get a price</Button> + <Button size="lg" variant="secondary" ...>. */
  actions?: ReactNode
  /** Microcopy under the actions. */
  note?: ReactNode
  /** Breadcrumbs (render <Breadcrumbs tone="hero" />). Shown above everything. */
  breadcrumbs?: ReactNode
  /** Right-hand column (lg): an image, a form card, a panel. */
  aside?: ReactNode
  /** light wraps the aside in .on-light so text and buttons inside it use light-section colours. */
  asideTone?: 'dark' | 'light'
  /** Facts row along the bottom (only true facts). */
  facts?: Fact[]
  titleId?: string
  className?: string
}

/**
 * Inner-page masthead: the homepage's green band and rhythm, built on .page-hero so the existing
 * colour flips (.btn-primary turns white, .kicker turns white) and the high-contrast overrides keep working.
 * The serrated bottom edge comes from .page-hero::after.
 */
export default function PageHero({
  title,
  eyebrow,
  lede,
  actions,
  note,
  breadcrumbs,
  aside,
  asideTone = 'dark',
  facts,
  titleId,
  className,
}: PageHeroProps) {
  return (
    <section className={cx('page-hero', className)} aria-labelledby={titleId}>
      <div
        className={cx(
          'section-container pb-12 pt-8 md:pb-16 md:pt-12',
          Boolean(aside) && 'grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16',
        )}
      >
        <div className="min-w-0">
          {breadcrumbs ? <div className="mb-6">{breadcrumbs}</div> : null}
          {eyebrow ? <Eyebrow className="mb-4">{eyebrow}</Eyebrow> : null}
          <Heading level={1} size="page" tone="inherit" id={titleId} className="max-w-[22ch]">
            {title}
          </Heading>
          {lede ? <p className="muted-text mt-6 max-w-[34rem] text-lg leading-relaxed">{lede}</p> : null}
          {actions ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
          {note ? <p className="muted-text mt-5 text-sm">{note}</p> : null}
        </div>
        {aside ? <div className={cx('min-w-0', asideTone === 'light' && 'on-light')}>{aside}</div> : null}
      </div>
      {facts && facts.length ? <FactsBand facts={facts} tone="hero" /> : null}
    </section>
  )
}
