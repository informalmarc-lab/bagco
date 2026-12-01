import Link from 'next/link'
import {
  contactAddress,
  contactEmail,
  contactEmailHref,
  contactHours,
  contactPhone,
  contactPhoneHref,
  contactTextHref,
} from '@/components/siteConfig'

const columns = [
  {
    title: 'Bags',
    links: [
      { href: '/catalog/custom', label: 'Custom printed (1–3 colors)' },
      { href: '/catalog/pharmacy', label: 'Pharmacy bags' },
      { href: '/catalog/veterinary', label: 'Veterinary bags' },
      { href: '/catalog/retail-bags', label: 'Retail bags' },
      { href: '/products', label: 'All product designs' },
      { href: '/catalog', label: 'All catalogs' },
    ],
  },
  {
    title: 'Who we serve',
    links: [
      { href: '/dispensaries', label: 'Dispensaries' },
      { href: '/industries/pharmacies', label: 'Pharmacies' },
      { href: '/industries/veterinary', label: 'Vet clinics' },
      { href: '/industries/smoke-shops', label: 'Smoke shops' },
      { href: '/distributors', label: 'Distributors' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About us' },
      { href: '/manufacturing', label: 'How we make bags' },
      { href: '/custom-printing', label: 'Custom printing' },
      { href: '/gallery', label: 'Photo gallery' },
      { href: '/shipping', label: 'Shipping' },
      { href: '/payments', label: 'Payments' },
      { href: '/blog', label: 'Blog' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="edge-serrated-top print-hide bg-brand-600 text-white">
      <div className="section-container py-14 md:py-20">
        {/* footer-cta: stable hook for pages that hide the closing band (app/partners/dropship/layout.tsx). */}
        <div className="footer-cta grid items-end gap-8 border-b border-white/15 pb-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2
              className="font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.02em] text-white md:text-6xl"
              style={{ fontStretch: '78%' }}
            >
              See your price in about 2 minutes.
            </h2>
            <p className="mt-4 max-w-xl text-lg text-white/80">
              Pick a size, quantity, and colors and the price shows up right away. No sales call needed. Questions? Text us.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/makeyourquote" className="btn-primary min-h-[54px] px-8 text-base">
              Get a price
            </Link>
            <a href={contactTextHref} className="btn-secondary-inverse min-h-[54px] px-6 text-base">
              Text {contactPhone}
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-extrabold text-white" style={{ fontStretch: '82%' }}>
              Bag Supply Co
            </p>
            <p className="mt-3 max-w-xs text-sm leading-6 text-white/75">
              Family-made paper bags, printed in Monroe, North Carolina since 1955.
            </p>
            <address className="mt-5 space-y-1 text-sm not-italic leading-6 text-white/90">
              <a href={contactPhoneHref} className="footer-link block font-semibold">
                {contactPhone}
              </a>
              <a href={contactEmailHref} className="footer-link block break-all">
                {contactEmail}
              </a>
              <span className="block pt-2 text-white/75">{contactAddress.slice(0, 2).join(', ')}</span>
              <span className="block text-white/75">
                {contactHours[0]}. {contactHours[1]}.
              </span>
            </address>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-white/60" style={{ fontStretch: '100%' }}>
                {column.title}
              </h3>
              <ul className="mt-4 space-y-2.5 text-[15px]">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-white/65">
          <p>&copy; {new Date().getFullYear()} Bag Supply Co. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="https://www.facebook.com/profile.php?id=61586254914821" target="_blank" rel="noopener noreferrer" className="footer-link">
              Facebook
            </a>
            <Link href="/contact" className="footer-link">
              Contact
            </Link>
            <Link href="/terms" className="footer-link">
              Terms
            </Link>
            <Link href="/returns" className="footer-link">
              Returns
            </Link>
            <Link href="/privacy-policy" className="footer-link">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
