import IndustryProductCard from '@/components/pages/industry/IndustryProductCard'
import StructuredData from '@/components/seo/StructuredData'
import {
  INDUSTRY_LABELS,
  getCatalogProductBySlug,
  getCatalogOverviewPath,
  getCatalogProductsByIndustry,
  getMostOrderedSizesByIndustry,
  getStartingPriceByIndustry,
  money,
  type CatalogProduct,
  type CatalogIndustryKey,
} from '@/lib/catalogProducts'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import { Button, CARD_BASE, Callout, FaqSection, PageHero, Section, SectionHeading, cx } from '@/components/ui'
import { getCatalogProductAlt } from '@/lib/seo/imageAlt'
import type { FaqItem } from '@/lib/seo/structuredData'
import { buildFaqJsonLd } from '@/lib/seo/structuredData'

type IndustryLandingPageProps = {
  industry: CatalogIndustryKey
  title: string
  description: string
  heroLabel?: string
  deepDiveSection?: {
    title: string
    paragraphs: string[]
  }
  badges?: string[]
  heroCatalogLabel?: string
  bottomCatalogHref?: string
  bottomCatalogLabel?: string
  featuredProductSlugs?: string[]
  mostOrderedSizesOverride?: string[]
  startingPriceOverride?: number
  faqItems?: FaqItem[]
  faqTitle?: string
  faqIntro?: string
}

export default function IndustryLandingPage({
  industry,
  title,
  description,
  heroLabel = 'Industry Focus',
  deepDiveSection,
  badges = [
    'Transparent Case Pricing',
    'Build a Quote',
    'Generic Same Day (Before 1 PM ET)',
    'Custom 3-4 Weeks',
    'Net 30 Available',
    'Ships Across The US',
  ],
  heroCatalogLabel = `Browse ${INDUSTRY_LABELS[industry]} Catalog`,
  bottomCatalogHref = `/catalog?industry=${industry}`,
  bottomCatalogLabel = `Open ${INDUSTRY_LABELS[industry]} Catalog`,
  featuredProductSlugs,
  mostOrderedSizesOverride,
  startingPriceOverride,
  faqItems,
  faqTitle = `Frequently asked questions about ${title.toLowerCase()}.`,
  faqIntro = 'These answers cover the most common buying and reorder questions for this packaging program.',
}: IndustryLandingPageProps) {
  const products = featuredProductSlugs?.length
    ? featuredProductSlugs
        .map((slug) => getCatalogProductBySlug(slug))
        .filter((product): product is CatalogProduct => Boolean(product))
    : getCatalogProductsByIndustry(industry)
  const featured = products.slice(0, 6)
  const sizes = mostOrderedSizesOverride || getMostOrderedSizesByIndustry(industry)
  const startingPrice = startingPriceOverride ?? getStartingPriceByIndustry(industry)

  return (
    <div>
      {faqItems && faqItems.length > 0 && <StructuredData data={buildFaqJsonLd(faqItems)} />}
      <PageHero
        eyebrow={heroLabel}
        title={title}
        lede={description}
        actions={
          <>
            <Button size="lg" href="/makeyourquote" arrow>
              Get a price
            </Button>
            <Button size="lg" variant="secondary" href={`/catalog?industry=${industry}`}>
              {heroCatalogLabel}
            </Button>
          </>
        }
        note={
          <>
            Starting stock pricing from {money(startingPrice)}/case.{' '}
            <a href={contactTextHref} className="font-semibold underline decoration-1 underline-offset-4 hover:no-underline">
              Text our team
            </a>
          </>
        }
        asideTone="light"
        aside={
          badges.length > 0 ? (
            <div className="rounded-panel bg-white p-6 sm:p-7">
              {/* Badge wording is unchanged; see .redesign-notes/industry.md for the claims the owner should confirm. */}
              <ul className="grid gap-3 text-body sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {badges.map((badge) => (
                  <li key={badge} className="flex items-start gap-3">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      className="mt-0.5 h-5 w-5 flex-none text-brand"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 10.5 8 14.5 16 5.5" />
                    </svg>
                    <span className="min-w-0">{badge}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : undefined
        }
      />

      {/* Keep cream/white alternating whether or not the optional deep-dive section renders. */}
      <Section tone={deepDiveSection ? 'cream' : 'white'} border={deepDiveSection ? 'none' : 'bottom'}>
        <SectionHeading
          title={`${INDUSTRY_LABELS[industry]} products for wholesale reorder planning.`}
          action={{ href: `/catalog?industry=${industry}`, label: heroCatalogLabel }}
        />
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <IndustryProductCard
              key={product.sku}
              href={getCatalogOverviewPath(product)}
              image={{ src: product.image, alt: getCatalogProductAlt(product) }}
              title={product.name}
              meta={`SKU ${product.sku}`}
              price={`From ${money(product.startingPrice)}/case`}
              cta="View product"
            />
          ))}
        </ul>
      </Section>

      <Section
        tone={deepDiveSection ? 'white' : 'cream'}
        border={deepDiveSection ? 'y' : 'none'}
        containerClassName="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16"
      >
        <div className="min-w-0">
          <SectionHeading
            title="Most Ordered Sizes"
            lede="Need a different format? Filter by size and bag type in the main catalog."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="secondary" href={`/catalog?industry=${industry}`}>
              Open filtered catalog view
            </Button>
          </div>
        </div>
        <ul className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-3 lg:self-center">
          {sizes.map((size) => (
            <li key={size} className={cx(CARD_BASE, 'p-5')}>
              <p className="break-words font-display text-2xl font-extrabold text-ink" style={{ fontStretch: '78%' }}>
                {size}
              </p>
            </li>
          ))}
        </ul>
        <Callout
          className="lg:col-span-2"
          action={
            <div className="flex flex-wrap gap-3">
              <Button href="/makeyourquote">Get a price</Button>
              <Button variant="secondary" href={bottomCatalogHref}>
                {bottomCatalogLabel}
              </Button>
            </div>
          }
        >
          <strong className="text-ink">Ready to order from this wholesale bag program?</strong> Browse the most
          relevant catalog and move straight into case-level quote building.
        </Callout>
      </Section>

      {deepDiveSection && (
        <Section>
          <SectionHeading title={deepDiveSection.title} />
          <div className="mt-6 max-w-2xl space-y-4 text-lg text-body">
            {deepDiveSection.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Section>
      )}

      {faqItems && faqItems.length > 0 && (
        <FaqSection
          title={faqTitle}
          intro={faqIntro}
          items={faqItems}
          action={
            <Button variant="secondary" href={contactTextHref} className="mt-6">
              Text {contactPhone}
            </Button>
          }
        />
      )}
    </div>
  )
}
