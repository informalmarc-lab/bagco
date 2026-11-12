import { Metadata } from 'next'
import Link from 'next/link'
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
import { buildMetaWithCanonical } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = buildMetaWithCanonical({
  title: 'Contact Bag Supply Co | Call, Text, or Email',
  description:
    'Call or text (704) 862-9256, email us, or send a message. Bag Supply Co answers questions about paper bag sizes, printing, and pricing within 24 hours.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <div className="pb-16">
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="kicker">Contact</p>
          <h1 className="heading-display mt-4">Talk to a person about your bags.</h1>
          <p className="mt-5 max-w-2xl text-lg muted-text">
            Text or call for the fastest answer, or send a message and we will follow up within 24 hours.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={contactTextHref} className="btn-primary">Text {contactPhone}</a>
            <a href={contactPhoneHref} className="btn-secondary">Call us</a>
          </div>
        </div>
      </section>

      <section id="contact-form" className="section-container scroll-mt-24 py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <ContactForm />

          <aside className="self-start rounded-xl border border-[#E3E3DE] bg-white p-6 sm:p-7">
            <h2 className="text-2xl text-[#1A1A1A]">Reach us directly</h2>
            <dl className="mt-5 divide-y divide-[#E3E3DE] border-y border-[#E3E3DE] text-[#3D3D39]">
              <div className="grid grid-cols-[5.5rem_1fr] gap-3 py-3.5">
                <dt className="text-sm font-bold text-[#1A1A1A]">Text</dt>
                <dd>
                  <a href={contactTextHref} className="font-semibold text-brand-600 underline decoration-1 underline-offset-4">{contactPhone}</a>
                </dd>
              </div>
              <div className="grid grid-cols-[5.5rem_1fr] gap-3 py-3.5">
                <dt className="text-sm font-bold text-[#1A1A1A]">Call</dt>
                <dd>
                  <a href={contactPhoneHref} className="font-semibold text-brand-600 underline decoration-1 underline-offset-4">{contactPhone}</a>
                </dd>
              </div>
              <div className="grid grid-cols-[5.5rem_1fr] gap-3 py-3.5">
                <dt className="text-sm font-bold text-[#1A1A1A]">Email</dt>
                <dd>
                  <a href={contactEmailHref} className="break-all font-semibold text-brand-600 underline decoration-1 underline-offset-4">{contactEmail}</a>
                </dd>
              </div>
              <div className="grid grid-cols-[5.5rem_1fr] gap-3 py-3.5">
                <dt className="text-sm font-bold text-[#1A1A1A]">Address</dt>
                <dd>
                  {contactAddress.map((line) => (
                    <span key={line} className="block">{line}</span>
                  ))}
                </dd>
              </div>
              <div className="grid grid-cols-[5.5rem_1fr] gap-3 py-3.5">
                <dt className="text-sm font-bold text-[#1A1A1A]">Hours</dt>
                <dd>
                  {contactHours[0]}
                  <span className="block text-sm text-[#5F5F5A]">{contactHours[1]}</span>
                </dd>
              </div>
            </dl>
            <p className="mt-5 text-[#3D3D39]">Just need a price? The quote tool shows it in about 2 minutes.</p>
            <Link href="/makeyourquote" className="btn-secondary mt-4 w-full">Get a price</Link>
          </aside>
        </div>
      </section>
    </div>
  )
}
