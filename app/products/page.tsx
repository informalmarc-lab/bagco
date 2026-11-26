import type { Metadata } from 'next'
import Image from 'next/image'
import { getAllCatalogProducts, getCatalogOverviewPath, INDUSTRY_LABELS, money } from '@/lib/catalogProducts'
import { buildMetaWithCanonical } from '@/lib/seo/pageMetadata'
import { getCatalogImageClass } from '@/lib/catalogImagePresentation'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import { ArrowLabel, Button, Callout, Card, cx, PageHero, Section, SectionHeading } from '@/components/ui'

export const metadata: Metadata = buildMetaWithCanonical({
  title: 'Paper Bag Product Catalog | Bag Supply Co',
  description:
    'Browse individual paper bag product pages with SKU-level details, sizes, case quantities, and quote-ready pricing.',
  path: '/products',
})

export default function ProductsIndexPage() {
  const products = getAllCatalogProducts()
  const bagLines = products.map(
    (product) => `${product.name} | SKU ${product.sku} | ${INDUSTRY_LABELS[product.industry]}`,
  )

  return (
    <div>
      <PageHero
        title="All Product Designs"
        lede="Browse every catalog design by SKU with pricing anchors and direct quote actions."
        actions={
          <>
            <Button size="lg" href="/makeyourquote" arrow>
              Get a price
            </Button>
            <Button size="lg" variant="secondary" href={contactTextHref}>
              Text {contactPhone}
            </Button>
          </>
        }
      />

      <Section aria-label="Product designs">
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product, index) => (
            <Card
              key={product.slug}
              as="li"
              href={getCatalogOverviewPath(product)}
              padding="none"
              className="flex flex-col overflow-hidden"
            >
              <span className="relative block aspect-[4/3] overflow-hidden border-b border-line bg-white">
                <Image
                  src={product.image}
                  alt={`${product.name} bag product image`}
                  fill
                  priority={index === 0}
                  className={cx(
                    getCatalogImageClass(product),
                    'transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none',
                  )}
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 380px"
                />
              </span>
              <span className="flex flex-1 flex-col p-5 sm:p-6">
                <span className="text-sm font-semibold text-muted-text">
                  {INDUSTRY_LABELS[product.industry]} | SKU {product.sku}
                </span>
                <h2 className="mt-1 break-words text-2xl leading-tight text-ink">{product.name}</h2>
                <span className="mt-2 text-sm text-body">
                  From <span className="font-semibold text-brand">{money(product.startingPrice)}/case</span>
                </span>
                <ArrowLabel className="mt-auto pt-5">View Product</ArrowLabel>
              </span>
            </Card>
          ))}
        </ul>
      </Section>

      <Section tone="white" border="y" containerClassName="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="min-w-0">
          <SectionHeading title="All Bags (Plain Text)" lede="Copy or download the full list in plain text for quick sharing." />
          <p className="mt-6 text-sm text-muted-text">Direct text file link:</p>
          {/* Plain <a> (not next/link): /bags.txt is a static file, not a page. */}
          <a href="/bags.txt" className="btn-secondary mt-3 w-fit">
            Download Plain Text
          </a>
        </div>
        <pre className="max-h-[420px] min-w-0 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-line bg-surface-cream p-5 font-sans text-sm leading-relaxed text-body">
          {bagLines.join('\n')}
        </pre>
        <Callout className="lg:col-span-2" action={<Button href="/makeyourquote">Get a price</Button>}>
          Pick a size, quantity, and number of colors. The quote tool shows your price right away.
        </Callout>
      </Section>
    </div>
  )
}
