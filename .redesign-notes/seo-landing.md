# SEO landing group: redesign notes

Restyled templates: components/seo/IndustryHubPage.tsx (/dispensary-bags, /pharmacy-bags, /veterinary-bags, /smoke-shop-bags),
components/seo/IndustryCityPage.tsx (all four /[industry]-bags/[city] routes), components/seo/CityHubPage.tsx (/local/[city]),
components/seo/FaqSection.tsx, components/SeoLandingPage.tsx (4 landing pages).
Page files changed: the 4 landing pages (added `image` and `trustFacts` props only). The 8 industry route files and
app/local/[city]/page.tsx are unchanged (metadata, generateStaticParams, dynamicParams untouched; restyled via templates).
New (components/pages/seo-landing/): HeroPhoto.tsx (fixed-aspect hero image), SkuCard.tsx (catalog bag link card, square
object-contain photo well), StatCard.tsx (label / display value / muted detail card).

Pattern on every page: PageHero (H1 text unchanged, lede, "Get a price" + "Text (704) 862-9256", bag photo aside) -> cream
at-a-glance StatCards (+ TrustList) -> white section (SKU cards / industry cards / "Talk to Our Team") -> cream section (markets
or FAQ) ending in a Callout to /makeyourquote. No page-level CTA band (Footer has it).

## Component change requests

- **ProductCard `fit="contain"` + square frame** (same as industry group's request). SkuCard exists only because catalog renders
  are square and DS artwork is landscape. If ProductCard gains it, SkuCard can go (it also needs a `price` line).
- **A shared StatCard / "at a glance" card.** Hub, city, local pages (and IndustryLandingPage) all have the "label / value / detail"
  card. StatCard uses `style={{ fontStretch: '78%' }}` to get the display face on a `<p>`; a `Heading`-like `Display` text
  component or a `.display-value` utility would avoid the inline style.
- **Callout: block children / multiple actions.** I pass a `<div class="flex gap-3">` with two Buttons as `action`; fine, but an
  `actions` slot would be tidier.
- **PageHero aside image:** a shared `HeroImage` (fixed-aspect, priority, sizes) would replace HeroPhoto here and similar local
  wrappers in other groups.

## Trimmed copy

- Hero kickers removed: "Industry Program" (hubs), "City + Industry Program" (city pages), "Local Program Snapshot" (/local),
  "Specialized Resource" (landing pages). They carried no information (audit: off-brand); homepage has no hero eyebrow.
- City pages: the two closing `btn-secondary` buttons are now ArrowLinks ("View {label} hub", "Explore {city} market page"),
  same text and hrefs.
- Nothing else removed. All stat cards, the competitor card, compliance note, FAQ Q&As, city links with counts and related links kept.

## Judgment calls

- "Build a Quote" -> "Get a price" (README button rule); "Contact Team" button -> "Contact team" (sentence case), still /contact.
  Headings like "Talk to Our Team" kept verbatim.
- SKU tables replaced by SkuCards with the product image, SKU, name, the same price range string ("$x - $y per case") and, on city
  pages, the same "Common sizes" values. Each card now links to the product overview (`getCatalogOverviewPath`, an existing route).
  New links added (existing URLs): hub "SKU highlights" heading link to `getIndustryCatalogHref(...)`; Breadcrumbs on city pages
  (Industry hub / City), no BreadcrumbList JSON-LD added.
- The Callout sentence on hubs, city pages and /local reuses the existing SeoLandingPage sentence "Share your bag size, quantity,
  color count, and timeline to receive production options." (no new copy).
- City-page FAQ is now the shared native `<details>` accordion via components/seo/FaqSection (two-column homepage FAQ layout).
  It emitted no FAQ JSON-LD before and emits none now. The inline LocalBusiness/Product `<script type="application/ld+json">` is
  byte-identical (diffed against HEAD).
- Small fix: the "How many ... locations are nearby?" answer used to render "NAICS 446110establishments" (JSX dropped the space
  at a line break). It now has the space.
- seo/FaqSection: `intro` is now optional and it accepts `tone` + `children`. It was not imported anywhere else (grep), so no other page changes.
- Hero images: hubs and city pages use the first industry product render (object-contain on white, alt from getCatalogProductAlt);
  /local and three landing pages use real photos from /public/catalog/college (alts copied from components/home/PhotoStrip.tsx);
  /pharmacy-paper-bags-wholesale uses the GS stock render. Only hero images are `priority`; card images lazy-load.
- TrustList added (true facts only): hubs (pharmacy/vet also get the "700 NJ and 500 NY pharmacies and vet clinics" fact; dispensary
  and smoke-shop do not), /local, and next to "Talk to Our Team" on landing pages. I left out `sameDayStock` ("before 2pm ET") on hub
  pages because the hub copy says "before 1 PM ET" and the two would sit side by side.

## Hard-rule / data observations

- No "Cardinal", no PMB address, no cart/checkout language in these files. JSON-LD address is 912 Houston Drive (unchanged).
- **Lead-time conflicts (kept, owner to decide):** hub stat "Same-day or 3-4 weeks" / "Stock before 1 PM ET, custom after proof."
  vs homepage "2 to 3 weeks" and trustFacts "before 2pm ET"; /custom-pharmacy-paper-bags "3 to 4 week lead times".
- **Delivery wording (lib/seo/delivery.ts, not mine):** "Same-day pickup or 1-2 business day freight", "Same-day pickup available
  (within 100 miles)" and the FAQ answer about same-day pickup staging in Monroe should be verified.
- "Low minimum..." bullets on three landing pages are vague vs the stated minimums (kept).
- "Same-day shipping on select stock programs" (/pharmacy-paper-bags-wholesale) kept.
- City pages still show the "Wholesale alternatives" competitor count (CBP data). Not customer-facing; owner may want it removed
  (I kept it; wording unchanged). "NAICS" / "CBP" jargon also kept in ledes and FAQ.
- Smoke-shop products are named "Dispensary Bag Design #NN" (data, unchanged).
- Dispensary hub/city pages: only one dispensary SKU exists, so the SKU grid shows one card.

## Social proof TODOs

- None added. These pages have no testimonials or reviews; if the owner wants local proof on city pages (e.g. a real customer in
  that state), it needs real, approved content first.

## Guard findings

Independent check of the seo-landing diff against 04bcb1f (read-only git; eslint run on the group's files only, and it is clean).

Verified, no violation found:
- The 9 route files (4 industry hubs, 4 `[city]` routes, `app/local/[city]/page.tsx`) have no diff, so metadata, generateMetadata, generateStaticParams, dynamicParams and notFound logic are untouched. The 4 landing page files only gained `image` and `trustFacts` props. Their metadata is unchanged.
- IndustryCityPage: the LocalBusiness/Product `<script type="application/ld+json">` and its `schema` object fall outside every diff hunk, so they are unchanged. FaqSection (seo) still emits no JSON-LD, and only IndustryCityPage imports it.
- Numbers and prices: `money(startingPrice)`, the price-range math, "Same-day or 3-4 weeks", "1 PM ET", "2020 Census", "per 1k", NAICS, CBP counts, competitor count, `sizeOptions.slice(0, 3)` and `recommendedSizes` are all present and unchanged. No $75 fee, case-quantity or minimum strings were in these files.
- Hrefs: every old target is still there (/makeyourquote, /contact, /{industry}/{city}, /{industry}, /local/{city}, the related links, the industry-card hrefs). New links: sms: text button, catalog overview paths on SKU cards, industry catalog link. No cart or buy-now links.
- H1: one per page, via PageHero, with the same text as before.
- Found no Cardinal, no PMB address, no hex colours, no legacy alias classes, no invented social proof. Trust facts come only from TrustList keys. customersServed (pharmacies and vet clinics) appears only on the pharmacy and vet hubs and the pharmacy landing pages.
- Imports resolve. Prop names match the components/ui sources (PageHero, Section, SectionHeading, Callout, Card as="li"/href, Button, ArrowLink/ArrowLabel, Breadcrumbs, FaqAccordion, TrustList, Heading size "card"/"step"). All hero and landing images exist in /public.
- Mobile: no tables are left. Every grid has a grid-cols-1 base or is a flex-wrap. Text cells use min-w-0 and break-words. The only fixed sizes are max-w caps on images.

Fixed:
- "Contact Team" had been re-cased to "Contact team" (IndustryHubPage, CityHubPage, SeoLandingPage). Restored to the original wording.
- CityHubPage industry card title was a raw `<h3 className="text-2xl text-ink">`, which did not get the display face. It now uses the shared `<Heading level={3} size="card">`. Same text, same level.

Left as is (accepted, already logged above):
- The kicker labels were removed, "Build a Quote" became "Get a price", and the closing Callout reuses the existing "Share your bag size..." sentence.
- Concern: next.config has `images.unoptimized: true`, so the hero JPGs (about 0.6 to 1 MB, loaded with `priority`) are served full size. The homepage PhotoStrip already does the same, so this is not new to this group.
