import { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'
import {
  contactAddress,
  contactEmail,
  contactEmailHref,
  contactHours,
  contactPhone,
  contactPhoneHref,
  contactTextHref,
} from '@/components/siteConfig'
import { Button, Heading, PageHero, TextLink } from '@/components/ui'
import { buildMetaWithCanonical } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = buildMetaWithCanonical({
  title: 'Contact Bag Supply Co | Call, Text, or Email',
  description:
    'Call or text (704) 862-9256, email us, or send a message. Bag Supply Co answers questions about paper bag sizes, printing, and pricing within 24 hours.',
  path: '/contact',
})

const ROW = 'grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 py-3.5'
const TERM = 'text-sm font-bold text-ink'

export default function ContactPage() {
  return (
    <div>
      <PageHero
        eyebrow="Contact"
        title="Talk to a person about your bags."
        lede="Text or call for the fastest answer, or send a message and we will follow up within 24 hours."
        actions={
          <>
            <Button size="lg" href={contactTextHref}>
              Text {contactPhone}
            </Button>
            <Button size="lg" variant="secondary" href={contactPhoneHref}>
              Call us
            </Button>
          </>
        }
      />

      <section id="contact-form" className="section-container scroll-mt-24 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12">
          <ContactForm />

          <aside className="min-w-0 self-start rounded-xl border border-line bg-white p-5 sm:p-7">
            <Heading level={2} size="step">
              Reach us directly
            </Heading>
            <dl className="mt-5 divide-y divide-line border-y border-line text-body">
              <div className={ROW}>
                <dt className={TERM}>Text</dt>
                <dd>
                  <TextLink href={contactTextHref}>{contactPhone}</TextLink>
                </dd>
              </div>
              <div className={ROW}>
                <dt className={TERM}>Call</dt>
                <dd>
                  <TextLink href={contactPhoneHref}>{contactPhone}</TextLink>
                </dd>
              </div>
              <div className={ROW}>
                <dt className={TERM}>Email</dt>
                <dd>
                  <TextLink href={contactEmailHref} className="break-all">
                    {contactEmail}
                  </TextLink>
                </dd>
              </div>
              <div className={ROW}>
                <dt className={TERM}>Address</dt>
                <dd>
                  {contactAddress.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </dd>
              </div>
              <div className={ROW}>
                <dt className={TERM}>Hours</dt>
                <dd>
                  {contactHours[0]}
                  <span className="block text-sm text-muted-text">{contactHours[1]}</span>
                </dd>
              </div>
            </dl>
            <p className="mt-5 text-body">Just need a price? The quote tool shows it in about 2 minutes.</p>
            <Button variant="secondary" href="/makeyourquote" fullWidth className="mt-4">
              Get a price
            </Button>
          </aside>
        </div>
      </section>
    </div>
  )
}
