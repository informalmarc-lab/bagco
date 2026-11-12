'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { type FocusEvent, type FormEvent, useEffect, useRef, useState } from 'react'
import { contactPhone, contactPhoneHref, contactTextHref } from '@/components/siteConfig'

const industryLinks = [
  { href: '/industries/pharmacies', label: 'Pharmacies' },
  { href: '/industries/veterinary', label: 'Veterinary' },
  { href: '/dispensaries', label: 'Dispensaries' },
  { href: '/industries/smoke-shops', label: 'Smoke Shops' },
  { href: '/distributors', label: 'Distributors' },
]

const catalogLinks = [
  { href: '/catalog', label: 'All Catalogs' },
  { href: '/catalog/pharmacy', label: 'Pharmacy' },
  { href: '/catalog/veterinary', label: 'Veterinary' },
  { href: '/catalog/retail-bags', label: 'Retail Bags' },
  { href: '/catalog/custom', label: 'Custom Printed' },
]

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

type MenuKey = 'catalog' | 'industries' | 'search'

function Chevron() {
  return (
    <svg viewBox="0 0 12 12" className="h-3 w-3 opacity-60" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="m3 4.5 3 3 3-3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function SearchIcon({ className = 'h-[18px] w-[18px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="8.5" cy="8.5" r="5.5" />
      <line x1="13" y1="13" x2="18" y2="18" />
    </svg>
  )
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null)
  const searchInputRef = useRef<HTMLInputElement | null>(null)
  const pathname = usePathname()
  const router = useRouter()
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  const submitSearch = (event: FormEvent) => {
    event.preventDefault()
    const term = search.trim()
    if (!term) return
    router.push(`/catalog?search=${encodeURIComponent(term)}`)
    setIsOpen(false)
    setOpenMenu(null)
  }

  useEffect(() => {
    setOpenMenu(null)
    setIsOpen(false)
  }, [pathname])

  useEffect(() => {
    if (openMenu === 'search') searchInputRef.current?.focus()
  }, [openMenu])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null)
        setIsOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const closeMenu = () => setOpenMenu(null)

  const handleMenuBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) closeMenu()
  }

  const dropdown = (key: 'catalog' | 'industries', href: string, label: string, links: typeof catalogLinks) => (
    <div
      className="relative flex items-stretch"
      onMouseEnter={() => setOpenMenu(key)}
      onMouseLeave={closeMenu}
      onFocus={() => setOpenMenu(key)}
      onBlur={handleMenuBlur}
    >
      <Link
        href={href}
        className={`nav-chip gap-1.5 ${isActive(href) ? 'nav-chip-active' : ''}`}
        aria-haspopup="menu"
        aria-expanded={openMenu === key}
        onClick={closeMenu}
        aria-current={isActive(href) ? 'page' : undefined}
      >
        {label}
        <Chevron />
      </Link>
      <div
        className={`absolute left-0 top-full z-30 w-60 pt-1 transition-opacity duration-150 ${
          openMenu === key ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="rounded-xl border border-[#E3E3DE] bg-white p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.1)]">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block rounded-lg px-3.5 py-2.5 text-[15px] font-semibold text-[#1A1A1A] hover:bg-[#F3F3EF] hover:text-[#1E4D2B] focus-visible:bg-[#F3F3EF]"
              onClick={closeMenu}
              aria-current={isActive(link.href) ? 'page' : undefined}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )

  const mobileGroup = (title: string, allHref: string, links: typeof catalogLinks) => (
    <div className="border-t border-[#E3E3DE] pt-4">
      <div className="flex items-center justify-between px-1">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#5F5F5A]">{title}</p>
        <Link href={allHref} className="text-sm font-bold text-[#1E4D2B] underline underline-offset-4">
          See all
        </Link>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-1">
        {links
          .filter((link) => link.href !== allHref)
          .map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-3 py-3 text-[15px] font-semibold ${
                isActive(link.href) ? 'bg-[#1E4D2B] text-white' : 'text-[#1A1A1A] hover:bg-[#F3F3EF]'
              }`}
              aria-current={isActive(link.href) ? 'page' : undefined}
            >
              {link.label}
            </Link>
          ))}
      </div>
    </div>
  )

  return (
    <header className="print-hide sticky top-0 z-50 border-b border-[#E3E3DE] bg-[#FAF6F0]/95 backdrop-blur">
      <div className="section-container">
        <nav aria-label="Main" className="flex min-h-[68px] items-center justify-between gap-3 xl:min-h-[76px]">
          <Link href="/" className="inline-flex min-w-0 items-center gap-2 sm:gap-2.5" aria-label="Bag Supply Co home">
            <svg viewBox="0 0 22 26" className="h-7 w-6 flex-shrink-0 text-[#1E4D2B] sm:h-8 sm:w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 9V7a4 4 0 018 0v2" />
              <rect x="2" y="9" width="18" height="15" rx="2" />
            </svg>
            <span className="leading-none">
              <span
                className="block font-display text-[21px] font-extrabold tracking-[-0.01em] text-[#1A1A1A]"
                style={{ fontStretch: '82%' }}
              >
                Bag Supply Co
              </span>
              <span className="mt-1 block whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.08em] text-[#5F5F5A] sm:text-[11px] sm:tracking-[0.12em]">
                Made in USA since 1955
              </span>
            </span>
          </Link>

          <div className="hidden items-stretch gap-0.5 xl:flex">
            {dropdown('catalog', '/catalog', 'Catalogs', catalogLinks)}
            {dropdown('industries', '/industries', 'Industries', industryLinks)}
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-chip ${isActive(link.href) ? 'nav-chip-active' : ''}`}
                aria-current={isActive(link.href) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-2 xl:flex">
            <div className="relative" onBlur={handleMenuBlur}>
              <button
                type="button"
                onClick={() => setOpenMenu((current) => (current === 'search' ? null : 'search'))}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#1A1A1A] hover:bg-[#EFEFEA]"
                aria-label="Search the catalog"
                aria-expanded={openMenu === 'search'}
                aria-controls="nav-search"
              >
                <SearchIcon />
              </button>
              {openMenu === 'search' && (
                <form
                  id="nav-search"
                  role="search"
                  onSubmit={submitSearch}
                  className="absolute right-0 top-full mt-2 flex w-80 gap-2 rounded-xl border border-[#E3E3DE] bg-white p-2 shadow-[0_12px_32px_rgba(0,0,0,0.1)]"
                >
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Bag size, item #, or industry"
                    className="h-11 min-w-0 flex-1 rounded-lg border border-[#D9D9D2] px-3 text-[15px] text-[#1A1A1A]"
                    aria-label="Search bags, sizes, industries"
                  />
                  <button type="submit" className="btn-primary min-h-[44px] px-4">
                    Search
                  </button>
                </form>
              )}
            </div>
            <a
              href={contactPhoneHref}
              className="px-2 text-right leading-tight text-[#1A1A1A] hover:text-[#1E4D2B]"
            >
              <span className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5F5F5A]">Call or text</span>
              <span className="block text-[15px] font-bold">{contactPhone}</span>
            </a>
            <Link href="/makeyourquote" className="btn-primary min-h-[46px] px-5">
              Get a price
            </Link>
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            <Link href="/makeyourquote" className="btn-primary min-h-[44px] whitespace-nowrap px-3.5 text-sm sm:px-4">
              Get a price
            </Link>
            <button
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D9D9D2] bg-white text-[#1A1A1A]"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {isOpen && (
          <div id="mobile-menu" className="max-h-[calc(100vh-80px)] overflow-y-auto pb-5 xl:hidden">
            <div className="grid gap-4 rounded-xl border border-[#E3E3DE] bg-white p-4 shadow-[0_12px_32px_rgba(0,0,0,0.08)]">
              <form role="search" onSubmit={submitSearch} className="flex gap-2">
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search bags, sizes, item #"
                  className="h-12 min-w-0 flex-1 rounded-lg border border-[#D9D9D2] px-3 text-base text-[#1A1A1A]"
                  aria-label="Search bags, sizes, industries"
                />
                <button type="submit" className="btn-secondary min-h-[48px] px-4" aria-label="Search">
                  <SearchIcon />
                </button>
              </form>
              {mobileGroup('Catalogs', '/catalog', catalogLinks)}
              {mobileGroup('Industries', '/industries', industryLinks)}
              <div className="grid grid-cols-2 gap-1 border-t border-[#E3E3DE] pt-4">
                {[{ href: '/', label: 'Home' }, ...navLinks].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-lg px-3 py-3 text-[15px] font-semibold ${
                      pathname === link.href ? 'bg-[#1E4D2B] text-white' : 'text-[#1A1A1A] hover:bg-[#F3F3EF]'
                    }`}
                    aria-current={pathname === link.href ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 border-t border-[#E3E3DE] pt-4">
                <a href={contactTextHref} className="btn-secondary min-h-[48px]">
                  Text us
                </a>
                <a href={contactPhoneHref} className="btn-secondary min-h-[48px]">
                  Call
                </a>
              </div>
              <p className="text-center text-sm text-[#5F5F5A]">{contactPhone} · Mon–Fri</p>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
