import type { Metadata } from 'next'
import FallbackImage from '@/components/FallbackImage'
import IndustryProductCard from '@/components/pages/industry/IndustryProductCard'
import StructuredData from '@/components/seo/StructuredData'
import { contactPhone, contactPhoneHref, contactTextHref } from '@/components/siteConfig'
import {
  getCatalogOverviewPath,
  getCatalogProductBySlug,
  getCatalogProductsByIndustry,
  money,
  type CatalogProduct,
} from '@/lib/catalogProducts'
import { Button, CARD_BASE, Callout, FaqSection, Heading, PageHero, Section, SectionHeading, SmartLink, cx } from '@/components/ui'
import { getCatalogProductAlt } from '@/lib/seo/imageAlt'
import { buildPageMetadata } from '@/lib/seo/pageMetadata'
import { buildFaqJsonLd } from '@/lib/seo/structuredData'

export const metadata: Metadata = buildPageMetadata({
  title: 'Wholesale Smoke Shop Bags and Packaging',
  description:
    'Wholesale smoke shop bags for buyers who need discreet paper carryout, stocked designs, and custom printed bags with simple case pricing.',
  path: '/industries/smoke-shops',
  imagePath: '/images/catalog/smoke-shop/dispensary-bag-design-10.webp',
})

const featuredSmokeShopSlugs = [
  'dispensary-bag-design-10',
  'dispensary-bag-design-11',
  'dispensary-bag-design-12',
  'dispensary-bag-design-13',
  'dispensary-bag-design-14',
  'dispensary-bag-design-15',
]

const aboutPoints = [
  'Stocked paper designs give smoke shops a discreet carryout option without waiting on custom print setup.',
  'Keeping the program to Classic RX and #12-DS sizes makes storage, reordering, and front-counter handoff easier.',
  'Design variety lets teams refresh the look of the bag wall without changing the core case-count program.',
]

const faqItems = [
  {
    question: 'What bag sizes work best for smoke shop carryout?',
    answer:
      'Most smoke shop buyers stay with Classic RX and #12-DS paper bag formats because they simplify checkout, storage, and repeat ordering.',
  },
  {
    question: 'Can smoke shops get bags custom printed with their logo?',
    answer:
      'Yes. Any of our paper bag sizes can be custom printed in 1 to 3 colors. Build a quote online to see pricing for your size and quantity.',
  },
  {
    question: 'Which catalog page should a smoke shop buyer use first?',
    answer:
      'Start with the smoke shop paper bag selection on this page. If you want your logo on the bag, use the custom quote builder.',
  },
]

function getFeaturedProducts(): CatalogProduct[] {
  return featuredSmokeShopSlugs
    .map((slug) => getCatalogProductBySlug(slug))
    .filter((product): product is CatalogProduct => Boolean(product))
}

export default function SmokeShopsIndustryPage() {
  const smokeShopProducts = getCatalogProductsByIndustry('smoke-shop')
  const featuredProducts = getFeaturedProducts()
  const firstProduct = featuredProducts[0]

  return (
    <div>
      <StructuredData data={buildFaqJsonLd(faqItems)} />
      <PageHero
        eyebrow="Smoke Shop Programs"
        titleSize="section"
        title="Stocked dispensary style paper bags for smoke shops that need discreet carryout fast."
        lede="Give your front counter a cleaner paper handoff with stocked bag designs built for smoke shops, vape counters, and specialty retailers. The lineup stays simple: 15 designs, two proven sizes, and predictable case pricing."
        actions={
          <>
            <Button size="lg" href="/makeyourquote" arrow>
              Get a price
            </Button>
            <Button size="lg" variant="secondary" href="/catalog?industry=smoke-shop">
              Browse smoke shop catalog
            </Button>
          </>
        }
        note={
          <>
            15 stocked designs <span aria-hidden="true">·</span> Classic RX and #12-DS{' '}
            <span aria-hidden="true">·</span> From {money(43.4)} / case.{' '}
            <a href={contactTextHref} className="font-semibold underline decoration-1 underline-offset-4 hover:no-underline">
              Text our team
            </a>
          </>
        }
        asideTone="light"
        aside={
          <div className="rounded-panel bg-white p-4 sm:p-6">
            {firstProduct && (
              <SmartLink
                href={getCatalogOverviewPath(firstProduct)}
                className="relative block aspect-[4/3] w-full overflow-hidden rounded-button"
              >
                <FallbackImage
                  src={firstProduct.image}
                  fallbackSrc="/images/catalog/placeholder.svg"
                  alt={getCatalogProductAlt(firstProduct)}
                  fill
                  className="object-contain"
                  sizes="(min-width: 1024px) 44vw, 90vw"
                  priority
                />
              </SmartLink>
            )}
            <ul className="mt-4 grid gap-3 border-t border-line pt-4 text-sm text-body sm:grid-cols-2">
              <li>Stock paper program with two consistent bag sizes</li>
              <li>Ideal for discreet checkout and repeat replenishment</li>
            </ul>
          </div>
        }
      />

      <Section containerClassName="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
        <div className="min-w-0">
          <SectionHeading title="Wholesale smoke shop paper bags for discreet retail carryout." />
          <div className="mt-6 max-w-2xl space-y-4 text-lg text-body">
            <p>
              Smoke shops often need packaging that feels more polished than a blank kraft bag but does not require the
              lead time, proofs, and minimums of a full custom run. This stocked design lineup gives teams a faster path:
              choose the look you want, keep the size program consistent, and reorder the same format as traffic changes.
            </p>
            <p>
              Because every design shares the same core bag sizes and case model, stores can standardize checkout flow,
              storage, and reorder timing while still rotating graphics across locations or seasons. It is a simpler way
              to keep the counter looking intentional without rebuilding the entire bag program.
            </p>
          </div>
        </div>
        <div className="min-w-0 self-start">
          <Heading level={3} size="step">
            Why it works
          </Heading>
          <ul className="mt-5 grid gap-3">
            {aboutPoints.map((point) => (
              <li key={point} className={cx(CARD_BASE, 'p-5 text-body')}>
                {point}
              </li>
            ))}
          </ul>
          <div className={cx(CARD_BASE, 'mt-5 p-5 sm:p-6')}>
            <Heading level={3} size="step">
              Program snapshot
            </Heading>
            <p className="mt-3 font-semibold text-brand">{smokeShopProducts.length} stocked SKUs</p>
            <ul className="mt-2 space-y-1 text-body">
              <li>1,000/case model across the smoke shop paper program.</li>
              <li>Most-used sizes: Classic RX (10&quot; x 5&quot; x 1&quot;) and #12-DS (7&quot; x 10&quot;).</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="white" border="y">
        <SectionHeading
          title="Featured smoke shop bag designs ready for size selection."
          lede="Start with one of the stocked designs below, then choose your size on the product page. Every SKU stays in the same two-size paper program to keep ordering and replenishment simple."
          action={{ href: '/catalog?industry=smoke-shop', label: 'Open full smoke shop catalog' }}
        />
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <IndustryProductCard
              key={product.sku}
              href={getCatalogOverviewPath(product)}
              image={{ src: product.image, alt: getCatalogProductAlt(product) }}
              title={product.name}
              meta={`SKU ${product.sku}`}
              details={[product.caseCount, product.sizeOptions.join(' / ')]}
              price={`From ${money(product.startingPrice)} / case`}
              cta="View product"
            />
          ))}
        </ul>
        <Callout
          className="mt-12"
          action={
            <div className="flex flex-wrap gap-3">
              <Button href="/makeyourquote">Get a price</Button>
              <Button variant="secondary" href={contactPhoneHref}>
                Call {contactPhone}
              </Button>
            </div>
          }
        >
          <strong className="text-ink">Ready to standardize your smoke shop paper bag lineup?</strong> Browse the
          stocked catalog, pick the bag style that fits your counter, and we can help you line up repeat ordering or
          build a broader packaging program around it.
        </Callout>
      </Section>

      <FaqSection
        title="Wholesale smoke shop bag FAQs for specialty retail buyers."
        intro="These answers cover the common sizing, category-mix, and reorder questions smoke shop buyers ask before choosing packaging."
        items={faqItems}
        action={
          <Button variant="secondary" href={contactTextHref} className="mt-6">
            Text {contactPhone}
          </Button>
        }
      />
    </div>
  )
}
