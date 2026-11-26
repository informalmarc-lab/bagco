import type { ReactNode } from 'react'
import { cx } from './cx'

type SpecListProps = {
  rows: { label: ReactNode; value: ReactNode }[]
  className?: string
}

/** Label / value rows split by hairlines (Size, Style, Minimum order). Spacing (mt-4) goes in className. */
export default function SpecList({ rows, className }: SpecListProps) {
  return (
    <dl className={cx(className, 'space-y-1.5 text-sm text-body')}>
      {rows.map((row, index) => (
        <div
          key={index}
          className={cx('flex justify-between gap-4', index < rows.length - 1 && 'border-b border-line', 'pb-1.5')}
        >
          <dt>{row.label}</dt>
          <dd className="font-semibold text-ink">{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}
