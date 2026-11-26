import type { ReactNode } from 'react'
import { cx } from './cx'

export type SectionTone = 'cream' | 'white' | 'dark' | 'green'
export type SectionBorder = 'none' | 'top' | 'bottom' | 'y'
export type SectionPadding = 'default' | 'compact' | 'none'

type SectionProps = {
  /** cream = page background (no fill), white, dark (#1A1A1A band), green (brand band, white text). */
  tone?: SectionTone
  /** Hairline (#E3E3DE) on the outer edge. */
  border?: SectionBorder
  /** default = py-16 md:py-24, compact = py-10 md:py-14 (photo strip rhythm), none = set your own. */
  padding?: SectionPadding
  id?: string
  'aria-label'?: string
  'aria-labelledby'?: string
  /** Classes for the outer <section>. */
  className?: string
  /** Classes for the inner .section-container (grid layouts etc.). */
  containerClassName?: string
  children?: ReactNode
}

const TONE: Record<SectionTone, string> = {
  cream: '',
  white: 'bg-white',
  dark: 'bg-surface-dark text-white',
  green: 'bg-brand text-white',
}

const BORDER: Record<SectionBorder, string> = {
  none: '',
  top: 'border-t border-line',
  bottom: 'border-b border-line',
  y: 'border-y border-line',
}

const PADDING: Record<SectionPadding, string> = {
  default: 'py-16 md:py-24',
  compact: 'py-10 md:py-14',
  none: '',
}

/**
 * A full-width page section with the homepage rhythm.
 * A plain cream section renders as one element (<section class="section-container ...">), exactly like the
 * homepage; any other tone or a border renders <section class="bg"> > <div class="section-container ...">.
 */
export default function Section({
  tone = 'cream',
  border = 'none',
  padding = 'default',
  id,
  className,
  containerClassName,
  children,
  ...aria
}: SectionProps) {
  if (tone === 'cream' && border === 'none') {
    return (
      <section id={id} {...aria} className={cx('section-container', PADDING[padding], containerClassName, className)}>
        {children}
      </section>
    )
  }
  return (
    <section id={id} {...aria} className={cx(BORDER[border], TONE[tone], className) || undefined}>
      <div className={cx('section-container', PADDING[padding], containerClassName)}>{children}</div>
    </section>
  )
}
