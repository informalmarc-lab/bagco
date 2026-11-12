import { notFound, permanentRedirect } from 'next/navigation'
import {
  getCatalogOverviewPath,
  getCatalogProductBySlug,
} from '@/lib/catalogProducts'

// Rendered on request: a prerendered redirect was served as a 308 with no Location header.
export const dynamic = 'force-dynamic'

export default async function LegacyCatalogProductRedirectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = getCatalogProductBySlug(slug)
  if (!product) notFound()
  permanentRedirect(getCatalogOverviewPath(product))
}
