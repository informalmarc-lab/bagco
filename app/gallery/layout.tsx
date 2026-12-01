import type { Metadata } from 'next'
import { buildMetaWithCanonical } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = buildMetaWithCanonical({
  title: 'Paper Bag Photo Gallery',
  description:
    'Photos of Bag Supply Co paper bags: custom printed, pharmacy and veterinary designs, in white paper with up to 3 ink colors.',
  path: '/gallery',
})

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
