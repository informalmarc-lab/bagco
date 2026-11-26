import type { Metadata } from 'next'
import { buildMetaWithCanonical } from '@/lib/seo/pageMetadata'
import { Button, Callout, Heading, PageHero, Section } from '@/components/ui'
import { contactPhone, contactTextHref } from '@/components/siteConfig'

export const metadata: Metadata = buildMetaWithCanonical({
  title: 'Privacy Policy',
  description:
    'Privacy policy for Bag Supply Co quote requests, contact submissions, and communication handling.',
  path: '/privacy-policy',
})

const sections = [
  {
    title: 'Information We Collect',
    copy: 'Name, company, email, phone, and request details submitted through quote and contact forms.',
  },
  {
    title: 'How We Use Information',
    copy: 'To prepare pricing, coordinate production, provide support updates, and maintain business communication.',
  },
  {
    title: 'Data Handling',
    copy: 'Submitted information is used for service operations and is not sold to third parties.',
  },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        lede="This policy explains how Bag Supply Co handles website form submissions and communication data."
      />

      <Section>
        {/* TODO(owner): the site loads analytics (see app/layout.tsx); this policy does not mention analytics or
            cookies. Copy must come from the owner; logged in .redesign-notes/legal.md. */}
        <div className="divide-y divide-line rounded-xl border border-line bg-white">
          {sections.map((item) => (
            <article
              key={item.title}
              className="grid grid-cols-1 gap-3 p-5 sm:p-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-10"
            >
              <Heading level={2} size="step" className="min-w-0">
                {item.title}
              </Heading>
              <p className="min-w-0 max-w-2xl text-body leading-relaxed md:text-lg">{item.copy}</p>
            </article>
          ))}
        </div>

        <Callout
          className="mt-12"
          action={
            <Button variant="secondary" href={contactTextHref}>
              Text {contactPhone}
            </Button>
          }
        >
          Something else on your mind? Text us and a person on our team will answer.
        </Callout>
      </Section>
    </>
  )
}
