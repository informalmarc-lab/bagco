import { DataTable } from '@/components/ui'
import { money, type CatalogProduct } from '@/lib/catalogProducts'

type SizeRow = { size: string; type: string; dimensions: string; perCase: string; price: number }

// Reads sizes straight from the product data (labels like 'Pinch bottom #22 (4.5" x 2.25" x 11") 3,000 per case'),
// so the table can never drift from the catalog. Nothing here is typed by hand.
function parseRows(product: CatalogProduct): SizeRow[] {
  return (product.sizePricing ?? []).flatMap((row) => {
    const m = /^(?:(.+?)\s+)?#(\d+)\s*\(([^)]+)\)\s*([\d,]+)\s*per case/i.exec(row.label.trim())
    if (!m) return []
    const [, labelType, num, dims, perCase] = m
    const sides = dims.split(/\s*x\s*/i).length
    const type = labelType
      ? labelType.replace(/ bag$/i, '')
      : sides === 2
        ? 'Flat'
        : ['25', '26', '28'].includes(num)
          ? 'Square bottom (SOS)'
          : 'Gusseted'
    return [{ size: `#${num}`, type, dimensions: dims.replace(/"/g, '″'), perCase, price: row.price }]
  })
}

export default function BagSizeTable({
  product,
  caption,
  className,
}: {
  product: CatalogProduct
  caption: string
  className?: string
}) {
  const rows = parseRows(product)
  if (rows.length === 0) return null
  return (
    <DataTable
      caption={caption}
      captionVisible
      className={className}
      minWidthClassName="min-w-[34rem]"
      columns={[
        { header: 'Size' },
        { header: 'Type' },
        { header: 'Dimensions (W × D × H, inches)' },
        { header: 'Bags per case', align: 'right' },
        { header: 'Stock case price', align: 'right', tone: 'brand' },
      ]}
      rows={rows.map((row) => ({
        key: `${row.size}-${row.type}`,
        cells: [row.size, row.type, row.dimensions, row.perCase, money(row.price)],
      }))}
    />
  )
}
