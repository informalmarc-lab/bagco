import { contactEmail, contactPhone } from '@/components/siteConfig'
import { getSiteUrl, toAbsoluteUrl } from '@/lib/seo/site'

export type FaqItem = {
  question: string
  answer: string
}

export function buildFaqJsonLd(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61586254914821'
// Google Business Profile (Bag Supply Co USA). CID form of maps.app.goo.gl/ExM26tgShVNGUkso7; same listing as the g.page review link.
export const GOOGLE_BUSINESS_URL = 'https://www.google.com/maps?cid=13460507866287731425'

// Organization identity for Google. Brand name is always "Bag Supply Co". No street address: the business is
// listed as Monroe, NC 28110 only (service-area business), with phone and email.
export function buildOrganizationJsonLd() {
  const siteUrl = getSiteUrl()

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: 'Bag Supply Co',
    alternateName: ['BagSupplyCo', 'Bag Supply Co.', 'Bag Supply Co USA'],
    url: siteUrl,
    logo: toAbsoluteUrl('/logo.png'),
    image: toAbsoluteUrl('/logo.png'),
    description:
      'Custom printed and stock white paper bags for pharmacies, veterinary clinics, cannabis dispensaries, smoke shops, retailers and distributors. Made in the USA by a family bag-making business in North Carolina and New Jersey.',
    email: contactEmail,
    telephone: '+1-704-862-9256',
    sameAs: [FACEBOOK_URL, GOOGLE_BUSINESS_URL],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-704-862-9256',
      email: contactEmail,
      contactType: 'sales',
      areaServed: 'US',
      availableLanguage: 'en',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Monroe',
      addressRegion: 'NC',
      postalCode: '28110',
      addressCountry: 'US',
    },
    areaServed: { '@type': 'Country', name: 'United States' },
  }
}

export function buildDistributorServiceJsonLd() {
  const siteUrl = getSiteUrl()

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Wholesale bag supply and drop-ship fulfillment',
    name: 'Wholesale Bag Supply for Distributors',
    description:
      'Factory-direct wholesale bag supply, blind shipping, and drop-ship fulfillment for distributor accounts serving pharmacy, veterinary, dispensary, and retail buyers.',
    provider: {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'Bag Supply Co',
      url: siteUrl,
      telephone: contactPhone,
    },
    areaServed: 'US',
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
    },
  }
}
