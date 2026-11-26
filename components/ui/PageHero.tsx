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
  /** Short block under the lede, before the actions (e.g. a TrustList or a 3-item list). Not for buttons. */
  meta?: ReactNode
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
  /**
   * Heading scale for the H1. page (default) = 40 -> 48 -> 60px, max 22ch. For very long H1s that must stay word for
   * word (they wrap to 5-6 lines at "page"): section = 36 -> 48px, band = 30 -> 36px, both at max 30ch.
   * Prefer the default; use the smaller sizes only for H1s of roughly 60+ characters.
   */
  titleSize?: 'page' | 'section' | 'band'
  /** Extra classes for the H1 (spacing, text-balance). Don't use it to set a new font size. */
  titleClassName?: string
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
  meta,
  actions,
  note,
  breadcrumbs,
  aside,
  asideTone = 'dark',
  facts,
  titleId,
  titleSize = 'page',
  titleClassName,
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
          <Heading
            level={1}
            size={titleSize}
            tone="inherit"
            id={titleId}
            className={cx(titleSize === 'page' ? 'max-w-[22ch]' : 'max-w-[30ch] leading-[0.98]', titleClassName)}
          >
            {title}
          </Heading>
          {lede ? <p className="muted-text mt-6 max-w-[34rem] text-lg leading-relaxed">{lede}</p> : null}
          {meta ? <div className="mt-6">{meta}</div> : null}
          {actions ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
          {note ? <p className="muted-text mt-5 text-sm">{note}</p> : null}
        </div>
        {aside ? <div className={cx('min-w-0', asideTone === 'light' && 'on-light')}>{aside}</div> : null}
      </div>
      {facts && facts.length ? <FactsBand facts={facts} tone="hero" /> : null}
    </section>
  )
}
