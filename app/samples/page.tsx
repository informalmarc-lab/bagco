import type { Metadata } from 'next'
import SampleRequestForm from '@/components/SampleRequestForm'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import { Button, Callout, Card, Heading, PageHero, ProductPhoto, Section, TextLink, TrustList } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Free Samples',
  description: 'Request free bag samples from Bag Supply Co.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function SamplesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Free samples"
        title="See the bags before you order"
        lede={<>Tell us where to send them and we&apos;ll mail you free samples.</>}
      />

      <Section id="sample-form" className="scroll-mt-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12">
          <SampleRequestForm />

          <aside className="grid min-w-0 gap-5 self-start">
            <Card padding="none" className="overflow-hidden">
              <ProductPhoto
                src="/catalog/custom/2-color/CBC-25-FC2C.webp"
                alt="White paper #25 bag printed with a sample 2 color logo"
                maxWidth={190}
                objectPosition="64% 50%"
                zoomOnHover={false}
                sizes="190px"
              />
              <div className="p-5 sm:p-6">
                <Heading level={2} size="step">
                  Good to know
                </Heading>
                <TrustList facts={['since1955', 'recycledPaper', 'proofFirst']} className="mt-4" />
              </div>
            </Card>
            <Callout action={<Button href="/makeyourquote">Get a price</Button>}>
              Just need a price? The quote tool shows it in about 2 minutes. Questions? Text{' '}
              <TextLink href={contactTextHref}>{contactPhone}</TextLink>.
            </Callout>
          </aside>
        </div>
      </Section>
    </div>
  )
}
