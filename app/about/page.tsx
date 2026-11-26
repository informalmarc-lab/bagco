import type { Metadata } from 'next'
import { contactAddress, contactEmail, contactEmailHref, contactHours, contactPhone, contactPhoneHref, contactTextHref } from '@/components/siteConfig'
import { ArrowLabel, Button, Card, Heading, PageHero, Section, SectionHeading, SmartLink, Steps, TextLink, TrustList } from '@/components/ui'
import { buildMetaWithCanonical } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = buildMetaWithCanonical({
  title: 'About Bag Supply Co | Paper Bags Made in Monroe, NC',
  description:
    'Bag Supply Co is a family business making and printing paper bags in Monroe, NC since 1955, for pharmacies, dispensaries, vet clinics, and shops.',
  path: '/about',
})

const facts = [
  { value: 'Since 1955', label: 'Family-made paper bags' },
  { value: 'Monroe, NC', label: 'Made and printed in the USA' },
  { value: '1 to 3 colors', label: 'Custom printed with your logo' },
  { value: '45%', label: 'Post-consumer recycled paper' },
]

const whatWeMake = [
  {
    title: 'Custom printed bags',
    copy: 'White paper bags with your logo in 1, 2, or 3 ink colors. 4-case minimum, and you approve a digital proof before anything prints.',
    href: '/catalog/custom',
    cta: 'See custom bags',
  },
  {
    title: 'Stock bags',
    copy: 'Ready-made pharmacy, veterinary, and retail designs. In-stock bags ship fast, with no printing to wait on.',
    href: '/catalog',
    cta: 'Browse the catalog',
  },
]

const whoWeServe = [
  { label: 'Dispensaries', href: '/dispensaries', copy: 'Opaque exit bags with your logo and license number.' },
  { label: 'Pharmacies', href: '/industries/pharmacies', copy: 'Prescription bags, stock or printed with your name.' },
  { label: 'Vet clinics', href: '/industries/veterinary', copy: 'Medication and carryout bags for clinics.' },
  { label: 'Smoke shops', href: '/industries/smoke-shops', copy: 'Plain and printed carryout bags.' },
  { label: 'Retail stores', href: '/industries/retail', copy: 'Checkout bags for shops and storefronts.' },
  { label: 'Distributors', href: '/distributors', copy: 'Wholesale pricing with blind and drop shipping.' },
]

const howWeWork = [
  {
    title: 'Prices up front',
    copy: 'The quote tool shows your price in about 2 minutes. No sales call needed.',
  },
  {
    title: 'A proof before printing',
    copy: 'We turn your logo into print-ready art and send a digital proof. Nothing prints until you approve it.',
  },
  {
    title: 'Easy reorders',
    copy: 'Once your bag is set up, reordering uses the same art and print setup. Net terms are available for qualified accounts.',
  },
]

export default function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="About Bag Supply Co"
        title="A family making paper bags in Monroe, NC since 1955."
        lede={
          <>
            We make and print white paper bags for pharmacies, dispensaries, vet clinics, and shops. You buy
            factory-direct, from the people who make your bags.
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
        facts={facts}
      />

      <Section>
        <SectionHeading title="What we make" />
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {whatWeMake.map((item) => (
            <Card key={item.title} href={item.href} className="flex min-w-0 flex-col sm:p-8">
              <Heading level={3} size="card">
                {item.title}
              </Heading>
              <p className="mt-3 text-lg text-body">{item.copy}</p>
              <ArrowLabel className="mt-auto pt-6">{item.cta}</ArrowLabel>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="white" border="y">
        <SectionHeading title="Who we make bags for" />
        <ul className="mt-10 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {whoWeServe.map((item) => (
            <li key={item.href} className="min-w-0 border-t border-line">
              <TextLinkRow href={item.href} label={item.label} copy={item.copy} />
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading title="How we work" />
        <Steps
          className="mt-10"
          steps={howWeWork.map((item) => ({ title: item.title, detail: item.copy }))}
        />

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Card className="min-w-0 sm:p-7">
            <Heading level={3} size="step">
              Find us
            </Heading>
            <address className="mt-4 not-italic text-body">
              {contactAddress.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="mt-4 text-body">{contactHours.join('. ')}.</p>
            <ul className="mt-5 space-y-2 border-t border-line pt-5">
              <li>
                <TextLink href={contactPhoneHref}>Call {contactPhone}</TextLink>
              </li>
              <li>
                <TextLink href={contactEmailHref} className="break-all">
                  {contactEmail}
                </TextLink>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={contactTextHref}>Text {contactPhone}</Button>
              <Button variant="secondary" href="/manufacturing">
                How we make bags
              </Button>
            </div>
          </Card>

          <Card className="min-w-0 sm:p-7">
            <Heading level={3} size="step">
              Good to know
            </Heading>
            <TrustList className="mt-5" />
          </Card>
        </div>
      </Section>
    </div>
  )
}

/** A ruled-list row: the whole row links, label turns green and the arrow nudges on hover. */
function TextLinkRow({ href, label, copy }: { href: string; label: string; copy: string }) {
  return (
    <SmartLink
      href={href}
      className="group flex min-h-[44px] items-start justify-between gap-4 py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <span className="min-w-0">
        <span
          className="block font-display text-2xl font-extrabold text-ink group-hover:text-brand"
          style={{ fontStretch: '78%' }}
        >
          {label}
        </span>
        <span className="mt-1 block text-body">{copy}</span>
      </span>
      <span
        aria-hidden="true"
        className="mt-1 font-bold text-brand transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
      >
        →
      </span>
    </SmartLink>
  )
}
