import PharmacyPhotoGrid from '@/components/pages/industry/PharmacyPhotoGrid'
import HeroPhoto from '@/components/pages/seo-landing/HeroPhoto'
import SkuCard from '@/components/pages/seo-landing/SkuCard'
import StatCard from '@/components/pages/seo-landing/StatCard'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import {
  Button,
  CARD_BASE,
  CARD_LINK,
  Callout,
  PageHero,
  Section,
  SectionHeading,
  SmartLink,
  TrustList,
  cx,
  type TrustFactKey,
} from '@/components/ui'
import { getCatalogOverviewPath, getIndustryCatalogHref, money } from '@/lib/catalogProducts'
import {
  getIndustryProducts,
  getIndustryRecommendedSizes,
  getIndustryStartingPrice,
  type IndustryMeta,
} from '@/lib/seo/industries'
import { getIndustryCityLinks } from '@/lib/seo/cities'
import { getCatalogProductAlt } from '@/lib/seo/imageAlt'

function formatNumber(value: number) {
  return new Intl.NumberFormat('en-US').format(value)
}

/** Verified trust facts only (components/ui/trustFacts.ts). The pharmacy/vet customer count only fits those two pages. */
function getTrustFacts(industry: IndustryMeta): TrustFactKey[] {
  const base: TrustFactKey[] = ['since1955', 'proofFirst', 'freight', 'recycledPaper']
  return industry.key === 'pharmacy' || industry.key === 'veterinary' ? ['since1955', 'customersServed', ...base.slice(1)] : base
}

export default function IndustryHubPage({ industry }: { industry: IndustryMeta }) {
  const products = getIndustryProducts(industry).slice(0, 3)
  const sizes = getIndustryRecommendedSizes(industry)
  const startingPrice = getIndustryStartingPrice(industry)
  const topCities = getIndustryCityLinks(industry.key, 20)
  const heroProduct = products[0]

  return (
    <div>
      <PageHero
        title={`${industry.label} programs`}
        lede={industry.focus}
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

      <Section aria-label={`${industry.label} at a glance`}>
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <StatCard
            label="Starting price"
            value={`${money(startingPrice)} per case`}
            detail="Based on current catalog pricing."
          />
          <StatCard label="Common sizes" value={sizes.join(', ')} detail="Most ordered sizes for this industry." />
          <StatCard
            label="Lead times"
            value="Same-day or 2–3 weeks"
            detail="Stock if ordered before 2pm ET, custom after proof approval."
          />
        </ul>
        <TrustList facts={getTrustFacts(industry)} columns={2} className="mt-10 max-w-3xl" />
      </Section>

      <Section tone="white" border="y">
        <SectionHeading
          title="SKU highlights"
          action={{ href: getIndustryCatalogHref(industry.catalogIndustry), label: `See all ${industry.label.toLowerCase()}` }}
        />
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const prices = product.sizePricing?.map((row) => row.price) || [product.startingPrice]
            const min = Math.min(...prices)
            const max = Math.max(...prices)
            const label = min === max ? money(min) : `${money(min)} - ${money(max)}`
            return (
              <SkuCard
                key={product.sku}
                href={getCatalogOverviewPath(product)}
                image={{ src: product.image, alt: getCatalogProductAlt(product) }}
                sku={product.sku}
                name={product.name}
                price={`${label} per case`}
                cta="See sizes and prices"
              />
            )
          })}
        </ul>
      </Section>

      {/* Owner-approved pharmacy photos: pharmacy hub only. */}
      {industry.key === 'pharmacy' && <PharmacyPhotoGrid />}

      <Section>
        <SectionHeading
          title={`Top markets for ${industry.label.toLowerCase()}`}
          lede={`These are the highest-count markets based on county-level CBP establishments for NAICS ${industry.naics}.`}
        />
        <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {topCities.map((city) => (
            <li key={city.slug} className="flex min-w-0">
              <SmartLink
                href={`/${industry.slug}/${city.slug}`}
                className={cx(
                  CARD_BASE,
                  CARD_LINK,
                  'flex min-h-[44px] w-full min-w-0 items-center justify-between gap-3 px-4 py-3',
                )}
              >
                <span className="min-w-0 break-words font-semibold text-ink">{city.label}</span>
                <span className="shrink-0 text-sm text-muted-text">({formatNumber(city.count)})</span>
              </SmartLink>
            </li>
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
