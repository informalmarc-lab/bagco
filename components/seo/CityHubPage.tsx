import HeroPhoto from '@/components/pages/seo-landing/HeroPhoto'
import StatCard from '@/components/pages/seo-landing/StatCard'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import { ArrowLabel, Button, Callout, Card, Heading, PageHero, Section, SectionHeading, TrustList } from '@/components/ui'
import { getDeliveryEstimate } from '@/lib/seo/delivery'
import { getIndustryRoutesForCity, type CityCounts, type CityData } from '@/lib/seo/cities'

function formatNumber(value: number) {
  return new Intl.NumberFormat('en-US').format(value)
}

export default function CityHubPage({ city, counts }: { city: CityData; counts: CityCounts }) {
  const delivery = getDeliveryEstimate(city.distanceMiles, city.pickupEligible)
  const industryLinks = getIndustryRoutesForCity(city.slug)

  return (
    <div>
      <PageHero
        title={
          <>
            Wholesale bag programs in {city.city}, {city.stateAbbr}
          </>
        }
        lede={
          <>
            Factory-direct paper bag supply with case-level planning, fast replenishment, and reliable lead times for
            teams across {city.city}.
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
          <HeroPhoto
            variant="photo"
            src="/catalog/college/71cb72d0df_IMG_5764_074d3561.JPG"
            alt="Pharmacy bag printed in blue with a message panel"
          />
        }
      />

      <Section aria-label={`${city.city} at a glance`}>
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            size="lg"
            label="Population"
            value={formatNumber(city.population)}
            detail={`2020 Census population for ${city.city}.`}
          />
          <StatCard label="Delivery window" value={delivery.timeline} detail={delivery.distanceLabel} />
          <StatCard
            label="Pickup"
            value={city.pickupEligible ? 'Same-day available' : 'Not available'}
            detail={delivery.pickupLabel}
          />
          <StatCard
            label="Business density"
            value={`${city.businessDensityScore} per 1k`}
            detail={`${formatNumber(counts.totalEstablishments)} establishments in ${counts.countyName}.`}
          />
        </ul>
        <TrustList facts={['since1955', 'proofFirst', 'freight', 'recycledPaper']} columns={2} className="mt-10 max-w-3xl" />
      </Section>

      <Section tone="white" border="top">
        <SectionHeading
          title={`Industry programs for ${city.city}`}
          lede="Each industry page includes local business counts, delivery timelines from Monroe, NC, and SKU-level pricing."
        />
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {industryLinks.map(({ industry, href }) => (
            <Card key={industry.slug} as="li" href={href} className="flex min-w-0 flex-col">
              <Heading level={3} size="card" className="break-words">
                {industry.label}
              </Heading>
              <p className="mt-2 text-body">{industry.focus}</p>
              <ArrowLabel className="mt-auto pt-5">Open local page</ArrowLabel>
            </Card>
          ))}
        </ul>
        <Callout
          className="mt-12"
          action={
            <div className="flex flex-wrap gap-3">
              <Button href="/makeyourquote">Get a price</Button>
              <Button variant="secondary" href="/contact">
                Contact Team
              </Button>
            </div>
          }
        >
          Share your bag size, quantity, color count, and timeline to receive production options.
        </Callout>
      </Section>
    </div>
  )
}
