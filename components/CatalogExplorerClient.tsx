'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import FallbackImage from '@/components/FallbackImage'
import { getCatalogImageClass } from '@/lib/catalogImagePresentation'
import { getCatalogProductAlt } from '@/lib/seo/imageAlt'
import {
  DEFAULT_CATALOG_FILTERS,
  INDUSTRY_LABELS,
  INDUSTRY_ORDER,
  applyCatalogFilters,
  getCatalogFilterOptions,
  getCatalogOverviewPath,
  isCatalogProductQuoteOnly,
  money,
  type CatalogAvailability,
  type CatalogFilters,
  type CatalogIndustryKey,
  type CatalogProduct,
} from '@/lib/catalogProducts'

type CatalogExplorerClientProps = {
  products: CatalogProduct[]
  searchParams: Record<string, string | string[] | undefined>
}

type ActiveFilterChip = {
  key: string
  label: string
  onRemove: () => void
}

function parseIndustry(value: string | null): CatalogIndustryKey | 'all' {
  if (!value) return 'all'
  return INDUSTRY_ORDER.includes(value as CatalogIndustryKey)
    ? (value as CatalogIndustryKey)
    : 'all'
}

function parseAvailability(value: string | null): CatalogAvailability | 'all' {
  if (value === 'stock' || value === 'custom') return value
  return 'all'
}

function getParam(
  searchParams: Record<string, string | string[] | undefined>,
  key: string,
): string | null {
  const value = searchParams[key]
  if (Array.isArray(value)) return value[0] || null
  return value || null
}

function readFilters(searchParams: Record<string, string | string[] | undefined>): CatalogFilters {
  return {
    industry: parseIndustry(getParam(searchParams, 'industry')),
    bagType: getParam(searchParams, 'bagType') || 'all',
    size: getParam(searchParams, 'size') || 'all',
    color: getParam(searchParams, 'color') || 'all',
    availability: parseAvailability(getParam(searchParams, 'availability')),
    usaMadeOnly: getParam(searchParams, 'usaMade') === '1',
    seasonalOnly: getParam(searchParams, 'seasonal') === '1',
    search: getParam(searchParams, 'search') || '',
  }
}

const BUYER_PATHS = [
  {
    href: '/industries/pharmacies',
    title: 'Pharmacy Bags',
    detail: 'Prescription bag programs for stores and regional chains.',
  },
  {
    href: '/industries/veterinary',
    title: 'Veterinary Bags',
    detail: 'Clinic-ready paper bags for meds, discharge kits, and retail.',
  },
  {
    href: '/dispensaries',
    title: 'Dispensary Packaging',
    detail: 'Exit bags, labels, and compliant packaging paths.',
  },
  {
    href: '/industries/retail',
    title: 'Retail Bags',
    detail: 'Checkout bag options for general storefront buyers.',
  },
]

export default function CatalogExplorerClient({ products, searchParams }: CatalogExplorerClientProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  const options = useMemo(() => getCatalogFilterOptions(products), [products])
  const filters = useMemo(() => readFilters(searchParams), [searchParams])
  const filtered = useMemo(() => applyCatalogFilters(products, filters), [products, filters])

  const updateFilters = (updates: Partial<CatalogFilters>) => {
    const next: CatalogFilters = { ...filters, ...updates }
    const params = new URLSearchParams()

    const setParam = (key: string, value: string, defaultValue: string) => {
      if (!value || value === defaultValue) {
        params.delete(key)
      } else {
        params.set(key, value)
      }
    }

    setParam('industry', next.industry, DEFAULT_CATALOG_FILTERS.industry)
    setParam('bagType', next.bagType, DEFAULT_CATALOG_FILTERS.bagType)
    setParam('size', next.size, DEFAULT_CATALOG_FILTERS.size)
    setParam('color', next.color, DEFAULT_CATALOG_FILTERS.color)
    setParam('availability', next.availability, DEFAULT_CATALOG_FILTERS.availability)
    setParam('search', next.search, DEFAULT_CATALOG_FILTERS.search)

    if (next.usaMadeOnly) params.set('usaMade', '1')
    else params.delete('usaMade')

    if (next.seasonalOnly) params.set('seasonal', '1')
    else params.delete('seasonal')

    const query = params.toString()
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false })
  }

  const resetFilters = () => {
    router.replace(pathname, { scroll: false })
    setShowMobileFilters(false)
  }

  const activeChips: ActiveFilterChip[] = []

  if (filters.search) {
    activeChips.push({
      key: 'search',
      label: `Search: ${filters.search}`,
      onRemove: () => updateFilters({ search: '' }),
    })
  }
  if (filters.industry !== 'all') {
    activeChips.push({
      key: 'industry',
      label: `Industry: ${INDUSTRY_LABELS[filters.industry]}`,
      onRemove: () => updateFilters({ industry: 'all' }),
    })
  }
  if (filters.bagType !== 'all') {
    activeChips.push({
      key: 'bagType',
      label: `Bag Type: ${filters.bagType}`,
      onRemove: () => updateFilters({ bagType: 'all' }),
    })
  }
  if (filters.size !== 'all') {
    activeChips.push({
      key: 'size',
      label: `Size: ${filters.size}`,
      onRemove: () => updateFilters({ size: 'all' }),
    })
  }
  if (filters.color !== 'all') {
    activeChips.push({
      key: 'color',
      label: `Color: ${filters.color}`,
      onRemove: () => updateFilters({ color: 'all' }),
    })
  }
  if (filters.availability !== 'all') {
    activeChips.push({
      key: 'availability',
      label: filters.availability === 'stock' ? 'In Stock' : 'Custom Print',
      onRemove: () => updateFilters({ availability: 'all' }),
    })
  }
  if (filters.usaMadeOnly) {
    activeChips.push({
      key: 'usaMadeOnly',
      label: 'USA-Made',
      onRemove: () => updateFilters({ usaMadeOnly: false }),
    })
  }
  if (filters.seasonalOnly) {
    activeChips.push({
      key: 'seasonalOnly',
      label: 'Seasonal',
      onRemove: () => updateFilters({ seasonalOnly: false }),
    })
  }

  return (
    <div className="pb-16">
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="kicker">Catalog</p>
          <h1 className="heading-display mt-4">Wholesale paper bag catalog</h1>
          <p className="mt-5 max-w-2xl text-lg muted-text">
            Filter by who you sell to, bag type, or size. Every bag shows its case count and starting price.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/makeyourquote" className="btn-primary">
              Get a price
            </Link>
            <Link href="/catalog/custom" className="btn-secondary">
              Custom printed bags
            </Link>
          </div>
        </div>
      </section>

      <section className="section-container py-8">
        <div className="mb-4 lg:hidden">
          <div className="rounded-xl border border-[#E3E3DE] bg-white p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-[#1A1A1A]">Filters</p>
                <p className="text-sm text-muted">
                  {filtered.length} result{filtered.length === 1 ? '' : 's'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowMobileFilters((prev) => !prev)}
                className="btn-secondary"
                aria-expanded={showMobileFilters}
                aria-controls="catalog-filters"
              >
                {showMobileFilters ? 'Hide filters' : 'Show filters'}
              </button>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-8">
          <aside id="catalog-filters" className={`${showMobileFilters ? 'block' : 'hidden'} lg:sticky lg:top-24 lg:block lg:self-start`}>
            <div className="tonal-panel p-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-2xl text-[#1A1A1A]">Filters</h2>
                <button type="button" onClick={resetFilters} className="text-sm font-bold text-brand-600 underline decoration-1 underline-offset-4">
                  Clear all
                </button>
              </div>

              <label className="mt-5 grid min-w-0 gap-1 text-sm font-semibold text-muted">
                Search catalog
                <input
                  type="search"
                  value={filters.search}
                  onChange={(event) => updateFilters({ search: event.target.value })}
                  placeholder="SKU, bag type, size..."
                  className="w-full min-w-0 rounded-lg px-3 py-2.5"
                />
              </label>

              <div className="mt-5 grid gap-3">
                <label className="grid min-w-0 gap-1 text-sm font-semibold text-muted">
                  Industry
                  <select
                    value={filters.industry}
                    onChange={(event) => updateFilters({ industry: parseIndustry(event.target.value) })}
                    className="w-full min-w-0 rounded-lg px-3 py-2.5"
                  >
                    <option value="all">All Industries</option>
                    {INDUSTRY_ORDER.map((industry) => (
                      <option key={industry} value={industry}>
                        {INDUSTRY_LABELS[industry]}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="grid min-w-0 gap-1 text-sm font-semibold text-muted">
                  Bag Type
                  <select
                    value={filters.bagType}
                    onChange={(event) => updateFilters({ bagType: event.target.value || 'all' })}
                    className="w-full min-w-0 rounded-lg px-3 py-2.5"
                  >
                    <option value="all">All Bag Types</option>
                    {options.bagTypes.map((bagType) => (
                      <option key={bagType} value={bagType}>
                        {bagType}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="grid min-w-0 gap-1 text-sm font-semibold text-muted">
                  Size
                  <select
                    value={filters.size}
                    onChange={(event) => updateFilters({ size: event.target.value || 'all' })}
                    className="w-full min-w-0 rounded-lg px-3 py-2.5"
                  >
                    <option value="all">All Sizes</option>
                    {options.sizes.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="grid min-w-0 gap-1 text-sm font-semibold text-muted">
                  Color
                  <select
                    value={filters.color}
                    onChange={(event) => updateFilters({ color: event.target.value || 'all' })}
                    className="w-full min-w-0 rounded-lg px-3 py-2.5"
                  >
                    <option value="all">All Colors</option>
                    {options.colors.map((color) => (
                      <option key={color} value={color}>
                        {color}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="grid min-w-0 gap-1 text-sm font-semibold text-muted">
                  Availability
                  <select
                    value={filters.availability}
                    onChange={(event) => updateFilters({ availability: parseAvailability(event.target.value) })}
                    className="w-full min-w-0 rounded-lg px-3 py-2.5"
                  >
                    <option value="all">All</option>
                    <option value="stock">In Stock</option>
                    <option value="custom">Custom Print</option>
                  </select>
                </label>
              </div>

              <div className="mt-4 grid gap-1 border-t border-[#E3E3DE] pt-3">
                <label className="inline-flex min-h-[44px] items-center gap-2.5 text-sm font-semibold text-[#1A1A1A]">
                  <input
                    type="checkbox"
                    checked={filters.usaMadeOnly}
                    onChange={(event) => updateFilters({ usaMadeOnly: event.target.checked })}
                  />
                  USA-Made Collection
                </label>
                <label className="inline-flex min-h-[44px] items-center gap-2.5 text-sm font-semibold text-[#1A1A1A]">
                  <input
                    type="checkbox"
                    checked={filters.seasonalOnly}
                    onChange={(event) => updateFilters({ seasonalOnly: event.target.checked })}
                  />
                  Seasonal Collection
                </label>
              </div>

              <div className="mt-5 lg:hidden">
                <button type="button" onClick={() => setShowMobileFilters(false)} className="btn-primary w-full">
                  Apply Filters
                </button>
              </div>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl text-[#1A1A1A]">
                  {filtered.length} bag{filtered.length === 1 ? '' : 's'}
                </h2>
                <p className="sr-only" aria-live="polite">
                  {filtered.length} product{filtered.length === 1 ? '' : 's'} found.
                </p>
              </div>
              <Link
                href="/makeyourquote"
                className="font-semibold text-brand-600 underline decoration-1 underline-offset-4 hover:text-[#1A1A1A]"
              >
                Not sure which bag? Get a price
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by industry">
              {INDUSTRY_ORDER.map((industry) => {
                const active = filters.industry === industry
                return (
                  <button
                    key={industry}
                    type="button"
                    onClick={() => updateFilters({ industry: active ? 'all' : industry })}
                    aria-pressed={active}
                    className={`inline-flex min-h-[44px] items-center rounded-full border px-4 text-sm font-bold ${
                      active
                        ? 'border-brand-600 bg-brand-600 text-white'
                        : 'border-[#C9C9C1] bg-white text-[#1A1A1A] hover:border-brand-600 hover:text-brand-600'
                    }`}
                  >
                    {INDUSTRY_LABELS[industry]}
                  </button>
                )
              })}
            </div>

            {activeChips.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-sm text-[#5F5F5A]">Showing:</span>
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.onRemove}
                    aria-label={`Remove ${chip.label} filter`}
                    className="inline-flex min-h-[36px] items-center gap-2 rounded-full bg-[#EEF4EF] px-3 text-sm font-semibold text-brand-600 hover:bg-[#DFEAE1]"
                  >
                    <span>{chip.label}</span>
                    <span aria-hidden="true">×</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="min-h-[36px] px-1 text-sm font-semibold text-[#3D3D39] underline decoration-1 underline-offset-4"
                >
                  Clear all
                </button>
              </div>
            )}

            <section className="mt-6">
              {filtered.length === 0 ? (
                <div className="tonal-panel text-center">
                  <h3 className="text-2xl text-[#1A1A1A]">No bags match those filters</h3>
                  <p className="mt-2 text-[#3D3D39]">Try removing a filter or two.</p>
                  <button type="button" onClick={resetFilters} className="btn-primary mt-5">
                    Clear filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {filtered.map((product) => {
                    const quoteOnly = isCatalogProductQuoteOnly(product)
                    const href = quoteOnly ? `/makeyourquote?sku=${encodeURIComponent(product.sku)}` : getCatalogOverviewPath(product)
                    return (
                      <article key={product.sku} className="surface-card product-card flex h-full flex-col">
                        <Link
                          href={getCatalogOverviewPath(product)}
                          className="relative block aspect-[4/3] border-b border-[#E3E3DE] bg-white"
                          tabIndex={-1}
                        >
                          <FallbackImage
                            src={product.image}
                            fallbackSrc="/images/catalog/placeholder.svg"
                            alt={getCatalogProductAlt(product)}
                            fill
                            className={getCatalogImageClass(product)}
                            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 300px"
                          />
                          <span className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                            <span
                              className={`rounded-md px-2 py-1 text-[11px] font-bold uppercase tracking-[0.06em] ${
                                product.availability === 'stock' ? 'bg-brand-600 text-white' : 'bg-[#1A1A1A] text-white'
                              }`}
                            >
                              {product.availability === 'stock' ? 'In stock' : 'Custom print'}
                            </span>
                            {product.collections.includes('seasonal') && (
                              <span className="rounded-md border border-[#C9C9C1] bg-white px-2 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#1A1A1A]">
                                Seasonal
                              </span>
                            )}
                          </span>
                        </Link>

                        <div className="flex flex-1 flex-col p-4 sm:p-5">
                          <h3 className="text-[1.35rem] leading-tight text-[#1A1A1A]">
                            <Link href={getCatalogOverviewPath(product)} className="hover:text-brand-600">
                              {product.name}
                            </Link>
                          </h3>
                          <p className="mt-1 text-sm text-[#5F5F5A]">
                            SKU {product.sku} · {product.bagType}
                          </p>

                          <dl className="mt-4 space-y-1.5 text-sm text-[#3D3D39]">
                            <div className="flex justify-between gap-4 border-b border-[#E3E3DE] pb-1.5">
                              <dt>Sizes</dt>
                              <dd className="text-right font-semibold text-[#1A1A1A]">
                                {product.sizeOptions.length} size{product.sizeOptions.length === 1 ? '' : 's'}
                              </dd>
                            </div>
                            <div className="flex justify-between gap-4 border-b border-[#E3E3DE] pb-1.5">
                              <dt>Per case</dt>
                              <dd className="text-right font-semibold text-[#1A1A1A]">{product.caseCount}</dd>
                            </div>
                            <div className="flex justify-between gap-4">
                              <dt>Ships</dt>
                              <dd className="text-right font-semibold text-[#1A1A1A]">
                                {product.availability === 'stock' ? 'Same day' : '3-4 weeks after proof'}
                              </dd>
                            </div>
                          </dl>

                          <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                            <p className="text-sm text-[#3D3D39]">
                              from
                              <span className="block font-display text-2xl font-extrabold leading-none text-brand-600" style={{ fontStretch: '78%' }}>
                                {money(product.startingPrice)}
                              </span>
                              a case
                            </p>
                            <Link href={href} className="btn-primary px-4" aria-label={`${quoteOnly ? 'Get a quote for' : 'See sizes and prices for'} ${product.name}`}>
                              {quoteOnly ? 'Get a quote' : 'See sizes'}
                            </Link>
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}
            </section>

            <div className="mt-12 border-t border-[#E3E3DE] pt-8">
              <h2 className="text-2xl text-[#1A1A1A]">Browse by who you sell to</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {BUYER_PATHS.map((path) => (
                  <Link
                    key={path.href}
                    href={path.href}
                    className="rounded-xl border border-[#E3E3DE] bg-white p-4 hover:border-brand-600"
                  >
                    <p className="font-bold text-[#1A1A1A]">{path.title}</p>
                    <p className="mt-1 text-sm leading-6 text-[#3D3D39]">{path.detail}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
