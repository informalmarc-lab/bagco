import type { Metadata } from 'next'
import FallbackImage from '@/components/FallbackImage'
import IndustryProductCard from '@/components/pages/industry/IndustryProductCard'
import PharmacyPhotoGrid from '@/components/pages/industry/PharmacyPhotoGrid'
import StructuredData from '@/components/seo/StructuredData'
import { contactPhone, contactPhoneHref, contactTextHref } from '@/components/siteConfig'
import { getCatalogOverviewPath, getCatalogProductBySlug, money, type CatalogProduct } from '@/lib/catalogProducts'
import { Button, CARD_BASE, Callout, FaqSection, Heading, PageHero, Section, SectionHeading, SmartLink, cx } from '@/components/ui'
import { getCatalogProductAlt } from '@/lib/seo/imageAlt'
import { buildPageMetadata } from '@/lib/seo/pageMetadata'
import { buildFaqJsonLd } from '@/lib/seo/structuredData'

export const metadata: Metadata = buildPageMetadata({
  title: 'Wholesale Pharmacy Bags for Independent Pharmacies',
  description:
    'Wholesale pharmacy bags for buyers who need stock prescription sizes, custom print options, and BagSupplyCo support for dependable reorders.',
  path: '/industries/pharmacies',
  imagePath: '/catalog/pharmacy/gs/GS-22-FRONT.webp',
})

const featuredPharmacySlugs = [
  'pharmacy-bag-gs-design',
  'pharmacy-bag-thank-you-design',
  'pharmacy-bags-plastic-gs-design',
] as const

const featuredCustomSlugs = [
  'full-custom-1-color-bags',
  'full-custom-2-color-bags',
  'full-custom-3-color-bags',
] as const

const aboutPoints = [
  'Stocked prescription bag programs keep daily script handoff fast and predictable.',
  'Branded carry-out options help independent pharmacies reinforce trust at checkout.',
  'One quote path makes it easier to plan stock replenishment and custom print together.',
]

const faqItems = [
  {
    question: 'Which pharmacy bag sizes should an independent pharmacy stock first?',
    answer:
      'Most independent pharmacies start with the most common prescription bag sizes such as #21, #22, #25, and #12 to cover daily script volume efficiently.',
  },
  {
    question: 'Can BagSupplyCo support both stock pharmacy bags and custom printed pharmacy bags?',
    answer:
      'Yes. Pharmacies often begin with stock white paper bags, then add custom print once they want stronger front-counter branding without changing suppliers.',
  },
  {
    question: 'Where do I browse the full pharmacy bag catalog before requesting pricing?',
    answer:
      'Use the pharmacy catalog page to compare GS, TY, and plastic GS bag families, then build a quote once you know the sizes your pharmacy needs.',
  },
]

function getFeaturedPharmacyProducts(): CatalogProduct[] {
  return featuredPharmacySlugs
    .map((slug) => getCatalogProductBySlug(slug))
    .filter((product): product is CatalogProduct => Boolean(product))
}

function getFeaturedCustomProducts(): CatalogProduct[] {
  return featuredCustomSlugs
    .map((slug) => getCatalogProductBySlug(slug))
    .filter((product): product is CatalogProduct => Boolean(product))
}

export default function PharmaciesIndustryPage() {
  const heroProduct = getCatalogProductBySlug('pharmacy-bag-gs-design')
  const featuredProducts = getFeaturedPharmacyProducts()
  const customProducts = getFeaturedCustomProducts()

  return (
    <div>
      <StructuredData data={buildFaqJsonLd(faqItems)} />
      <PageHero
        eyebrow="Pharmacy Programs"
        titleSize="section"
        title="Pharmacy bag programs built for independent counters that need stock now and branded carry-out later."
        lede="Keep prescription pickup moving with stocked paper pharmacy bags, then layer in custom print when you are ready to tighten up patient-facing branding across your locations."
        actions={
          <>
            <Button size="lg" href="/makeyourquote" arrow>
              Get a price
            </Button>
            <Button size="lg" variant="secondary" href="/catalog/pharmacy">
              View all pharmacy bags
            </Button>
          </>
        }
        note={
          <>
            3 stocked families <span aria-hidden="true">·</span> 3 custom print options{' '}
            <span aria-hidden="true">·</span> Stock + custom planning
          </>
        }
        asideTone="light"
        aside={
          <div className="rounded-panel bg-white p-4 sm:p-6">
            {heroProduct && (
              <SmartLink
                href={getCatalogOverviewPath(heroProduct)}
                className="relative mx-auto block aspect-square w-full max-w-[360px] overflow-hidden rounded-button"
              >
                <FallbackImage
                  src={heroProduct.image}
                  fallbackSrc="/images/catalog/placeholder.svg"
                  alt={getCatalogProductAlt(heroProduct)}
                  fill
                  className="object-contain"
                  sizes="(min-width: 1024px) 360px, 90vw"
                  priority
                />
              </SmartLink>
            )}
            <ul className="mt-4 grid gap-3 border-t border-line pt-4 text-sm text-body sm:grid-cols-2">
              <li>Stock sizes cover the most common prescription pickup formats.</li>
              <li>Custom print adds branded carry-out without changing suppliers.</li>
            </ul>
          </div>
        }
      />

      <Section containerClassName="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
        <div className="min-w-0">
          <SectionHeading title="Wholesale paper bags for independent pharmacies that need cleaner prescription handoff." />
          <div className="mt-6 max-w-2xl space-y-4 text-lg text-body">
            <p>
              Independent pharmacies usually need a packaging mix that does two jobs at once: support daily script
              volume with ready-to-ship stock bags and give the front counter a more polished branded handoff when
              custom print makes sense. This page is structured around that exact workflow.
            </p>
            <p>
              Start with the most-used prescription sizes, then move into custom 1-color, 2-color, or 3-color options
              when you want stronger carry-out recognition. Keeping both lanes under one supplier makes replenishment
              easier and reduces friction for repeat quote requests.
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
        </div>
      </Section>

      <Section tone="white" border="y">
        <SectionHeading
          title="Three stocked pharmacy bag families covering the core lineup."
          lede="Start with GS, TY, or Plastic GS depending on the type of pharmacy handoff you need, then use the full product page to choose the size that fits your script flow."
          action={{ href: '/catalog/pharmacy', label: 'View all pharmacy bags' }}
        />
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <IndustryProductCard
              key={product.sku}
              href={getCatalogOverviewPath(product)}
              image={{ src: product.image, alt: getCatalogProductAlt(product) }}
              title={product.name}
              meta={`SKU ${product.sku}`}
              description={product.description}
              details={[product.caseCount, product.sizeOptions.slice(0, 2).join(' / ')]}
              price={`From ${money(product.startingPrice)} / case`}
              cta="See sizes and prices"
            />
          ))}
        </ul>
      </Section>

      <PharmacyPhotoGrid />

      <Section>
        <SectionHeading
          title="Custom 1-color, 2-color, and 3-color pharmacy bag programs."
          lede="Use the same core prescription sizes in a custom print lane when you are ready to standardize branding across independent locations, recurring orders, or higher-traffic counters."
          action={{ href: '/catalog/custom', label: 'View custom bag options' }}
        />
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {customProducts.map((product) => (
            <IndustryProductCard
              key={product.sku}
              href="/makeyourquote"
              image={{ src: product.image, alt: getCatalogProductAlt(product) }}
              title={product.name}
              meta={`SKU ${product.sku}`}
              details={[product.caseCount, 'Standard Rx sizes plus flat and gusset-bottom formats.']}
              price={`From ${money(product.startingPrice)} / case`}
              cta="Get a price"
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
          <strong className="text-ink">
            Ready to line up a pharmacy bag program that covers both stock and branded carry-out?
          </strong>{' '}
          Start with the quote and we can help you map the right prescription bag sizes, custom print path, and
          reorder cadence for your pharmacy operation.
        </Callout>
      </Section>

      <FaqSection
        title="Wholesale pharmacy bag FAQs for independent pharmacy buyers."
        intro="These answers help pharmacy teams compare stock bag sizes, custom print options, and the next step into the pharmacy catalog."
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
