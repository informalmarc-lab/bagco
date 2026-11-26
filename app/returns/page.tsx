import type { Metadata } from 'next'
import { Button, Card, Eyebrow, Heading, PageHero, Section, SectionHeading, TextLink } from '@/components/ui'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: {
      absolute: 'Return Policy | BagSupplyCo \u2014 Wholesale Bags',
    },
    description:
      'Read BagSupplyCo\u2019s return policy for defective or damaged products, including claim timing, qualification rules, and resolution details.',
    alternates: {
      canonical: '/returns',
    },
  }
}

const sections = [
  {
    title: 'Our Return Policy',
    copy:
      'BagSupplyCo accepts returns only on products that arrive defective or damaged. We do not accept returns for change of mind, over-ordering, or incorrect orders placed by the customer.',
  },
  {
    title: 'How to Request a Return',
    copy:
      'Contact us within 7 days of receiving your order if you believe your product is defective. Email us at support@bagsupplyco.com with your order number and photos of the defective product. We will review your claim and respond within 2 business days.',
  },
  {
    title: 'What Qualifies as Defective',
    copy:
      'Bags with manufacturing defects, incorrect printing on custom orders (where the error is ours), or products damaged in transit.',
  },
  {
    title: 'What Does Not Qualify',
    copy:
      'Incorrect quantities ordered by the customer, change of mind, or products that have been used or altered.',
  },
  {
    title: 'Resolution',
    copy:
      'Approved returns will be replaced or refunded at our discretion. We do not charge return shipping on approved defective claims.',
  },
] as const

const [policy, howTo, qualifies, notQualify, resolution] = sections

export default function ReturnsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Return Policy"
        lede="This page explains when BagSupplyCo accepts returns, how to report a defective order, and what happens after a claim is approved."
        actions={
          <>
            <Button size="lg" href="/contact">
              Contact Team
            </Button>
            <Button size="lg" variant="secondary" href="mailto:support@bagsupplyco.com" className="max-w-full break-all">
              Email support@bagsupplyco.com
            </Button>
          </>
        }
        note={<span className="font-semibold">Defective product claims only</span>}
      />

      {/* Our Return Policy → what qualifies / what does not */}
      <Section>
        <SectionHeading title={policy.title} lede={policy.copy} />
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {[qualifies, notQualify].map((item) => (
            <Card key={item.title} as="article" className="min-w-0">
              <Heading level={3} size="step">
                {item.title}
              </Heading>
              <p className="mt-3 max-w-2xl text-body leading-relaxed md:text-lg">{item.copy}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* How to request a return → resolution → help */}
      <Section tone="white" border="top">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
          {[howTo, resolution].map((item) => (
            <article key={item.title} className="min-w-0">
              <Heading level={2} size="band">
                {item.title}
              </Heading>
              <p className="mt-4 max-w-2xl break-words text-body leading-relaxed md:text-lg">{item.copy}</p>
            </article>
          ))}
        </div>

        <Card as="article" className="mt-12 min-w-0 sm:p-8">
          <Eyebrow tone="brand">Need Help?</Eyebrow>
          <Heading level={2} size="card" className="mt-3">
            Return questions or a defective shipment?
          </Heading>
          <p className="mt-4 max-w-2xl break-words text-body leading-relaxed md:text-lg">
            Send your order number, delivery details, and product photos to{' '}
            <TextLink href="mailto:support@bagsupplyco.com" className="break-all">
              support@bagsupplyco.com
            </TextLink>
            . We will review the claim and reply within 2 business days.
          </p>
        </Card>
      </Section>
    </>
  )
}
