import { Metadata } from 'next'
import ArtworkUploadForm from '@/components/ArtworkUploadForm'
import { contactEmail, contactEmailHref, contactPhone, contactTextHref } from '@/components/siteConfig'
import { Heading, PageHero, TextLink } from '@/components/ui'
import { buildMetaWithCanonical } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = {
  ...buildMetaWithCanonical({
    title: 'Upload Your Artwork | Bag Supply Co',
    description: 'Send your logo and artwork files for your custom printed paper bag order. AI, EPS, PDF, SVG, PNG, and JPG accepted.',
    path: '/upload',
  }),
  // Utility page for existing customers; keep it out of search results.
  robots: { index: false, follow: true },
}

export default function UploadPage() {
  return (
    <div>
      <PageHero
        eyebrow="Artwork"
        title="Send us your artwork."
        lede="Upload your logo or print files and we'll check them before your order goes to press."
      />

      <section className="section-container py-16 md:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12">
          <ArtworkUploadForm />

          <aside className="min-w-0 self-start rounded-xl border border-line bg-white p-5 sm:p-7">
            <Heading level={2} size="step">
              Artwork tips
            </Heading>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-body">
              <li>Vector files (AI, EPS, PDF, SVG) give the sharpest print.</li>
              <li>We print solid ink colors, up to 3 on the front. Tell us your brand colors or Pantone numbers in the notes.</li>
              <li>There&apos;s no white ink; white areas show the white bag paper.</li>
              <li>Not sure your file will work? Send what you have and we&apos;ll tell you.</li>
            </ul>
            <p className="mt-6 text-sm text-body">
              Files over 50 MB? Email them to{' '}
              <TextLink href={contactEmailHref} className="break-all">
                {contactEmail}
              </TextLink>{' '}
              or text <TextLink href={contactTextHref}>{contactPhone}</TextLink>.
            </p>
          </aside>
        </div>
      </section>
    </div>
  )
}
