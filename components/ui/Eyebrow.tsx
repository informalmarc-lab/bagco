import type { ReactNode } from 'react'
import { cx } from './cx'

type EyebrowProps = {
  /**
   * auto   = .kicker: green on light, white/72 inside .page-hero (flips by itself). Default.
   * brand  = always green. muted = #5F5F5A (table captions, nav groups). onDark = white/70.
   */
  tone?: 'auto' | 'brand' | 'muted' | 'onDark'
  as?: 'p' | 'span' | 'div'
  className?: string
  children: ReactNode
}

const TONE = { auto: '', brand: 'text-brand', muted: 'text-muted-text', onDark: 'text-white/70' } as const

/**
 * Small uppercase label (12px, bold, 0.14em tracking). The homepage puts no eyebrow above its H2s,
 * so use it sparingly: table captions, a PageHero kicker, a group label.
 */
export default function Eyebrow({ tone = 'auto', as: Tag = 'p', className, children }: EyebrowProps) {
  return <Tag className={cx('kicker', TONE[tone], className)}>{children}</Tag>
}
