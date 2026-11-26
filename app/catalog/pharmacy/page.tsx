import PharmacyCatalogClient from '@/components/catalog/PharmacyCatalogClient'
import RelatedIndustryLinks from '@/components/seo/RelatedIndustryLinks'
import { getPharmacyCatalogImages, type PharmacyCatalogImages } from '@/lib/catalogImages'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import { Breadcrumbs, Button, Callout, PageHero } from '@/components/ui'

export default function PharmacyCatalogPage() {
  const sourceImages = getPharmacyCatalogImages()
  const images: PharmacyCatalogImages = {
    ty: sourceImages.ty.map((image) => ({ ...image, type: 'ty' })),
    gs: sourceImages.gs.map((image) => ({ ...image, type: 'gs' })),
    'plastic-gs': sourceImages['plastic-gs'].map((image) => ({ ...image, type: 'plastic-gs' })),
  }

  return (
    <div>
      <PageHero
        breadcrumbs={<Breadcrumbs items={[{ label: 'Catalog', href: '/catalog' }, { label: 'Pharmacy Catalog' }]} />}
        title="Wholesale Pharmacy Bags for Independent Pharmacies"
        lede="TY, GS, and plastic GS options with clear size and case details."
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

      <PharmacyCatalogClient images={images} />

      <RelatedIndustryLinks
        title="Related pharmacy and clinic packaging pages."
        intro="Use these industry pages when you want category-specific buying guidance before choosing SKUs."
        links={[
          {
            href: '/industries/pharmacies',
            label: 'Wholesale Paper Bags for Independent Pharmacies',
            description: 'See stock and custom pharmacy bag recommendations built around prescription pickup workflows.',
          },
          {
            href: '/industries/veterinary',
            label: 'Veterinary Clinic Bag Programs',
            description: 'Compare another healthcare bag program with similar medication handoff and clinic checkout needs.',
          },
        ]}
      >
        <Callout
          className="mt-12"
          action={
            <div className="flex flex-wrap gap-3">
              <Button href="/makeyourquote">Get a price</Button>
              <Button variant="secondary" href="/catalog/veterinary">
                Open Veterinary Catalog
              </Button>
            </div>
          }
        >
          <span className="font-semibold text-ink">Need wholesale veterinary bags instead?</span>
        </Callout>
      </RelatedIndustryLinks>
    </div>
  )
}
