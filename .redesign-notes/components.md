# Shared components: change requests outcome

Owner of this pass: components/ui/*, app/globals.css, tailwind.config.js (tailwind.config.js is unchanged).
Every change is additive: new optional props whose defaults produce the same markup as before, or new components and
utilities. The homepage (app/page.tsx, components/home/*) uses Callout (`action` only), ProductCard (no new props), Steps
(every step has a detail), FactsBand (short values), Card, Heading, PriceTable, SpecList, GalleryPhoto, Section and
SectionHeading. The output for those calls is unchanged, so the homepage does not change visually. The only class added on
the homepage path is `min-w-0` / `break-words` on FactsBand items, and those only matter when a value overflows.
Docs: components/ui/README.md is updated for each item.

## Applied

| Request | Change |
|---|---|
| Callout two-button slot (catalog, seo-landing, info x2) | New `actions` prop, wrapped in `flex flex-wrap gap-3`. `action` is unchanged. |
| Callout title / block children (industry) | New `title` (Heading size step, `titleLevel` 3 by default) and `body="block"` (renders children in a `<div>`). Without them the output is the same `<p>` as before. |
| FactsBand long values (catalog [size]) | Each fact gets `min-w-0` and each value gets `break-words`. |
| PageHero smaller H1 (industry x2) | `titleSize?: 'page'|'section'|'band'` (page is the default; the other two use max 30ch, since ch scales with font size and 22ch would wrap the same) plus `titleClassName`. Applied `titleSize="section"` to /industries/pharmacies and /industries/smoke-shops. H1 text is unchanged. |
| PageHero meta slot (quote) | New `meta` prop (a block between the lede and the actions). The quote page was not migrated; it can move its trust list from `actions` to `meta`. |
| ProductCard/ProductPhoto fit + square frame + price line (industry x2, seo-landing) | ProductPhoto adds `frame: 'portrait'|'square'` and `fit: 'cover'|'contain'` (square defaults to maxWidth 260; 240 and 260 are now classes). ProductCard adds `image.frame`, `image.fit`, `titleSize: 'card'|'step'`, `details[]` and `price`. Defaults are unchanged. |
| Steps optional detail (info x2) | `detail?`. No empty `<p>` is rendered without it. |
| Shared DataTable (catalog, info x2) | New `DataTable`: hairline rows, small uppercase muted header, `th scope=row`, sr-only caption (or `captionVisible`), and a white card that scrolls sideways and can be focused from the keyboard. Pages were not migrated (pharmacy/vet clients, retail [slug], [size], shipping, distributors). |
| Shared Lightbox with focus trap and focus return (catalog, info x2) | New client `Lightbox`. Close gets focus on open, Tab is trapped, Escape and the backdrop close it, focus returns to the opener, and body scroll is locked. It is styled like the existing catalog copies. The copies in Pharmacy/Veterinary/Custom catalog clients and gallery were not migrated (each has its own state and effects; swap them in when those files are next touched). |
| Shared CheckList (info x2) | New `CheckList` (`columns 1|2`, `size md|lg`). Matches the markup on /custom-printing and /request-sample. Pages were not migrated. |
| Stat card / display value (seo-landing) | `StatCard` moved into the kit (same API, plus `as`). The new `.display-value` utility replaces the inline fontStretch. `components/pages/seo-landing/StatCard.tsx` is now a re-export, so the hub, city and industry pages pick it up unchanged. |
| Fixed-aspect hero image (seo-landing) | `HeroPhoto` moved into the kit as `HeroImage` (adds `priority` and `sizes`, both defaulting to the old behaviour). `components/pages/seo-landing/HeroPhoto.tsx` is now a re-export. |
| details marker utility (industry) | `.summary-plain` in globals.css. Applied on the /distributors pricing toggle in place of the arbitrary variant. FaqAccordion is left as is (homepage). |
| Shared Alert (quote) | New `Alert` (`tone error|notice`, `title`, `role` defaulting to alert/status). The error variant is a red hairline with red text on white. Not migrated into the configurator. |
| Card CARD_SELECTABLE (quote) | Exported as `{ base, selected, idle }` with the requested classes. The keyboard ring uses `has-[:focus-visible]`. |
| Card stretched-link variant (blog) | Exported as `CARD_STRETCHED { card, link }`. The blog index can drop its inline version. |
| Footer stable class (industry x2) | Added `footer-cta` to the closing band in components/Footer.tsx. This is a class only, with no visual change. `app/partners/dropship/layout.tsx` now hides `footer .footer-cta`, so the partner page hides the band again, as it did before the restyle. |

## Rejected or left for the owner

- **Footer /returns link (legal x2): left for the owner.** The Footer appears on the homepage, so a new link changes the
  homepage, and adding a nav link is a content/IA decision. To make the change, add `<Link href="/returns" className="footer-link">Returns</Link>` after Privacy.
- **Footer band on /makeyourquote (quote): left for the owner.** Hiding or rewording it needs a path check in Footer, which is a
  server component (that means usePathname in a client wrapper or a body class) and new copy. This was the original
  behaviour before the restyle as well. The `footer-cta` hook now exists, so a quote layout can hide it with one CSS rule.
- **CouponDropDown overlapping the catalog hero on mobile (catalog): left for the owner.** It is not a shared-kit file. Hiding the
  employee-pricing entry point on phones is a business/feature decision, not styling.
- **AccessibilityControls offsets (quote, info, blog x2): not changed.** The widget is chrome and also appears on the homepage,
  so a smaller footprint or a new inset would change the homepage. On the quote page, the configurator bar is 77px tall
  (p-3 + 52px buttons + border) and the widget sits at bottom 5.9rem (94px) at ≤768px, so the CSS leaves a 17px gap. I
  could not reproduce the overlap without a browser. If it happens with the panel open or on iOS safe areas, a scoped rule
  `body:has(.quote-web) .accessibility-widget { bottom: … }` in globals.css would leave every other page alone.
- **app/api/gallery/route.ts label, ordering and pagination (info): rejected for this pass.** It is API logic and data, not design.
- **Legal Prose in the kit (legal, optional): deferred.** Legal is the only consumer. Promote it when a second group needs long-form text.

## Local stand-ins that can now be retired (not done; page files)

- `components/pages/industry/IndustryProductCard.tsx` maps to `ProductCard` with `image={{ frame: 'square', fit: 'contain' }}`,
  `titleSize="step"`, `details` and `price`. One difference: it uses `FallbackImage` (placeholder on 404), and `ProductPhoto` does
  not. Keep it while catalog images can be missing.
- `components/pages/seo-landing/SkuCard.tsx` maps to the same ProductCard options (`meta={sku}`).

## Type check

`NODE_OPTIONS=--max-old-space-size=900 nice -n 10 npx tsc --noEmit -p /root/bagco-redesign` exits 0 with no errors, both
before this pass (baseline) and after it. The only error during the pass was my own duplicate `frame` identifier in ProductPhoto,
which is fixed. ESLint is clean on every file touched.

## Files touched

components/ui: Callout, FactsBand, PageHero, Steps, Card, ProductCard, ProductPhoto, index.ts, README.md. New: DataTable,
CheckList, Alert, StatCard, HeroImage, Lightbox.
app/globals.css (`.display-value`, `.font-stretch-display`, `.summary-plain`).
components/Footer.tsx (`footer-cta` class), app/partners/dropship/layout.tsx (selector).
components/pages/seo-landing/StatCard.tsx and HeroPhoto.tsx (now re-exports).
app/industries/pharmacies/page.tsx and app/industries/smoke-shops/page.tsx (`titleSize="section"`), app/distributors/page.tsx (`summary-plain`).
