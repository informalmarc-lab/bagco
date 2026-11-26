import { contactPhone, contactTextHref } from '@/components/siteConfig'
import { Button, Callout, PageHero, Section, SectionHeading } from '@/components/ui'

const details = [
  'Bag type and preferred size',
  'Expected quantity and timeline',
  'Shipping city and state',
  'Any print or branding requirements',
]

export default function RequestSamplePage() {
  return (
    <div>
      <PageHero
        eyebrow="Samples"
        title="Request Samples"
        lede="Use the contact form or quote builder so our team can confirm the right size, print path, and shipping details."
        actions={
          <>
            <Button size="lg" href="/contact">
              Contact form
            </Button>
            <Button size="lg" variant="secondary" href={contactTextHref}>
              Text {contactPhone}
            </Button>
          </>
        }
      />

      <Section>
        <SectionHeading title="Include these details" />
        <ul className="mt-10 grid max-w-4xl grid-cols-1 gap-x-10 sm:grid-cols-2">
          {details.map((item) => (
            <li key={item} className="flex min-w-0 items-start gap-3 border-t border-line py-4 text-lg text-body">
              <span aria-hidden="true" className="font-bold text-brand">
                ✓
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button variant="secondary" href="/contact">
            Go to contact form
          </Button>
        </div>
        <Callout className="mt-12" action={<Button href="/makeyourquote">Get a price</Button>}>
          Just need a price? The quote tool shows it in about 2 minutes.
        </Callout>
      </Section>
    </div>
  )
}
