import type { Metadata } from 'next'
import FallbackImage from '@/components/FallbackImage'
import IndustryProductCard from '@/components/pages/industry/IndustryProductCard'
import StructuredData from '@/components/seo/StructuredData'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import { Button, CARD_BASE, Callout, FaqSection, Heading, PageHero, Section, SectionHeading, cx } from '@/components/ui'
import { getRetailProductAlt } from '@/lib/seo/imageAlt'
import { buildPageMetadata } from '@/lib/seo/pageMetadata'
import { buildFaqJsonLd } from '@/lib/seo/structuredData'
import { getAllRetailProducts, getRetailStartingPrice } from '@/lib/retailCatalog'
import { money } from '@/lib/catalogProducts'

export const metadata: Metadata = buildPageMetadata({
  title: 'Wholesale Retail Bags for Stores',
  description:
    'Wholesale retail bags for store buyers who need checkout-ready carryout, clear pricing, and BagSupplyCo support for repeat orders.',
  path: '/industries/retail',
  imagePath: '/images/catalog/retail-bags/thank-you-t-shirt-bags-main.webp',
})

const whyItWorks = [
  'Fixed case pricing makes checkout bag planning easier for multi-store and independent buyers.',
  'Stocked retail bags reduce lead-time stress when stores need a quick reorder.',
  'The retail category links directly back to the catalog for fast SKU comparison and quote follow-up.',
]

const faqItems = [
  {
    question: 'Which retail stores are the best fit for this checkout bag program?',
    answer:
      'Convenience stores, gift shops, small retailers, and everyday checkout counters are the best fit because they need simple, reorder-friendly carryout bags.',
  },
  {
    question: 'Can I review pricing before contacting BagSupplyCo?',
    answer:
      'Yes. The retail bag catalog shows fixed case pricing and shipping breakpoints so buyers can compare options before requesting a quote.',
  },
  {
    question: 'Where should I go to see the full retail bag category?',
    answer:
      'Use the retail bag catalog to compare all available checkout bag variants, then return to BagSupplyCo for quote help if you need broader packaging support.',
  },
]

export default function RetailIndustryPage() {
  const products = getAllRetailProducts()
  const featuredProduct = products[0]
  const startingPrice = getRetailStartingPrice()

  return (
    <div>
      <StructuredData data={buildFaqJsonLd(faqItems)} />

      <PageHero
        eyebrow="Retail Programs"
        title="Wholesale Retail Bags for Convenience Stores and Gift Shops"
        lede="Keep checkout simple with stocked retail bags that give store buyers clear case pricing, repeat-order visibility, and fast BagSupplyCo support."
        actions={
          <>
            <Button size="lg" href="/makeyourquote" arrow>
              Get a price
            </Button>
            <Button size="lg" variant="secondary" href="/catalog/retail-bags">
              Browse retail bag catalog
            </Button>
          </>
        }
        note={
          <>
            {/* "Free shipping on 2+ cases" is the retail catalog's existing copy; see .redesign-notes/industry.md. */}
            Starting at {money(startingPrice)} / case <span aria-hidden="true">·</span> Free shipping on 2+ cases
          </>
        }
        asideTone="light"
        aside={
          featuredProduct ? (
            <div className="rounded-panel bg-white p-4 sm:p-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-button">
                <FallbackImage
                  src={featuredProduct.image}
                  fallbackSrc="/images/catalog/placeholder.svg"
                  alt={getRetailProductAlt(featuredProduct)}
                  fill
                  className="object-contain"
                  sizes="(min-width: 1024px) 44vw, 90vw"
                  priority
                />
              </div>
              <ul className="mt-4 grid gap-3 border-t border-line pt-4 text-sm text-body sm:grid-cols-2">
                <li>Retail checkout bags for convenience stores and gift shops</li>
                <li>Most buyers start with stocked thank-you t-shirt bags</li>
              </ul>
            </div>
          ) : undefined
        }
      />

      <Section containerClassName="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
        <div className="min-w-0">
          <SectionHeading title="Wholesale retail checkout bags built for fast-moving store counters." />
          <div className="mt-6 max-w-2xl space-y-4 text-lg text-body">
            <p>
              Retail buyers usually want a bag program that is simple to stock, easy to reorder, and priced clearly
              enough that store managers can make decisions quickly. This page is built for that kind of checkout
              workflow.
            </p>
            <p>
              Start with the stocked retail bag catalog, compare the case options that match your counter volume, and
              use BagSupplyCo when you need a broader quote or another category tied into the same buying plan.
            </p>
          </div>
        </div>
        <div className="min-w-0 self-start">
          <Heading level={3} size="step">
            Why it works
          </Heading>
          <ul className="mt-5 grid gap-3">
            {whyItWorks.map((point) => (
              <li key={point} className={cx(CARD_BASE, 'p-5 text-body')}>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="white" border="y">
        <SectionHeading
          title="Retail checkout bag options for everyday store reorders."
          lede="Compare stocked retail bag variants, then move into the full retail catalog for exact case counts and pricing."
          action={{ href: '/catalog/retail-bags', label: 'Open retail bag catalog' }}
        />
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <IndustryProductCard
              key={product.slug}
              href={`/catalog/retail-bags/${product.slug}`}
              image={{ src: product.image, alt: getRetailProductAlt(product) }}
              title={product.name}
              meta={`SKU ${product.sku}`}
              description={product.description}
              price={`From ${money(Math.min(...product.variants.map((variant) => variant.price)))} / case`}
              cta="View product"
            />
          ))}
        </ul>
        <Callout
          className="mt-12"
          action={
            <div className="flex flex-wrap gap-3">
              <Button href="/makeyourquote">Get a price</Button>
              <Button variant="secondary" href="/catalog/retail-bags">
                Browse retail catalog
              </Button>
            </div>
          }
        >
          Compare stocked retail bag variants in the full retail catalog, or get a price for printed paper bags.
        </Callout>
      </Section>

      <FaqSection
        title="Wholesale retail bag FAQs for store buyers."
        intro="These answers cover the key questions retail buyers ask before moving into the category page."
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
