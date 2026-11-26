import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import FallbackImage from '@/components/FallbackImage'
import StructuredData from '@/components/seo/StructuredData'
import { money } from '@/lib/catalogProducts'
import { buildProductJsonLd, buildProductMetadata } from '@/lib/seo/productSeo'
import { getRetailProductAlt } from '@/lib/seo/imageAlt'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import { Breadcrumbs, Button, Callout, Card, CARD_BASE, cx, Heading, PageHero, Section, SectionHeading } from '@/components/ui'
import {
  getAllRetailProducts,
  getDiscountedRetailPrice,
  getRetailProductBySlug,
  RETAIL_DISCOUNT_TIERS,
} from '@/lib/retailCatalog'

export async function generateStaticParams() {
  return getAllRetailProducts().map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const product = getRetailProductBySlug(slug)
  if (!product) return {}

  return buildProductMetadata({
    name: product.name,
    description: product.description,
    urlPath: `/catalog/retail-bags/${product.slug}`,
    imagePath: product.image,
  })
}

export default async function RetailBagProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = getRetailProductBySlug(slug)
  if (!product) notFound()

  const jsonLd = buildProductJsonLd({
    name: product.name,
    imagePath: product.image,
    description: product.description,
    urlPath: `/catalog/retail-bags/${product.slug}`,
    price: Math.min(...product.variants.map((variant) => variant.price)),
  })

  const tableHead = 'border-b border-line text-xs font-bold uppercase tracking-[0.08em] text-muted-text'

  return (
    <div>
      <StructuredData data={jsonLd} />
      <PageHero
        breadcrumbs={
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Catalog', href: '/catalog' },
              { label: 'Retail Bags', href: '/catalog/retail-bags' },
              { label: product.sku },
            ]}
          />
        }
        eyebrow={`SKU ${product.sku}`}
        title={product.name}
        lede={product.description}
        actions={
          <>
            <Button size="lg" href="/makeyourquote" arrow>
              Get a price
            </Button>
            <Button size="lg" variant="secondary" href="/catalog/retail-bags">
              Back to Retail Bags
            </Button>
          </>
        }
      />

      <Section containerClassName="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
        <div className="grid min-w-0 gap-5">
          <div className={cx(CARD_BASE, 'relative aspect-[4/3] overflow-hidden')}>
            <FallbackImage
              src={product.gallery[0]}
              fallbackSrc="/images/catalog/placeholder.svg"
              alt={getRetailProductAlt(product)}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 640px"
            />
          </div>
          {product.gallery[1] && (
            <div className={cx(CARD_BASE, 'relative aspect-[4/3] overflow-hidden')}>
              <FallbackImage
                src={product.gallery[1]}
                fallbackSrc="/images/catalog/placeholder.svg"
                alt={getRetailProductAlt(product, 'alternate view')}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 640px"
              />
            </div>
          )}
        </div>

        <Card className="min-w-0 lg:sticky lg:top-24">
          <Heading level={2} size="band">
            Case Options
          </Heading>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[280px] text-left text-sm">
              <caption className="sr-only">Case options for {product.name}</caption>
              <thead>
                <tr className={tableHead}>
                  <th scope="col" className="py-2 pr-3">Variant</th>
                  <th scope="col" className="px-3 py-2 text-right">Count</th>
                  <th scope="col" className="py-2 pl-3 text-right">Price</th>
                </tr>
              </thead>
              <tbody>
                {product.variants.map((variant) => (
                  <tr key={variant.slug} className="border-t border-line first:border-t-0">
                    <th scope="row" className="py-2.5 pr-3 font-semibold text-ink">{variant.label}</th>
                    <td className="px-3 py-2.5 text-right text-body">
                      {variant.caseCount.toLocaleString('en-US')}/case
                    </td>
                    <td className="py-2.5 pl-3 text-right font-semibold text-brand">{money(variant.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 rounded-lg bg-tint p-4">
            <p className="text-sm font-bold text-ink">Shipping Note</p>
            <p className="mt-1 text-sm text-body">{product.shippingNote}</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/makeyourquote">Get a price</Button>
            <Button variant="secondary" href="/contact">
              Contact Team
            </Button>
          </div>
        </Card>
      </Section>

      <Section tone="white" border="y">
        <SectionHeading
          title="Case pricing improves as reorder volume increases."
          lede="The same discount and shipping breaks apply to both sizes, so stores can scale the order without changing the bag style."
        />
        <div className={cx(CARD_BASE, 'mt-10 overflow-x-auto')}>
          <table className="w-full min-w-[520px] text-left text-sm">
            <caption className="sr-only">Discounts and shipping by order size for {product.name}</caption>
            <thead>
              <tr className={tableHead}>
                <th scope="col" className="px-5 py-3">Order Size</th>
                <th scope="col" className="px-5 py-3">Shipping</th>
                <th scope="col" className="px-5 py-3 text-right">Large</th>
                <th scope="col" className="px-5 py-3 text-right">Small</th>
              </tr>
            </thead>
            <tbody>
              {RETAIL_DISCOUNT_TIERS.map((tier) => (
                <tr key={tier.label} className="border-t border-line first:border-t-0">
                  <th scope="row" className="px-5 py-3 text-left font-normal">
                    <span className="block font-semibold text-ink">{tier.casesLabel}</span>
                    <span className="block text-xs text-muted-text">
                      {tier.discountPercent > 0 ? `${tier.discountPercent}% off` : 'Full price'}
                    </span>
                  </th>
                  <td className="px-5 py-3 text-body">
                    {tier.freeShipping ? 'Free shipping' : 'Calculated shipping'}
                  </td>
                  {product.variants.map((variant) => (
                    <td key={`${tier.label}-${variant.slug}`} className="px-5 py-3 text-right font-semibold text-brand">
                      {money(getDiscountedRetailPrice(variant.price, tier.discountPercent))}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Callout
          className="mt-12"
          action={
            <div className="flex flex-wrap gap-3">
              <Button href="/makeyourquote">Get a price</Button>
              <Button variant="secondary" href={contactTextHref}>
                Text {contactPhone}
              </Button>
            </div>
          }
        >
          Not sure which bag? Text us or get a price online.
        </Callout>
      </Section>
    </div>
  )
}
