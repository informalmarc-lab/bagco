import type { Metadata } from 'next'
import SeoLandingPage from '@/components/SeoLandingPage'
import { buildMetaWithCanonical } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = buildMetaWithCanonical({
  title: 'Made in USA Paper Bags',
  description:
    'Made in USA paper bags manufactured in Union County, North Carolina. Factory-direct production for pharmacies, dispensaries, and veterinary businesses.',
  path: '/made-in-usa-paper-bags',
})

export default function MadeInUsaPaperBagsPage() {
  return (
    <SeoLandingPage
      h1="Made in USA Paper Bags"
      intro="Bag Supply Co manufactures paper bags in Union County, North Carolina, giving customers direct access to U.S.-based production and support."
      bullets={[
        'Manufactured in Union County, NC',
        'Factory-direct communication and pricing',
        'Low minimum order requirements',
        'Nationwide shipping and local pickup options',
      ]}
      image={{ src: '/catalog/college/920f061697_IMG_6825_f7f9a970.JPG', alt: 'University student pharmacy bag printed in navy and orange' }}
      trustFacts={['since1955', 'proofFirst', 'freight', 'recycledPaper']}
      links={[
        { href: '/manufacturing', label: 'Manufacturing' },
        { href: '/pharmacy-bags', label: 'Pharmacy Bags' },
        { href: '/dispensary-bags', label: 'Dispensary Bags' },
      ]}
    />
  )
}
