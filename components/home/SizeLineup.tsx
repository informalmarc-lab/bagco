import Link from 'next/link'
import products from '@/data/makeYourQuoteProducts.json'

type QuoteProduct = { item: string; size: string; pack: number; prices: Record<string, number> }

// Width and height are the bag face in inches; depth is the gusset (0 for flat bags).
export type LineupBag = { item: string; label: string; w: number; d: number; h: number; minimum: number; note: string }

// The three sizes most dispensaries order. Shared by the homepage and the dispensary page.
export const DISPENSARY_LINEUP: LineupBag[] = [
  { item: '#23', label: 'Pinch bottom', w: 5, d: 2, h: 10, minimum: 12000, note: 'Pre-rolls, carts, edibles' },
  { item: '#25', label: 'Square bottom', w: 6, d: 3.5, h: 11, minimum: 6000, note: 'Most popular exit bag' },
  { item: '#26', label: 'Square bottom', w: 6.5, d: 4, h: 13.5, minimum: 4000, note: 'Bigger baskets and jars' },
]

const PX_PER_INCH = 20

function inches(value: number): string {
  const whole = Math.floor(value)
  return value - whole === 0.5 ? `${whole}-1/2` : String(whole)
}

function priceAtMinimum(item: string, minimum: number): number | null {
  const product = (products as unknown as QuoteProduct[]).find((p) => p.item === item)
  if (!product) return null
  const tiers = Object.keys(product.prices)
    .map(Number)
    .filter((tier) => tier <= minimum)
    .sort((a, b) => b - a)
  return tiers.length ? product.prices[String(tiers[0])] : null
}

// Price bands at and above the minimum order, so buyers can see what a bigger run saves.
function priceBands(item: string, minimum: number): Array<{ quantity: number; price: number }> {
  const product = (products as unknown as QuoteProduct[]).find((p) => p.item === item)
  if (!product) return []
  const bands: Array<{ quantity: number; price: number }> = []
  const tiers = Object.keys(product.prices).map(Number).sort((a, b) => a - b)
  for (const tier of tiers) {
    if (tier < minimum) continue
    const price = product.prices[String(tier)]
    if (bands.length && bands[bands.length - 1].price === price) continue
    bands.push({ quantity: tier, price })
  }
  return bands.length > 4 ? [...bands.slice(0, 3), bands[bands.length - 1]] : bands
}

function BagFace({ w, h }: { w: number; h: number }) {
  const width = w * PX_PER_INCH
  const height = h * PX_PER_INCH
  const teeth = Math.round(width / 8)
  const step = width / teeth
  let top = `M0 6`
  for (let i = 0; i < teeth; i += 1) top += ` l${step / 2} -6 l${step / 2} 6`
  return (
    <svg
      viewBox={`0 -1 ${width} ${height + 7}`}
      aria-hidden="true"
      className="block drop-shadow-[0_6px_10px_rgba(26,26,26,0.10)]"
      style={{ width: `calc(var(--ppi) * ${w})`, height: `calc(var(--ppi) * ${h} + 6px)` }}
    >
      <path d={`${top} V${height + 6} H0 Z`} fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="1.25" />
      <line x1="0" y1={height - 4} x2={width} y2={height - 4} stroke="#B9BAB4" strokeWidth="1" />
    </svg>
  )
}

const RULER_MARKS = [5, 10]

export default function SizeLineup({ lineup }: { lineup: LineupBag[] }) {
  return (
    <div>
      {/* Bags drawn to the same scale, standing on one shelf line. Each faint rule is one inch. */}
      <div
        className="relative overflow-hidden rounded-t-xl border border-b-0 border-[#E3E3DE] bg-white px-3 pt-8 [--ppi:10px] sm:px-10 sm:pt-10 sm:[--ppi:20px]"
        aria-hidden="true"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: 'repeating-linear-gradient(to top, #EDEDE8 0, #EDEDE8 1px, transparent 1px, transparent var(--ppi))',
          }}
        />
        {RULER_MARKS.map((mark) => (
          <span
            key={mark}
            className="pointer-events-none absolute left-0 right-0 hidden border-t border-dashed border-[#C9C9C1] sm:block"
            style={{ bottom: `calc(var(--ppi) * ${mark})` }}
          >
            <span className="absolute -top-2.5 left-2 bg-white px-1 text-[11px] font-semibold text-[#5F5F5A]">{mark}&quot;</span>
          </span>
        ))}
        <div className="relative grid grid-cols-3 items-end gap-2 sm:gap-10">
          {lineup.map((bag) => (
            <div key={bag.item} className="flex items-end justify-center gap-2 sm:gap-3">
              <div className="flex flex-col items-center" style={{ height: `calc(var(--ppi) * ${bag.h})` }}>
                <span className="w-px flex-1 bg-[#8C8C86]" />
                <span className="whitespace-nowrap bg-white px-0.5 py-1 text-[11px] font-bold text-[#1A1A1A] sm:text-sm">{inches(bag.h)}&quot;</span>
                <span className="w-px flex-1 bg-[#8C8C86]" />
              </div>
              <BagFace w={bag.w} h={bag.h} />
            </div>
          ))}
        </div>
      </div>
      <div className="border-t-2 border-[#1A1A1A]" aria-hidden="true" />
      <p className="mt-3 text-xs text-[#5F5F5A]">Front view, drawn to scale. Each line is one inch.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-3 sm:gap-10">
        {lineup.map((bag) => {
          const price = priceAtMinimum(bag.item, bag.minimum)
          const bands = priceBands(bag.item, bag.minimum)
          return (
            <div key={bag.item} className="reveal flex flex-col rounded-xl border border-[#E3E3DE] bg-white p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-4xl font-extrabold text-[#1A1A1A]">{bag.item}</h3>
                {price !== null && (
                  <p className="text-right text-sm text-[#3D3D39]">
                    from{' '}
                    <span className="font-display text-2xl font-extrabold text-[#1E4D2B]" style={{ fontStretch: '78%' }}>
                      ${price.toFixed(2)}
                    </span>
                    <span className="block text-xs text-[#5F5F5A]">per 1,000 bags</span>
                  </p>
                )}
              </div>
              <p className="mt-1 font-semibold text-[#1E4D2B]">{bag.note}</p>
              <dl className="mt-4 space-y-1.5 text-sm text-[#3D3D39]">
                <div className="flex justify-between gap-4 border-b border-[#E3E3DE] pb-1.5">
                  <dt>Size</dt>
                  <dd className="font-semibold text-[#1A1A1A]">
                    {bag.d
                      ? `${inches(bag.w)}" × ${inches(bag.d)}" × ${inches(bag.h)}"`
                      : `${inches(bag.w)}" × ${inches(bag.h)}"`}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#E3E3DE] pb-1.5">
                  <dt>Style</dt>
                  <dd className="font-semibold text-[#1A1A1A]">{bag.label}</dd>
                </div>
                <div className="flex justify-between gap-4 pb-1.5">
                  <dt>Minimum order</dt>
                  <dd className="font-semibold text-[#1A1A1A]">{bag.minimum.toLocaleString('en-US')} bags</dd>
                </div>
              </dl>
              {bands.length > 1 && (
                <table className="mt-4 w-full text-sm">
                  <caption className="pb-1.5 text-left text-xs font-bold uppercase tracking-[0.08em] text-[#5F5F5A]">
                    Price per 1,000 bags
                  </caption>
                  <tbody>
                    {bands.map((band, index) => (
                      <tr key={band.quantity} className="border-t border-[#E3E3DE]">
                        <th scope="row" className="py-1.5 text-left font-normal text-[#3D3D39]">
                          {band.quantity.toLocaleString('en-US')} bags
                        </th>
                        <td className={`py-1.5 text-right font-semibold ${index === bands.length - 1 ? 'text-[#1E4D2B]' : 'text-[#1A1A1A]'}`}>
                          ${band.price.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              <div className="mt-auto pt-5">
                <Link href={`/makeyourquote?item=${bag.item.replace(/\D/g, '')}`} className="btn-secondary w-full">
                  Price the {bag.item}
                </Link>
              </div>
            </div>
          )
        })}
      </div>
      <p className="mt-6 text-sm text-[#5F5F5A]">
        Prices are at the minimum order, for 1 or 2 colors on the front; 3 colors adds 25% on smaller runs. Add a one-time $75 plate per size. Bigger runs cost less per bag.
      </p>
    </div>
  )
}
