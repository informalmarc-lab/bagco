import type { ReactNode } from 'react'
import { cx } from './cx'

export type DataTableColumn = {
  header: ReactNode
  /** left (default) or right (numbers, prices). */
  align?: 'left' | 'right'
  /** Cell text colour: body (default for the row-header column), ink (default for the others), brand (e.g. best price). */
  tone?: 'body' | 'ink' | 'brand'
}

export type DataTableRow = {
  /** Stable React key. */
  key: string | number
  cells: ReactNode[]
}

type DataTableProps = {
  /** Every table needs a caption. Screen-reader only unless `captionVisible`. */
  caption: ReactNode
  /** Show the caption as a small uppercase label above the table (PriceTable style). Default false (sr-only). */
  captionVisible?: boolean
  columns: DataTableColumn[]
  rows: DataTableRow[]
  /** The first cell of each row is a <th scope="row"> (default true). */
  rowHeaders?: boolean
  /** card (default) = white hairline card with padding that scrolls sideways on narrow screens. none = bare table. */
  frame?: 'card' | 'none'
  /** Min width before the card scrolls, as a Tailwind class. Default min-w-[280px]. */
  minWidthClassName?: string
  /** Spacing (mt-6 ...) goes here. */
  className?: string
}

const TONE: Record<NonNullable<DataTableColumn['tone']>, string> = {
  body: 'font-normal text-body',
  ink: 'font-semibold text-ink',
  brand: 'font-semibold text-brand',
}

/**
 * Hairline data table (catalog variants, shipping zones): small uppercase muted header, 1px rows, caption for screen
 * readers, wrapped in a white card that scrolls sideways (keyboard-focusable) when it does not fit. Server component.
 * For quantity/price bands use PriceTable.
 */
export default function DataTable({
  caption,
  captionVisible = false,
  columns,
  rows,
  rowHeaders = true,
  frame = 'card',
  minWidthClassName = 'min-w-[280px]',
  className,
}: DataTableProps) {
  const pad = (index: number) => (index === 0 ? 'pr-3' : index === columns.length - 1 ? 'pl-3' : 'px-3')
  const align = (column: DataTableColumn | undefined) => (column?.align === 'right' ? 'text-right' : 'text-left')
  const table = (
    <table className={cx('w-full text-left text-sm', minWidthClassName)}>
      <caption
        className={
          captionVisible ? 'pb-3 text-left text-xs font-bold uppercase tracking-[0.08em] text-muted-text' : 'sr-only'
        }
      >
        {caption}
      </caption>
      <thead>
        <tr className="border-b border-line text-xs font-bold uppercase tracking-[0.08em] text-muted-text">
          {columns.map((column, index) => (
            <th key={index} scope="col" className={cx('py-2', pad(index), align(column))}>
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.key} className="border-t border-line first:border-t-0">
            {row.cells.map((cell, index) => {
              const column = columns[index]
              const tone = TONE[column?.tone ?? (index === 0 && rowHeaders ? 'body' : 'ink')]
              const classes = cx('py-2.5 align-top', pad(index), align(column), tone)
              return index === 0 && rowHeaders ? (
                <th key={index} scope="row" className={classes}>
                  {cell}
                </th>
              ) : (
                <td key={index} className={classes}>
                  {cell}
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
  if (frame === 'none') return <div className={cx('overflow-x-auto', className)}>{table}</div>
  return (
    // A focusable scroll region so keyboard users can scroll a wide table (axe: scrollable-region-focusable).
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
    <div className={cx('min-w-0 overflow-x-auto rounded-xl border border-line bg-white p-5 sm:p-6', className)} tabIndex={0}>
      {table}
    </div>
  )
}
