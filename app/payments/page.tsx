import type { Metadata } from 'next'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import { Button, Callout, Card, Heading, PageHero, Section, SectionHeading, Steps, TextLink } from '@/components/ui'
import { buildMetaWithCanonical } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = buildMetaWithCanonical({
  title: 'Payments',
  description:
    'Payment instructions, terms, and support for Bag Supply Co invoices.',
  path: '/payments',
})

const methods = [
  {
    title: 'Credit Card',
    copy: `Text ${contactPhone} and our team will provide payment setup for your invoice.`,
  },
  {
    title: 'Check',
    copy: 'Send checks to the remittance address on your invoice and include invoice number.',
  },
]

const steps = [
  'Confirm invoice number and total due.',
  'Submit payment by card or check using invoice instructions.',
  'Send remittance confirmation for fastest posting.',
]

// Short step titles over the original step sentences (presentation only).
const stepTitles = ['Confirm', 'Pay', 'Send confirmation']

export default function PaymentsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Payments"
        title="Invoice Payment Guide"
        lede="Use this page for accepted methods, payment flow, and billing support."
        actions={
          <>
            <Button size="lg" href={contactTextHref}>
              Text {contactPhone}
            </Button>
            <Button size="lg" variant="secondary" href="/contact">
              Contact billing
            </Button>
          </>
        }
      />

      <Section>
        <SectionHeading title="Accepted methods" />
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {methods.map((method) => (
            <Card as="article" key={method.title} className="min-w-0 sm:p-8">
              <Heading level={3} size="card">
                {method.title.charAt(0) + method.title.slice(1).toLowerCase()}
              </Heading>
              <p className="mt-3 text-lg text-body">{method.copy}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="white" border="y">
        <SectionHeading title="3-step payment flow" />
        <Steps
          className="mt-10"
          steps={steps.map((step, index) => ({ title: stepTitles[index], detail: step }))}
        />
        <Callout
          className="mt-12"
          action={
            <Button variant="secondary" href="/contact">
              Contact billing
            </Button>
          }
        >
          Questions about an invoice? Text <TextLink href={contactTextHref}>{contactPhone}</TextLink>. Freight and fuel
          surcharge rules are on the <TextLink href="/shipping">shipping policy</TextLink> page.
        </Callout>
      </Section>

      <Section>
        <Callout action={<Button href="/makeyourquote">Get a price</Button>}>
          Ready to reorder? The quote tool shows your price in about 2 minutes.
        </Callout>
      </Section>
    </div>
  )
}
