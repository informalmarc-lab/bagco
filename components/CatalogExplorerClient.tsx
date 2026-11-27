'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import FallbackImage from '@/components/FallbackImage'
import { getCatalogImageClass } from '@/lib/catalogImagePresentation'
import { getCatalogProductAlt } from '@/lib/seo/imageAlt'
import {
  ArrowLabel,
  Button,
  Callout,
  Card,
  CARD_BASE,
  cx,
  Heading,
  PageHero,
  Section,
  SectionHeading,
  SpecList,
  TextLink,
} from '@/components/ui'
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

  const selectClass = 'w-full min-w-0 rounded-lg px-3 py-2.5'
  const fieldLabelClass = 'grid min-w-0 gap-1.5 text-sm font-semibold text-muted-text'
  const checkboxLabelClass =
    'inline-flex min-h-[44px] items-center gap-2.5 text-sm font-semibold text-ink focus-within:text-brand'

  return (
    <div>
      <PageHero
        title="Wholesale paper bag catalog"
        lede="Filter by who you sell to, bag type, or size. Every bag shows its case count and starting price."
        actions={
          <>
            <Button size="lg" href="/makeyourquote" arrow>
              Get a price
            </Button>
            <Button size="lg" variant="secondary" href="/catalog/custom">
              Custom printed bags
            </Button>
          </>
        }
      />

      <Section padding="compact" aria-label="Catalog results">
        <div className="mb-5 lg:hidden">
          <div className={cx(CARD_BASE, 'p-4')}>
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm font-bold text-ink">Filters</p>
                <p className="text-sm text-muted-text">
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

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
          <aside id="catalog-filters" className={`${showMobileFilters ? 'block' : 'hidden'} min-w-0 lg:sticky lg:top-24 lg:block lg:self-start`}>
            <div className={cx(CARD_BASE, 'p-5')}>
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-2xl text-ink">Filters</h2>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="min-h-[44px] px-1 text-sm font-semibold text-brand underline decoration-1 underline-offset-4 hover:text-ink"
                >
                  Clear all
                </button>
              </div>

              <label className={cx(fieldLabelClass, 'mt-4')}>
                Search catalog
                <input
                  type="search"
                  value={filters.search}
                  onChange={(event) => updateFilters({ search: event.target.value })}
                  placeholder="SKU, bag type, size..."
                  className={selectClass}
                />
              </label>

              <div className="mt-4 grid gap-4">
                <label className={fieldLabelClass}>
                  Industry
                  <select
                    value={filters.industry}
                    onChange={(event) => updateFilters({ industry: parseIndustry(event.target.value) })}
                    className={selectClass}
                  >
                    <option value="all">All Industries</option>
                    {INDUSTRY_ORDER.map((industry) => (
                      <option key={industry} value={industry}>
                        {INDUSTRY_LABELS[industry]}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={fieldLabelClass}>
                  Bag Type
                  <select
                    value={filters.bagType}
                    onChange={(event) => updateFilters({ bagType: event.target.value || 'all' })}
                    className={selectClass}
                  >
                    <option value="all">All Bag Types</option>
                    {options.bagTypes.map((bagType) => (
                      <option key={bagType} value={bagType}>
                        {bagType}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={fieldLabelClass}>
                  Size
                  <select
                    value={filters.size}
                    onChange={(event) => updateFilters({ size: event.target.value || 'all' })}
                    className={selectClass}
                  >
                    <option value="all">All Sizes</option>
                    {options.sizes.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={fieldLabelClass}>
                  Color
                  <select
                    value={filters.color}
                    onChange={(event) => updateFilters({ color: event.target.value || 'all' })}
                    className={selectClass}
                  >
                    <option value="all">All Colors</option>
                    {options.colors.map((color) => (
                      <option key={color} value={color}>
                        {color}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={fieldLabelClass}>
                  Availability
                  <select
                    value={filters.availability}
                    onChange={(event) => updateFilters({ availability: parseAvailability(event.target.value) })}
                    className={selectClass}
                  >
                    <option value="all">All</option>
                    <option value="stock">In Stock</option>
                    <option value="custom">Custom Print</option>
                  </select>
                </label>
              </div>

              <div className="mt-4 grid gap-1 border-t border-line pt-3">
                <label className={checkboxLabelClass}>
                  <input
                    type="checkbox"
                    checked={filters.usaMadeOnly}
                    onChange={(event) => updateFilters({ usaMadeOnly: event.target.checked })}
                  />
                  USA-Made Collection
                </label>
                <label className={checkboxLabelClass}>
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
                <Heading level={2} size="band">
                  {filtered.length} bag{filtered.length === 1 ? '' : 's'}
                </Heading>
                <p className="sr-only" aria-live="polite">
                  {filtered.length} product{filtered.length === 1 ? '' : 's'} found.
                </p>
              </div>
              <TextLink href="/makeyourquote">Not sure which bag? Get a price</TextLink>
            </div>

            <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by industry">
              {INDUSTRY_ORDER.map((industry) => {
                const active = filters.industry === industry
                return (
                  <button
                    key={industry}
                    type="button"
                    onClick={() => updateFilters({ industry: active ? 'all' : industry })}
                    aria-pressed={active}
                    className={`inline-flex min-h-[44px] items-center rounded-full border px-4 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none ${
                      active
                        ? 'border-brand bg-brand text-white'
                        : 'border-line-strong bg-white text-ink hover:border-brand hover:text-brand'
                    }`}
                  >
                    {INDUSTRY_LABELS[industry]}
                  </button>
                )
              })}
            </div>

            {activeChips.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-sm text-muted-text">Showing:</span>
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.onRemove}
                    aria-label={`Remove ${chip.label} filter`}
                    className="inline-flex min-h-[36px] items-center gap-2 rounded-full border border-transparent bg-tint-brand px-3 text-sm font-semibold text-brand hover:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    <span>{chip.label}</span>
                    <span aria-hidden="true">×</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="min-h-[36px] px-1 text-sm font-semibold text-body underline decoration-1 underline-offset-4 hover:text-ink"
                >
                  Clear all
                </button>
              </div>
            )}

            <section className="mt-6" aria-label="Bags">
              {filtered.length === 0 ? (
                <div className={cx(CARD_BASE, 'p-8 text-center sm:p-10')}>
                  <h3 className="text-2xl text-ink">No bags match those filters</h3>
                  <p className="mt-2 text-body">Try removing a filter or two.</p>
                  <button type="button" onClick={resetFilters} className="btn-primary mt-5">
                    Clear filters
                  </button>
                </div>
              ) : (
                <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {filtered.map((product, index) => {
                    const quoteOnly = isCatalogProductQuoteOnly(product)
                    const href = quoteOnly ? `/makeyourquote?sku=${encodeURIComponent(product.sku)}` : getCatalogOverviewPath(product)
                    return (
                      <li key={product.sku} className="flex min-w-0">
                        <article
                          className={cx(
                            CARD_BASE,
                            'group flex w-full min-w-0 flex-col overflow-hidden transition-[border-color,box-shadow] hover:border-brand hover:shadow-card-hover motion-reduce:transition-none',
                          )}
                        >
                          <Link
                            href={getCatalogOverviewPath(product)}
                            className="relative block aspect-[4/3] overflow-hidden border-b border-line bg-white"
                            tabIndex={-1}
                          >
                            <FallbackImage
                              src={product.image}
                              fallbackSrc="/images/catalog/placeholder.svg"
                              alt={getCatalogProductAlt(product)}
                              fill
                              priority={index === 0}
                              className={cx(
                                getCatalogImageClass(product),
                                'transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none',
                              )}
                              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 300px"
                            />
                            <span className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                              <span
                                className={`rounded-md px-2 py-1 text-xs font-bold ${
                                  product.availability === 'stock' ? 'bg-brand text-white' : 'bg-surface-dark text-white'
                                }`}
                              >
                                {product.availability === 'stock' ? 'In stock' : 'Custom print'}
                              </span>
                              {product.collections.includes('seasonal') && (
                                <span className="rounded-md border border-line-strong bg-white px-2 py-1 text-xs font-bold text-ink">
                                  Seasonal
                                </span>
                              )}
                            </span>
                          </Link>

                          <div className="flex flex-1 flex-col p-5 sm:p-6">
                            <h3 className="break-words text-2xl leading-tight text-ink">
                              <Link
                                href={getCatalogOverviewPath(product)}
                                className="hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                              >
                                {product.name}
                              </Link>
                            </h3>
                            <p className="mt-1 text-sm text-muted-text">
                              SKU {product.sku} · {product.bagType}
                            </p>

                            <SpecList
                              className="mt-4"
                              rows={[
                                {
                                  label: 'Sizes',
                                  value: `${product.sizeOptions.length} size${product.sizeOptions.length === 1 ? '' : 's'}`,
                                },
                                { label: 'Per case', value: product.caseCount },
                                {
                                  label: 'Ships',
                                  value: product.availability === 'stock' ? 'Same day' : '2–3 weeks after proof approval',
                                },
                              ]}
                            />

                            <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-5">
                              <p className="text-sm text-body">
                                from
                                <span className="block font-display text-2xl font-extrabold leading-none text-brand" style={{ fontStretch: '78%' }}>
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
                      </li>
                    )
                  })}
                </ul>
              )}
            </section>
          </div>
        </div>
      </Section>

      <Section tone="white" border="top">
        <SectionHeading title="Browse by who you sell to" />
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {BUYER_PATHS.map((path) => (
            <Card key={path.href} as="li" href={path.href} className="flex flex-col">
              <h3 className="text-2xl text-ink">{path.title}</h3>
              <p className="mt-2 text-body">{path.detail}</p>
              <ArrowLabel className="mt-auto pt-5">See bags</ArrowLabel>
            </Card>
          ))}
        </ul>
        <Callout className="mt-12" action={<Button href="/makeyourquote">Get a price</Button>}>
          Pick a size, quantity, and number of colors. The quote tool shows your price right away.
        </Callout>
      </Section>
    </div>
  )
}
