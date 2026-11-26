import type { ReactNode } from 'react'
import Card from './Card'
import Eyebrow from './Eyebrow'
import { cx } from './cx'

type StatCardProps = {
  label: ReactNode
  value: ReactNode
  detail?: ReactNode
  /** lg = big number (counts, 36px), md = short phrase (timelines, sizes; 24px). */
  size?: 'md' | 'lg'
  /** li (default, put it in a <ul className="grid ...">) or div. */
  as?: 'li' | 'div'
  className?: string
}

/**
 * Flat homepage card for one data point: small green label, display-face value, one muted line.
 * Only true values (data files / trustFacts.ts). For a display-face value elsewhere use `.display-value`.
 */
export default function StatCard({ label, value, detail, size = 'md', as = 'li', className }: StatCardProps) {
  return (
    <Card as={as} className={cx('flex min-w-0 flex-col', className)}>
      <Eyebrow tone="brand">{label}</Eyebrow>
      <p className={cx('display-value mt-3 break-words leading-tight text-ink', size === 'lg' ? 'text-4xl' : 'text-2xl')}>{value}</p>
      {detail ? <p className="mt-2 text-sm text-muted-text">{detail}</p> : null}
    </Card>
  )
}
