import type { Metadata } from 'next'
import { getSiteUrl, toAbsoluteUrl } from '@/lib/seo/site'
import { cleanText } from '@/lib/utils/cleanText.ts'

type PageMetadataInput = {
  title: string
  description: string
  path: string
  imagePath?: string
  /** Keep the page live for visitors but out of Google's index (links are still followed). */
  noindex?: boolean
}

const DEFAULT_OG_IMAGE = '/catalog/pharmacy/gs/GS-22-FRONT.webp'

const BRAND = 'Bag Supply Co'
const BRAND_RX = /bag\s*supply\s*co/i

// One brand name everywhere: "<topic> | Bag Supply Co" (no suffix if the topic already names the brand).
export function buildPageTitle(topic: string): string {
  const clean = cleanText(topic)
  return BRAND_RX.test(clean) ? clean : `${clean} | ${BRAND}`
}

// Google shows about 155 characters of a description. Cut longer ones at a sentence end, or else at a word
// boundary with an ellipsis, so the snippet never stops mid-word.
export function fitDescription(text: string, max = 155): string {
  const clean = cleanText(text)
  if (clean.length <= max) return clean
  const head = clean.slice(0, max)
  const sentenceEnd = Math.max(head.lastIndexOf('. '), head.endsWith('.') ? head.length - 1 : -1)
  if (sentenceEnd >= 90) return head.slice(0, sentenceEnd + 1)
  const cut = head.slice(0, max - 1).replace(/[\s,;:–—-]+\S*$/, '')
  return `${cut}…`
}

export function buildPageMetadata({
  title,
  description,
  path,
  imagePath = DEFAULT_OG_IMAGE,
}: PageMetadataInput): Metadata {
  const absoluteTitle = buildPageTitle(title)
  const normalizedDescription = fitDescription(description)
  const canonicalUrl = toAbsoluteUrl(path)
  const imageUrl = toAbsoluteUrl(imagePath)

  return {
    title: {
      absolute: absoluteTitle,
    },
    description: normalizedDescription,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      title: absoluteTitle,
      description: normalizedDescription,
      siteName: BRAND,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${title} from ${BRAND}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: absoluteTitle,
      description: normalizedDescription,
      images: [imageUrl],
    },
    metadataBase: new URL(getSiteUrl()),
  }
}

// Adds canonical/OG/Twitter tags to a page's metadata without altering its
// existing literal title text (unlike buildPageMetadata, which appends the
// site-wide " | Bag Supply Co" suffix via buildPageTitle).
export function buildMetaWithCanonical({
  title,
  description,
  path,
  imagePath = DEFAULT_OG_IMAGE,
  noindex = false,
}: PageMetadataInput): Metadata {
  // A bare title like "About" tells searchers nothing; add the brand unless the title already names it
  // or the result would run past about 60 characters.
  const fullTitle = /bag\s*supply\s*co/i.test(title) || title.length > 44 ? title : `${title} | Bag Supply Co`
  const normalizedDescription = fitDescription(description)
  const canonicalUrl = toAbsoluteUrl(path)
  const imageUrl = toAbsoluteUrl(imagePath)

  return {
    title: fullTitle,
    description: normalizedDescription,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      title: fullTitle,
      description: normalizedDescription,
      siteName: BRAND,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${title} from ${BRAND}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: normalizedDescription,
      images: [imageUrl],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    metadataBase: new URL(getSiteUrl()),
  }
}
