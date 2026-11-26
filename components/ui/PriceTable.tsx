import { cx } from './cx'

export type PriceBand = { quantity: number; price: number }

type PriceTableProps = {
  /** Quantity breaks and their price, lowest quantity first. Build them from data (never hard-code prices). */
  bands: PriceBand[]
  caption?: string
  /** Show the last (best) price in green. Default true. */
  highlightLast?: boolean
  /** Unit after the quantity. Default "bags". */
  unit?: string
  className?: string
}

/** The quantity/price table from the homepage size cards. Spacing (mt-4) goes in className. */
export default function PriceTable({
  bands,
  caption = 'Price per 1,000 bags',
  highlightLast = true,
  unit = 'bags',
  className,
}: PriceTableProps) {
  return (
    <table className={cx(className, 'w-full text-sm')}>
      <caption className="pb-1.5 text-left text-xs font-bold uppercase tracking-[0.08em] text-muted-text">{caption}</caption>
      <tbody>
        {bands.map((band, index) => (
          <tr key={band.quantity} className="border-t border-line">
            <th scope="row" className="py-1.5 text-left font-normal text-body">
              {band.quantity.toLocaleString('en-US')} {unit}
            </th>
            <td
              className={`py-1.5 text-right font-semibold ${
                highlightLast && index === bands.length - 1 ? 'text-brand' : 'text-ink'
              }`}
            >
              ${band.price.toFixed(2)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
