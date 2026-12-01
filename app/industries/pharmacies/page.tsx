import type { Metadata } from 'next'
import FallbackImage from '@/components/FallbackImage'
import IndustryProductCard from '@/components/pages/industry/IndustryProductCard'
import PharmacyPhotoGrid from '@/components/pages/industry/PharmacyPhotoGrid'
import BagSizeTable from '@/components/pages/industry/BagSizeTable'
import StructuredData from '@/components/seo/StructuredData'
import { contactPhone, contactPhoneHref, contactTextHref } from '@/components/siteConfig'
import { getCatalogOverviewPath, getCatalogProductBySlug, money, type CatalogProduct } from '@/lib/catalogProducts'
import {
  Breadcrumbs,
  Button,
  Callout,
  CheckList,
  FaqSection,
  Heading,
  PageHero,
  Section,
  SectionHeading,
  SmartLink,
  TrustList,
} from '@/components/ui'
import { getCatalogProductAlt } from '@/lib/seo/imageAlt'
import { buildPageMetadata } from '@/lib/seo/pageMetadata'
import { buildFaqJsonLd } from '@/lib/seo/structuredData'

// Target searches: "pharmacy bags wholesale", "pharmacy bags", "prescription bags wholesale", "custom pharmacy bags".
// Facts on this page come only from components/ui/trustFacts.ts, the product data and confirmed owner answers.
export const metadata: Metadata = buildPageMetadata({
  title: 'Pharmacy Bags Wholesale: Stock & Custom',
  description:
    'Wholesale pharmacy bags by the case: white paper prescription bags in 9 sizes, stock or custom printed in up to 3 colors. Made in the USA, proof first.',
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

const faqItems = [
  {
    question: 'What sizes do pharmacy bags come in?',
    answer:
      'Our white paper pharmacy bags come in nine sizes. The most used are the #21 (3.5" x 1.5" x 10"), #22 (4.5" x 2.25" x 11") and #23 (5" x 2" x 10") gusseted bags for single prescriptions, the #25 (6" x 3.5" x 11") and #26 (6.5" x 4" x 13.5") square-bottom bags for larger orders, and the #12 (7" x 10") flat bag. The full list with case counts is in the size table on this page.',
  },
  {
    question: 'How many pharmacy bags are in a case?',
    answer:
      'It depends on the size: 3,000 per case for the #21, #22, #23 and #12; 2,000 for the #14; 1,000 for the #25, #26 and #15; and 500 for the #28. Custom printed #25 bags come 2,000 per case.',
  },
  {
    question: 'What is the minimum order for custom printed pharmacy bags?',
    answer:
      '4 cases per size. For the #25 and #28 the minimum is 6,000 bags. Each size is priced on its own quantity, and you approve a digital proof before anything prints.',
  },
  {
    question: 'How long do custom pharmacy bags take?',
    answer:
      'Custom printed bags are typically ready 2–3 weeks after you approve the proof (the holiday season can run longer). Blank stock bags ship the same day if you order before 2pm ET.',
  },
  {
    question: 'Is there a setup fee?',
    answer:
      'A one-time $75 art and plate fee per bag size, plus $35 for each extra printed side. Reorders of the same design carry no new fee unless the art changes.',
  },
  {
    question: 'How much is shipping on wholesale pharmacy bags?',
    answer:
      'Orders of 8 or more cases have no freight charge, only a fuel surcharge. Orders under 8 cases ship UPS Ground at cost.',
  },
  {
    question: 'Do your pharmacy bags meet the New Jersey recycled-content law?',
    answer:
      'Yes. Our white paper bags contain 45% post-consumer recycled paper, which meets New Jersey’s 40% requirement. All of our bags are made in the USA.',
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
        eyebrow="Pharmacies"
        breadcrumbs={<Breadcrumbs items={[{ label: 'Industries', href: '/industries' }, { label: 'Pharmacies' }]} />}
        title="Pharmacy bags, wholesale by the case"
        lede="White paper prescription bags in nine sizes for independent pharmacies. Buy stock designs by the case, or print your pharmacy’s logo in 1, 2 or 3 colors."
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
            4-case minimum per size <span aria-hidden="true">·</span> Proof before print{' '}
            <span aria-hidden="true">·</span> Made in the USA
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
              <li>Stock designs in the prescription sizes pharmacies use most.</li>
              <li>Custom print in up to 3 colors on the same sizes.</li>
            </ul>
          </div>
        }
      />

      <Section containerClassName="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
        <div className="min-w-0">
          <SectionHeading title="Wholesale pharmacy bags from a family of bag makers" />
          <div className="mt-6 max-w-2xl space-y-4 text-lg text-body">
            <p>
              We have been making paper bags in North Carolina and New Jersey since 1955, and today we serve about 700
              pharmacies and vet clinics in New Jersey and about 500 in New York. You buy direct, by the case, with case
              prices shown up front for every stock size.
            </p>
            <p>
              Most independent pharmacies run two kinds of bags: stock prescription bags for daily volume, and custom
              printed bags with the pharmacy’s name and phone number for the front counter. We make both on the same
              white paper sizes, so one supplier covers your whole counter.
            </p>
            <p>
              Every bag is made in the USA from paper with 45% post-consumer recycled content, which meets New
              Jersey’s 40% recycled-content law. Bags are bar-coded, and distributors can have orders blind
              drop-shipped straight to their customers.
            </p>
          </div>
        </div>
        <div className="min-w-0 self-start">
          <Heading level={3} size="step">
            What you can count on
          </Heading>
          <TrustList className="mt-5" />
        </div>
      </Section>

      <Section tone="white" border="y">
        <SectionHeading
          title="Pharmacy bag sizes"
          lede="Every stock size, with bags per case and the stock case price. Measurements are width × depth (gusset) × height in inches; flat bags have no gusset."
          action={{ href: '/blog/rx-bag-sizes-chart', label: 'Rx bag sizes guide' }}
        />
        {heroProduct && (
          <BagSizeTable
            className="mt-8 max-w-4xl"
            product={heroProduct}
            caption="White paper pharmacy bag sizes and stock case prices (GS design)"
          />
        )}
        <p className="mt-6 max-w-3xl text-body">
          Single prescriptions usually go in a #21, #22 or #23. The #25 and #26 square-bottom bags stand open for
          larger or multiple orders, and the #12 flat bag suits paperwork and small items. Need something bigger? The
          plastic GS design comes in #30, #32 and #35.
        </p>
      </Section>

      <Section tone="white" border="y">
        <SectionHeading
          title="Stock pharmacy bag designs"
          lede="Three ready-made designs, priced by the case. Open a design to see every size and price."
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
          title="Custom printed pharmacy bags"
          lede="Your pharmacy’s logo, phone number and website on every bag, in 1, 2 or 3 ink colors on the same white paper sizes."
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
        <CheckList
          className="mt-10 max-w-3xl"
          items={[
            '4 cases minimum per size (6,000 bags for the #25 and #28).',
            'One-time $75 art and plate fee per bag size; $35 per extra printed side. No new fee on reorders unless the art changes.',
            'You approve a digital proof before anything prints.',
            'Typically ready 2–3 weeks after proof approval; longer around the holidays.',
            '8+ cases: no freight charge, fuel surcharge only. Under 8 cases ships UPS Ground at cost.',
          ]}
        />
        <Callout
          className="mt-12"
          action={
            <div className="flex flex-wrap gap-3">
              <Button href="/makeyourquote">Get a price</Button>
              <Button variant="secondary" href="/request-sample">
                Request a sample
              </Button>
              <Button variant="secondary" href={contactPhoneHref}>
                Call {contactPhone}
              </Button>
            </div>
          }
        >
          <strong className="text-ink">Want to see the paper and print first?</strong> Request a sample, or get an
          instant price for your sizes and quantities online.
        </Callout>
      </Section>

      <FaqSection
        title="Wholesale pharmacy bag questions"
        intro="Sizes, case counts, minimums, lead times and shipping."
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
