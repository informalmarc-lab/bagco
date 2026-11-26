import type { Metadata } from 'next'
import Image from 'next/image'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import { Button, Callout, Heading, PageHero, ProductCard, Section, SectionHeading, TrustList } from '@/components/ui'
import { buildMetaWithCanonical } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = buildMetaWithCanonical({
  title: 'Paper Bag Manufacturing in Monroe, NC',
  description:
    'Factory-direct paper bag manufacturing in North Carolina with predictable production and recurring supply support.',
  path: '/manufacturing',
})

const strengths = [
  { title: 'Factory-direct', copy: 'You buy from the people who make your bags, at factory pricing.' },
  { title: 'Stock and custom', copy: 'Ready-made designs that ship fast, or your own logo in 1 to 3 colors.' },
  { title: 'A proof before printing', copy: 'You approve a digital proof before a custom order goes on press.' },
  { title: 'Steady reorders', copy: 'We plan production around accounts that reorder, so your bags are there when you need them.' },
]

// The same three finished bags as before, now with descriptive alt text and a link to each catalog.
const photos = [
  {
    src: '/catalog/pharmacy/gs/GS-22-FRONT.webp',
    alt: 'Stock GS design pharmacy bag in the #22 size, front view',
    title: 'Stock pharmacy',
    meta: 'GS design, #22',
    href: '/catalog/pharmacy',
    cta: 'See pharmacy bags',
  },
  {
    src: '/catalog/custom/2-color/CBC-22-FC2C.webp',
    alt: 'White paper #22 bag printed with a sample 2 color logo',
    title: 'Custom 2 color',
    meta: '#22 shown',
    href: '/catalog/custom',
    cta: 'See custom bags',
  },
  {
    src: '/catalog/veterinary/vb1/VB1-22-FRONT.webp',
    alt: 'Stock VB1 design veterinary bag in the #22 size, front view',
    title: 'Stock veterinary',
    meta: 'VB1 design, #22',
    href: '/catalog/veterinary',
    cta: 'See vet bags',
  },
]

// A real press photo (also used in the homepage photo strip).
const heroPhoto = {
  src: '/catalog/college/5d0fb47c15_IMG_7802_0bb307e3.JPG',
  alt: 'White pharmacy bag printed in blue',
}

export default function ManufacturingPage() {
  return (
    <div>
      <PageHero
        eyebrow="How we make bags"
        title="Made in Monroe, North Carolina."
        lede="A family making paper bags since 1955. We make and print them in North Carolina and sell factory-direct."
        actions={
          <>
            <Button size="lg" href="/makeyourquote" arrow>
              Get a price
            </Button>
            <Button size="lg" variant="secondary" href="/catalog">
              Browse the catalog
            </Button>
          </>
        }
        aside={
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-lg">
            <Image
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              fill
              priority
              sizes="(min-width: 1024px) 384px, (min-width: 640px) 384px, 90vw"
              className="object-cover"
            />
          </div>
        }
      />

      <Section>
        <SectionHeading title="Why buy from the maker" />
        <ul className="mt-10 grid grid-cols-1 gap-x-10 gap-y-2 sm:grid-cols-2">
          {strengths.map((item) => (
            <li key={item.title} className="min-w-0 border-t-2 border-ink py-5">
              <Heading level={3} size="step">
                {item.title}
              </Heading>
              <p className="mt-2 max-w-md text-body">{item.copy}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white" border="y">
        <SectionHeading
          title="Finished bags"
          action={{ href: '/catalog', label: 'Browse the catalog' }}
        />
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {photos.map((photo) => (
            <ProductCard
              key={photo.src}
              href={photo.href}
              image={{ src: photo.src, alt: photo.alt, maxWidth: 190, objectPosition: '64% 50%' }}
              title={photo.title}
              meta={photo.meta}
              cta={photo.cta}
            />
          ))}
        </ul>
      </Section>

      <Section>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading title="Good to know" />
          <TrustList columns={2} className="min-w-0 lg:pt-3" />
        </div>
        <Callout
          className="mt-12"
          action={
            <div className="flex flex-wrap gap-3">
              <Button href="/makeyourquote">Get a price</Button>
              <Button variant="secondary" href={contactTextHref}>
                Text {contactPhone}
              </Button>
            </div>
          }
        >
          Prices online, no sales call needed. Most quotes take 2 minutes.
        </Callout>
      </Section>
    </div>
  )
}
