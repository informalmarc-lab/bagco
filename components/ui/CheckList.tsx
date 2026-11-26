import type { ReactNode } from 'react'
import { cx } from './cx'

type CheckListProps = {
  items: ReactNode[]
  /** 1 (default) or 2 columns from sm. */
  columns?: 1 | 2
  /** md = body text (default, inside cards). lg = 18px (a list that is the section's main content). */
  size?: 'md' | 'lg'
  className?: string
}

/** Ruled list with a green check before each item ("What to prepare", "Include these details"). The check is decorative. */
export default function CheckList({ items, columns = 1, size = 'md', className }: CheckListProps) {
  return (
    <ul
      className={cx(
        columns === 2 ? 'grid grid-cols-1 gap-x-10 sm:grid-cols-2' : 'border-b border-line',
        className,
      )}
    >
      {items.map((item, index) => (
        <li
          key={index}
          className={cx('flex min-w-0 items-start gap-3 border-t border-line text-body', size === 'lg' ? 'py-4 text-lg' : 'py-3')}
        >
          <span aria-hidden="true" className="font-bold text-brand">
            ✓
          </span>
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  )
}
