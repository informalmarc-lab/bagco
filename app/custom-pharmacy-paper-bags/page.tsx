import type { Metadata } from 'next'
import SeoLandingPage from '@/components/SeoLandingPage'
import { buildMetaWithCanonical } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = buildMetaWithCanonical({
  title: 'Custom Pharmacy Paper Bags',
  description:
    'Custom pharmacy paper bags with 1, 2, and 3 color printing. Factory direct manufacturing and low minimums for independent pharmacies.',
  path: '/custom-pharmacy-paper-bags',
})

export default function CustomPharmacyPaperBagsPage() {
  return (
    <SeoLandingPage
      h1="Custom Pharmacy Paper Bags"
      intro="We manufacture custom pharmacy paper bags that support daily prescription volume while keeping your branding visible at checkout."
      bullets={[
        'Custom logo printing in 1, 2, and 3 colors',
        'Multiple pharmacy-focused size options',
        'Low minimum order programs for independents',
        '2–3 weeks after proof approval for most custom runs',
      ]}
      image={{ src: '/catalog/college/0c261d4577_IMG_3100_9a36126e.JPG', alt: 'Pharmacy bag printed in two colors with a mascot logo' }}
      trustFacts={['since1955', 'customersServed', 'proofFirst', 'recycledPaper']}
      links={[
        { href: '/pharmacy-bags', label: 'Pharmacy Bags' },
        { href: '/custom-printing', label: 'Custom Printing' },
        { href: '/contact', label: 'Contact' },
      ]}
    />
  )
}

