import { ArrowLabel, Button, Card, Heading, PageHero, Section, SectionHeading, TextLink } from '@/components/ui'
import { contactPhone, contactTextHref } from '@/components/siteConfig'

// Next.js renders this for unknown routes (and notFound()); it adds noindex on its own. No metadata here.

const LINKS = [
  { href: '/makeyourquote', title: 'Get a price', detail: 'Pick a size and quantity and see your price in about 2 minutes.' },
  { href: '/catalog', title: 'Catalog', detail: 'Every bag we make, stock and custom printed.' },
  { href: '/industries/pharmacies', title: 'Pharmacies', detail: 'Prescription bags, stock or printed with your logo.' },
  { href: '/industries/veterinary', title: 'Vet clinics', detail: 'Medication and carryout bags for clinics.' },
  { href: '/dispensaries', title: 'Dispensaries', detail: 'Opaque white paper exit bags.' },
  { href: '/industries', title: 'All industries', detail: 'See who we make bags for.' },
]

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="404"
        title="We can’t find that page."
        lede="The link may be old or mistyped. These pages are a good place to start."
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

      <Section>
        <SectionHeading title="Popular pages" />
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LINKS.map((link) => (
            <Card key={link.href} as="li" href={link.href} className="flex min-w-0 flex-col">
              <Heading level={3} size="step">
                {link.title}
              </Heading>
              <p className="mt-2 text-body">{link.detail}</p>
              <ArrowLabel className="mt-auto pt-5">Go to page</ArrowLabel>
            </Card>
          ))}
        </ul>
        <p className="mt-6 text-muted-text">
          Or go back to the <TextLink href="/">homepage</TextLink>, or{' '}
          <TextLink href="/contact">contact us</TextLink>.
        </p>
      </Section>
    </>
  )
}
