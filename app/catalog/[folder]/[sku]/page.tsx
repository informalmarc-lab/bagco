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
  getLeadTimeShort,
  isCatalogProductQuoteOnly,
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
  SectionHeading,
  Section,
  SpecList,
  TRUST_FACTS,
} from '@/components/ui'

const ACTIVE_FOLDER_SET = new Set<string>(INDUSTRY_ORDER)

export async function generateStaticParams() {
  return getAllCatalogProducts().map((product) => ({
    folder: product.industry,
    sku: getCatalogSkuSlug(product.sku),
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ folder: string; sku: string }>
}): Promise<Metadata> {
  const { folder, sku } = await params
  if (!ACTIVE_FOLDER_SET.has(folder)) return {}

  const product = getCatalogProductByRoute(folder, sku)
  if (!product) return {}

  return buildProductMetadata({
    name: product.name,
    description: product.description,
    urlPath: getCatalogOverviewPath(product),
    imagePath: product.image,
  })
}

export default async function CatalogSkuOverviewPage({
  params,
}: {
  params: Promise<{ folder: string; sku: string }>
}) {
  const { folder, sku } = await params
  if (!ACTIVE_FOLDER_SET.has(folder)) notFound()

  const product = getCatalogProductByRoute(folder, sku)
  if (!product) notFound()

  const sizes = getCatalogProductSizes(product)
  const industryHref = getIndustryCatalogHref(product.industry)
  const isQuoteOnly = isCatalogProductQuoteOnly(product)
  const customContent = product.industry === 'custom' ? getCustomProgramContent(product) : null
  const jsonLd = buildProductJsonLd({
    name: product.name,
    imagePath: product.image,
    description: product.description,
    urlPath: getCatalogOverviewPath(product),
    price: product.startingPrice,
  })

  const primaryAction = isQuoteOnly ? (
    <Button size="lg" href={`/makeyourquote?sku=${encodeURIComponent(product.sku)}`} arrow>
      Get a price
    </Button>
  ) : (
    <Button size="lg" href="#available-sizes" arrow>
      Select a size
    </Button>
  )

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
              { label: product.sku },
            ]}
          />
        }
        eyebrow={`Design Number: ${product.sku}`}
        title={product.name}
        lede={customContent ? customContent.shortPitch : product.description}
        actions={
          <>
            {primaryAction}
            <Button size="lg" variant="secondary" href={industryHref}>
              View {INDUSTRY_LABELS[product.industry]} Catalog
            </Button>
          </>
        }
        aside={
          <div className={cx(CARD_BASE, 'relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden')}>
            <Image
              src={product.image}
              alt={getCatalogProductAlt(product, `SKU ${product.sku}`)}
              fill
              priority
              className={getCatalogImageClass(product)}
              sizes="(max-width: 1024px) 100vw, 520px"
            />
          </div>
        }
        asideTone="light"
        facts={[
          { value: money(product.startingPrice), label: 'Starting price per case' },
          {
            value: product.availability === 'stock' ? 'In Stock' : 'Custom Print',
            label: getLeadTimeShort(product.availability),
          },
          { value: String(sizes.length), label: `Available size option${sizes.length === 1 ? '' : 's'}` },
        ]}
      />

      <Section containerClassName="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="min-w-0">
          <SectionHeading
            title="SKU Specs"
            lede={
              customContent
                ? `${customContent.headline} ${customContent.printLabel}. Artwork, proofing, and reorder setup all sit inside the same custom program.`
                : undefined
            }
          />
          <div className="mt-8 flex flex-wrap gap-3">
            {isQuoteOnly ? (
              <Button href={`/makeyourquote?sku=${encodeURIComponent(product.sku)}`}>Get a price</Button>
            ) : (
              <Button href="#available-sizes">Select a size</Button>
            )}
            <Button variant="secondary" href={industryHref}>
              Back to {INDUSTRY_LABELS[product.industry]}
            </Button>
          </div>
        </div>

        <Card className="min-w-0">
          <SpecList
            rows={[
              { label: 'SKU', value: product.sku },
              { label: 'Bag Type', value: <span className="block text-right">{product.bagType}</span> },
              { label: 'Color Options', value: <span className="block text-right">{product.colorOptions.join(', ')}</span> },
              { label: 'Lead Time', value: getLeadTimeShort(product.availability) },
            ]}
          />

          {customContent && (
            <div className="mt-8 border-t border-line pt-6">
              <h3 className="text-2xl text-ink">Best For</h3>
              <p className="mt-2 text-body">{customContent.bestFor}</p>
              <ul className="mt-5 grid gap-x-8 gap-y-2.5 text-body sm:grid-cols-2">
                {customContent.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Card>
      </Section>

      <Section id="available-sizes" tone="white" border="y" className="scroll-mt-24">
        <SectionHeading title="Available Sizes" lede="Select a size to view exact pricing rows and case details." />
        {customContent && (
          <ul className="mt-6 grid gap-x-8 gap-y-2.5 text-[15px] text-body md:grid-cols-3">
            {customContent.rules.slice(0, 3).map((rule) => (
              <li key={rule} className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        )}
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {sizes.map((size) => {
            const lowest = size.pricing.length > 0
              ? Math.min(...size.pricing.map((row) => row.price))
              : product.startingPrice
            const sizeImage = getCustomCatalogImageForSize(product, size.label)
            return (
              <Card key={size.slug} as="li" href={getCatalogSizePath(product, size.slug)} padding="none" className="flex flex-col overflow-hidden">
                <span className="relative block aspect-[4/3] overflow-hidden border-b border-line bg-white">
                  <Image
                    src={sizeImage}
                    alt={getCatalogProductAlt(product, size.label)}
                    fill
                    className={cx(
                      getCatalogImageClass(product),
                      'transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none',
                    )}
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 380px"
                  />
                </span>
                <span className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="break-words text-2xl leading-tight text-ink">{size.label}</h3>
                  <span className="mt-2 text-sm text-body">
                    From <span className="font-semibold text-brand">{money(lowest)}/case</span>
                  </span>
                  <span className="mt-1 text-sm text-muted-text">
                    {size.pricing.length} row{size.pricing.length === 1 ? '' : 's'}
                  </span>
                  <ArrowLabel className="mt-auto pt-5">View Size</ArrowLabel>
                </span>
              </Card>
            )
          })}
        </ul>
        <Callout className="mt-12" action={<Button href="/makeyourquote">Get a price</Button>}>
          {isQuoteOnly
            ? `${TRUST_FACTS.proofFirst}. ${TRUST_FACTS.freight}.`
            : `${TRUST_FACTS.since1955}. ${TRUST_FACTS.freight}.`}
        </Callout>
      </Section>
    </div>
  )
}
