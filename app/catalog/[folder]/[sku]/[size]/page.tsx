import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import StructuredData from '@/components/seo/StructuredData'
import {
  INDUSTRY_LABELS,
  INDUSTRY_ORDER,
  getAllCatalogProducts,
  getCatalogOverviewPath,
  getCatalogProductByRoute,
  getCatalogProductSizes,
  getCatalogSkuSlug,
  getCatalogSizePath,
  getIndustryCatalogHref,
  money,
} from '@/lib/catalogProducts'
import { getCustomProgramContent } from '@/lib/customCatalogContent'
import { getCustomCatalogImageForSize } from '@/lib/customCatalogImage'
import { getCatalogImageClass } from '@/lib/catalogImagePresentation'
import { getCatalogProductAlt } from '@/lib/seo/imageAlt'
import { buildProductJsonLd, buildProductMetadata } from '@/lib/seo/productSeo'
import {
  ArrowLabel,
  Breadcrumbs,
  Button,
  Callout,
  Card,
  CARD_BASE,
  cx,
  PageHero,
  Section,
  SectionHeading,
  SpecList,
  TRUST_FACTS,
} from '@/components/ui'

const ACTIVE_FOLDER_SET = new Set<string>(INDUSTRY_ORDER)

function parseCaseCount(label: string): number | null {
  const match = label.match(/(\d[\d,]*)\s*(?:per case|\/case|qty)\b/i)
  if (!match) return null
  const value = Number(match[1].replace(/,/g, ''))
  return Number.isFinite(value) && value > 0 ? value : null
}

function formatPerBag(price: number, label: string): string {
  const caseCount = parseCaseCount(label)
  if (!caseCount) return '--'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 4,
    maximumFractionDigits: 4,
  }).format(price / caseCount)
}

export async function generateStaticParams() {
  return getAllCatalogProducts().flatMap((product) =>
    getCatalogProductSizes(product).map((size) => ({
      folder: product.industry,
      sku: getCatalogSkuSlug(product.sku),
      size: size.slug,
    })),
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ folder: string; sku: string; size: string }>
}): Promise<Metadata> {
  const { folder, sku, size } = await params
  if (!ACTIVE_FOLDER_SET.has(folder)) return {}

  const product = getCatalogProductByRoute(folder, sku)
  if (!product) return {}

  const sizeOption = getCatalogProductSizes(product).find((item) => item.slug === size)
  if (!sizeOption) return {}

  return buildProductMetadata({
    name: `${product.name} - ${sizeOption.label}`,
    description: `${product.description} Size: ${sizeOption.label}.`,
    urlPath: getCatalogSizePath(product, sizeOption.slug),
    imagePath: getCustomCatalogImageForSize(product, sizeOption.label),
  })
}

export default async function CatalogSkuSizePage({
  params,
}: {
  params: Promise<{ folder: string; sku: string; size: string }>
}) {
  const { folder, sku, size } = await params
  if (!ACTIVE_FOLDER_SET.has(folder)) notFound()

  const product = getCatalogProductByRoute(folder, sku)
  if (!product) notFound()

  const sizes = getCatalogProductSizes(product)
  const selectedSize = sizes.find((item) => item.slug === size)
  if (!selectedSize) notFound()
  const selectedImage = getCustomCatalogImageForSize(product, selectedSize.label)
  const customContent = product.industry === 'custom' ? getCustomProgramContent(product) : null

  const pricingRows = selectedSize.pricing.length > 0
    ? selectedSize.pricing
    : [{ label: `${selectedSize.label} ${product.caseCount}`, price: product.startingPrice }]
  const industryHref = getIndustryCatalogHref(product.industry)
  const jsonLd = buildProductJsonLd({
    name: `${product.name} - ${selectedSize.label}`,
    imagePath: selectedImage,
    description: `${product.description} Size: ${selectedSize.label}.`,
    urlPath: getCatalogSizePath(product, selectedSize.slug),
    price: pricingRows[0].price,
  })

  const quoteHref = `/makeyourquote?sku=${encodeURIComponent(product.sku)}`
  const otherSizes = sizes.filter((item) => item.slug !== selectedSize.slug)

  return (
    <div>
      <StructuredData data={jsonLd} />
      <PageHero
        breadcrumbs={
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Catalog', href: '/catalog' },
              { label: INDUSTRY_LABELS[product.industry], href: industryHref },
              { label: product.sku, href: getCatalogOverviewPath(product) },
              { label: selectedSize.label },
            ]}
          />
        }
        eyebrow={`${product.sku} - ${selectedSize.label}`}
        title={product.name}
        lede={customContent ? customContent.shortPitch : product.description}
        actions={
          <>
            <Button size="lg" href={quoteHref} arrow>
              Get a price
            </Button>
            <Button size="lg" variant="secondary" href={getCatalogOverviewPath(product)}>
              Back to {product.sku} Sizes
            </Button>
          </>
        }
        aside={
          <div className={cx(CARD_BASE, 'relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden')}>
            <Image
              src={selectedImage}
              alt={getCatalogProductAlt(product, selectedSize.label)}
              fill
              priority
              className={getCatalogImageClass(product)}
              sizes="(max-width: 1024px) 100vw, 520px"
            />
          </div>
        }
        asideTone="light"
        facts={[
          { value: selectedSize.label, label: 'Selected size' },
          { value: money(pricingRows[0].price), label: 'Starting price per case' },
          { value: formatPerBag(pricingRows[0].price, pricingRows[0].label), label: 'Per bag' },
        ]}
      />

      <Section containerClassName="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="min-w-0">
          <SectionHeading title={`Pricing for ${selectedSize.label}`} />
          <SpecList
            className="mt-8"
            rows={[
              ...(customContent
                ? [{ label: 'Best For', value: <span className="block text-right">{customContent.bestFor}</span> }]
                : []),
              { label: 'Color Options', value: <span className="block text-right">{product.colorOptions.join(', ')}</span> },
              { label: 'Default Case Count', value: product.caseCount },
            ]}
          />
          {customContent && (
            <ul className="mt-8 grid gap-y-2.5 text-[15px] text-body">
              {customContent.rules.slice(0, 4).map((rule) => (
                <li key={rule} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <Card className="min-w-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[280px] text-left text-sm">
              <caption className="pb-3 text-left text-xs font-bold uppercase tracking-[0.08em] text-muted-text">
                {product.sku} - {selectedSize.label}
              </caption>
              <thead>
                <tr className="border-b border-line text-xs font-bold uppercase tracking-[0.08em] text-muted-text">
                  <th scope="col" className="py-2 pr-3">Variant</th>
                  <th scope="col" className="px-3 py-2 text-right">Per Case</th>
                  <th scope="col" className="py-2 pl-3 text-right">Per Bag</th>
                </tr>
              </thead>
              <tbody>
                {pricingRows.map((row, idx) => (
                  <tr key={`${row.label}-${idx}`} className="border-t border-line first:border-t-0">
                    <th scope="row" className="py-2.5 pr-3 font-normal text-body">{row.label}</th>
                    <td className="px-3 py-2.5 text-right font-semibold text-ink">{money(row.price)}</td>
                    <td className="py-2.5 pl-3 text-right font-semibold text-brand">
                      {formatPerBag(row.price, row.label)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={quoteHref}>Get a price</Button>
            <Button variant="secondary" href={industryHref}>
              View {INDUSTRY_LABELS[product.industry]} Catalog
            </Button>
          </div>
        </Card>
      </Section>

      <Section tone="white" border="y">
        {sizes.length > 1 && (
          <>
            <SectionHeading title={`Other Sizes for ${product.sku}`} />
            <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {otherSizes.map((item) => (
                <Card key={item.slug} as="li" href={getCatalogSizePath(product, item.slug)} className="flex flex-col">
                  <span className="break-words font-semibold text-ink">{item.label}</span>
                  <ArrowLabel className="mt-auto pt-3 text-sm">View pricing</ArrowLabel>
                </Card>
              ))}
            </ul>
          </>
        )}
        <Callout
          className={sizes.length > 1 ? 'mt-12' : undefined}
          action={<Button href={quoteHref}>Get a price</Button>}
        >
          {customContent
            ? `${TRUST_FACTS.proofFirst}. ${TRUST_FACTS.freight}.`
            : `${TRUST_FACTS.since1955}. ${TRUST_FACTS.freight}.`}
        </Callout>
      </Section>
    </div>
  )
}
