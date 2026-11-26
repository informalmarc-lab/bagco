import VeterinaryCatalogClient from '@/components/catalog/VeterinaryCatalogClient'
import RelatedIndustryLinks from '@/components/seo/RelatedIndustryLinks'
import { getVeterinaryCatalogImages } from '@/lib/catalogImages'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import { Breadcrumbs, Button, Callout, PageHero } from '@/components/ui'

export default function VeterinaryCatalogPage() {
  const images = getVeterinaryCatalogImages()

  return (
    <div>
      <PageHero
        breadcrumbs={<Breadcrumbs items={[{ label: 'Catalog', href: '/catalog' }, { label: 'Veterinary Catalog' }]} />}
        title="Wholesale Veterinary Bags for Vet Clinics"
        lede="VB1, VB2, and VB6 designs with stock options and additional custom examples."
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
      />

      <VeterinaryCatalogClient images={images} />

      <RelatedIndustryLinks
        tone="cream"
        title="Related healthcare bag verticals."
        intro="These industry pages help clinic buyers compare broader workflow guidance before selecting veterinary SKUs."
        links={[
          {
            href: '/industries/veterinary',
            label: 'Wholesale Paper Bags for Vet Clinics',
            description: 'See veterinary-specific buying guidance for medication handoff, discharge kits, and repeat ordering.',
          },
          {
            href: '/industries/pharmacies',
            label: 'Independent Pharmacy Bag Programs',
            description: 'Compare another healthcare-adjacent paper bag program with similar counter and prescription workflows.',
          },
        ]}
      >
        <Callout
          className="mt-12"
          action={
            <div className="flex flex-wrap gap-3">
              <Button href="/makeyourquote">Get a price</Button>
              <Button variant="secondary" href="/catalog/custom">
                Open Custom Catalog
              </Button>
            </div>
          }
        >
          <span className="font-semibold text-ink">Need custom printed veterinary bags instead?</span>
        </Callout>
      </RelatedIndustryLinks>
    </div>
  )
}
