import HeroPhoto from '@/components/pages/seo-landing/HeroPhoto'
import SkuCard from '@/components/pages/seo-landing/SkuCard'
import StatCard from '@/components/pages/seo-landing/StatCard'
import FaqSection from '@/components/seo/FaqSection'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import { ArrowLink, Breadcrumbs, Button, Callout, Card, Heading, PageHero, Section, SectionHeading } from '@/components/ui'
import { getCatalogOverviewPath, money, type CatalogProduct } from '@/lib/catalogProducts'
import { getComplianceNote } from '@/lib/seo/compliance'
import { getDeliveryEstimate } from '@/lib/seo/delivery'
import { getIndustryProducts, getIndustryRecommendedSizes, type IndustryMeta } from '@/lib/seo/industries'
import type { CityCounts, CityData } from '@/lib/seo/cities'
import { getCatalogProductAlt } from '@/lib/seo/imageAlt'

function formatNumber(value: number) {
  return new Intl.NumberFormat('en-US').format(value)
}

function getCompetitionLabel(count: number) {
  if (count >= 25) return 'High'
  if (count >= 10) return 'Moderate'
  if (count >= 1) return 'Low'
  return 'Limited'
}

function getPriceRange(product: CatalogProduct) {
  const prices = product.sizePricing?.map((row) => row.price) || [product.startingPrice]
  const min = Math.min(...prices)
  const max = Math.max(...prices)
  return min === max ? `${money(min)} per case` : `${money(min)} - ${money(max)} per case`
}

export default function IndustryCityPage({
  industry,
  city,
  counts,
}: {
  industry: IndustryMeta
  city: CityData
  counts: CityCounts
}) {
  const delivery = getDeliveryEstimate(city.distanceMiles, city.pickupEligible)
  const industryCount = counts.industryCounts[industry.key] ?? 0
  const competitionLabel = getCompetitionLabel(counts.competitionCount)
  const complianceNote = getComplianceNote(industry.key, city.state)
  const recommendedSizes = getIndustryRecommendedSizes(industry)
  const products = getIndustryProducts(industry).slice(0, 3)
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        name: 'Bag Supply Co',
        url: `https://bagsupplyco.com/${industry.slug}/${city.slug}`,
        telephone: '(704) 862-9256',
        areaServed: {
          '@type': 'City',
          name: `${city.city}, ${city.stateAbbr}`,
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: '912 Houston Drive',
          addressLocality: 'Monroe',
          addressRegion: 'NC',
          postalCode: '28110',
          addressCountry: 'US',
        },
      },
      ...products.map((product) => {
        const prices = product.sizePricing?.map((row) => row.price) || [product.startingPrice]
        const min = Math.min(...prices)
        return {
          '@type': 'Product',
          name: product.name,
          sku: product.sku,
          brand: 'Bag Supply Co',
          offers: {
            '@type': 'Offer',
            priceCurrency: 'USD',
            price: min,
            availability: 'https://schema.org/InStock',
          },
        }
      }),
    ],
  }

  const faqItems = [
    {
      question: `How fast can you deliver ${industry.marketLabel} bags to ${city.city}?`,
      answer: `Typical delivery is ${delivery.timeline.toLowerCase()} based on ${delivery.distanceLabel}.`,
    },
    {
      question: 'Is same-day pickup available?',
      answer: city.pickupEligible
        ? 'Yes. Orders picked before the daily cutoff can be staged for same-day pickup in Monroe, NC.'
        : 'Pickup is not available at this distance, but freight delivery remains fast and consistent.',
    },
    {
      question: `How many ${industry.marketLabel} locations are nearby?`,
      answer: `Census County Business Patterns reports ${formatNumber(industryCount)} NAICS ${industry.naics} establishments in ${counts.countyName}.`,
    },
    {
      question: 'What sizes are most common?',
      answer: `Most ${industry.marketLabel} orders use ${recommendedSizes.join(', ')} depending on item mix.`,
    },
  ]
  const heroProduct = products[0]

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHero
        breadcrumbs={
          <Breadcrumbs
            tone="hero"
            items={[{ label: industry.label, href: `/${industry.slug}` }, { label: `${city.city}, ${city.stateAbbr}` }]}
          />
        }
        title={
          <>
            {industry.label} in {city.city}, {city.stateAbbr}
          </>
        }
        lede={
          <>
            Factory-direct {industry.label} with fast replenishment from Monroe, North Carolina. Built for teams that
            need predictable case planning and consistent supply.
          </>
        }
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
        aside={
          heroProduct ? <HeroPhoto src={heroProduct.image} alt={getCatalogProductAlt(heroProduct)} /> : undefined
        }
      />

      <Section aria-label={`${industry.label} in ${city.city} at a glance`}>
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            size="lg"
            label="Local presence"
            value={formatNumber(industryCount)}
            detail={`County CBP establishments for NAICS ${industry.naics} in ${counts.countyName}.`}
          />
          <StatCard label="Delivery timeline" value={delivery.timeline} detail={delivery.distanceLabel} />
          <StatCard
            label="Pickup option"
            value={city.pickupEligible ? 'Same-day pickup' : 'Pickup not available'}
            detail={delivery.pickupLabel}
          />
          {/* Competitor count kept (CBP data, wording unchanged); owner to decide if it stays. See notes. */}
          <StatCard
            label="Wholesale alternatives"
            value={competitionLabel}
            detail={`${counts.competitionCount} paper/industrial supply wholesalers in ${counts.countyName}.`}
          />
        </ul>
        {complianceNote && (
          <Card className="mt-12">
            <Heading level={2} size="card">
              {city.state} compliance note
            </Heading>
            <p className="mt-3 max-w-3xl text-body">{complianceNote}</p>
          </Card>
        )}
      </Section>

      <Section tone="white" border="y">
        <SectionHeading
          title="Recommended bag SKUs"
          lede={`These are the most requested SKUs for ${industry.marketLabel} orders, with pricing pulled directly from our live catalog.`}
        />
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <SkuCard
              key={product.sku}
              href={getCatalogOverviewPath(product)}
              image={{ src: product.image, alt: getCatalogProductAlt(product) }}
              sku={product.sku}
              name={product.name}
              details={<>Common sizes: {product.sizeOptions.slice(0, 3).join(', ')}</>}
              price={getPriceRange(product)}
              cta="See sizes and prices"
            />
          ))}
        </ul>
      </Section>

      {/* This FAQ never emitted FAQPage JSON-LD; it still does not (the LocalBusiness/Product schema above is unchanged). */}
      <FaqSection title={`Local ${industry.marketLabel} FAQ`} items={faqItems}>
        <Callout
          className="mt-12"
          action={
            <Button href="/makeyourquote">Get a price</Button>
          }
        >
          Share your bag size, quantity, color count, and timeline to receive production options.
        </Callout>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          <ArrowLink href={`/${industry.slug}`}>View {industry.label} hub</ArrowLink>
          <ArrowLink href={`/local/${city.slug}`}>Explore {city.city} market page</ArrowLink>
        </div>
      </FaqSection>
    </div>
  )
}
