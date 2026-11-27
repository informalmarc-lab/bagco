# Industry group: redesign notes

Files restyled: app/dispensaries/page.tsx, app/industries/page.tsx, app/industries/pharmacies/page.tsx,
app/industries/smoke-shops/page.tsx, app/industries/retail/page.tsx, app/distributors/page.tsx,
app/partners/dropship/layout.tsx, components/IndustryLandingPage.tsx (drives /industries/veterinary),
components/IndustrySolutionsSection.tsx, components/DistributorRequestForm.tsx, components/DropShipPartnerLanding.tsx.
Unchanged: app/industries/veterinary/page.tsx (data/props only; restyled via IndustryLandingPage), app/partners/dropship/page.tsx (metadata + noindex).
New: components/pages/industry/IndustryProductCard.tsx (catalog product link card: square white photo well with
`object-contain`, title + SKU, price, one arrow label; whole card is the link).

## Component change requests

- **PageHero: allow a smaller H1 for long titles.** `/industries/pharmacies` ("Pharmacy bag programs built for independent counters
  that need stock now and branded carry-out later.") and `/industries/smoke-shops` have very long H1s that we must keep word for word.
  At `size="page"` (60px, max 22ch) they wrap to 5 or 6 lines on desktop. Please add a `titleSize?: 'page' | 'band'` prop (or a
  `titleClassName`) so long-title pages can use a smaller H1.
- **ProductCard: add `fit?: 'cover' | 'contain'` and a square frame option.** Catalog images on the industry pages are square
  (823x823), and the smoke-shop/dispensary DS artwork is landscape. In the 3:5 `object-cover` ProductPhoto frame they crop badly. I made
  `components/pages/industry/IndustryProductCard.tsx` for now. If ProductCard gets these options, the local card can be dropped.
- **Callout: allow block children / a title.** Several pages had a CTA panel with a heading plus a paragraph. I put the heading text
  in `<strong>` inside the Callout `<p>`. A `title?` prop would be cleaner.
- **Footer CTA on /partners/dropship.** The layout's global CSS `body.dropship-partner-page footer .section-container > .rounded-3xl`
  no longer matches anything (Footer has no `.rounded-3xl`), so the footer's "See your price" band now shows on the partner page.
  I did not change the selector because it depends on Footer markup that another group owns. Owner or Footer agent: decide whether
  the partner page should hide it. If so, add a stable class (for example `footer-cta`) to that block in Footer.tsx and target it.
- **Global `details > summary` marker.** I hid the WebKit marker on the distributors pallet-pricing summary with an arbitrary variant.
  A shared utility in globals.css would be cleaner.

## Trimmed copy

- **/industries/smoke-shops product cards:** dropped the per-card `product.description` and `caseCount`. All six cards repeated almost
  the same text (audit: "Six product cards repeat almost the same description"). The case model ("1,000/case model…") and sizes are
  still stated once in the Program snapshot card, and each card still lists its sizes. The product data itself is untouched.
- **/industries/pharmacies hero:** three hero buttons became two. "View Custom Bag Options" (/catalog/custom) moved to the custom
  section's heading link, so its href is still on the page.
- **Pharmacy and smoke-shop CTA panels:** the "Contact CTA" placeholder kickers are gone. The panel heading and paragraph are kept
  inside a Callout. The duplicate catalog button in the smoke-shop panel went, since the section heading already links to the same
  URL. The Text button moved to the FAQ block; the Call button stayed in the Callout.
- **/distributors final panel:** the "Footer CTA" placeholder kicker is gone. The text and the /admin link are kept as a Callout.
- **IndustryLandingPage:** the "Ready to order from this wholesale bag program?" panel moved from after the FAQ into a Callout at the
  end of the sizes section. Wording is unchanged and it still links to `bottomCatalogHref`.
- **Dispensaries:** the separate "Need bags this week?" exit-bag guide paragraph is now a Callout (same words, same link) with
  "Get a price".
- **Drop ship page:** the hero's three paragraphs are now a lede plus a note (all words kept). Removed the decorative gold divider bars,
  and the "Scroll" mouse indicator. The per-word fade-in is now a short slide that only runs for motion-safe users, and the text is always visible.

## Judgment calls

- **CTA labels.** Every "Build a Quote" / "Get a Quote" pointing at /makeyourquote is now "Get a price" (README button rule). Title-case
  button labels are now sentence case ("View all pharmacy bags", "Browse smoke shop catalog", "Open filtered catalog view",
  "Request a pricing sheet", "Request a quote"). Headings and the H1s are unchanged.
- **Hero chips** ("3 stocked families", "15 stocked designs", "Starting at … / case") were white pills that disappeared inside
  `.page-hero`. They are now the PageHero `note` line, separated by middots.
- **IndustryLandingPage badges** (veterinary) were unreadable white-on-white. They now show as a checklist card in the hero aside.
  Wording is unchanged, but they are now visible, so see the hard-rule notes below. The owner should confirm them.
- **Product cards:** one action per card (the whole card links). Stock cards go to the product overview page ("See sizes and prices"
  or "View product"). The pharmacy custom cards go to /makeyourquote ("Get a price"), as their old buttons did. On /industries/retail the
  card now links to the product page (/catalog/retail-bags/{slug}). That was the old image link; the old button went to /catalog/retail-bags.
  The callout below the cards still links to /catalog/retail-bags.
- **Dispensaries stock cards** use `object-contain` instead of `object-cover`, so the landscape cannabis artwork is not cropped.
- **/industries/retail Callout copy** is new and minimal: "Compare stocked retail bag variants in the full retail catalog, or get a price
  for printed paper bags." It was added so the last section ends with a /makeyourquote Callout, per the page recipe. Remove it if you
  don't want any new copy.
- **/distributors:** added a "Get a price" (/makeyourquote) secondary button to the hero. The audit noted the page had no /makeyourquote
  CTA. Added one real product photo (/catalog/pharmacy/gs/GS-22-FRONT.webp, the page's OG image) to the featured Rx card. The
  "Why Source Domestic?" panel (green-to-brown gradient) is now a `Section tone="green"` band with `bg-brand-deep` cards. The pricing table
  keeps the `<details>` toggle. It now has a hairline table with a cream header, row headers (`th scope="row"`), an sr-only caption, and
  `overflow-x-auto`. All values are unchanged.
- **/partners/dropship (noindex, own header kept):**
  - The hero is now a PageHero, so the page finally has an `<h1>` (the "You Sell. We Ship…" headline; the text is unchanged).
  - The scroll-reveal hooks and state are kept, but content never starts at `opacity-0`. The reveal is only a short `motion-safe`
    slide, so the page reads without JS and with reduced motion.
  - I removed the `hasScrolled` scroll listener and the bouncing "Scroll" indicator. They were decorative only and ignored reduced
    motion (audit a11y item).
  - Removed the infinite `animate-[pulse]` on the CTA panel.
  - The FAQ is now a FaqAccordion. There was no FAQ JSON-LD before and none was added.
  - The layout's custom header now uses the site wordmark (bag icon + "Bag Supply Co", ink on white) instead of the gold "BS" badge.
    The chrome-hiding effect and CSS are unchanged.
  - The "Download Partner Application" link is a plain `<a>` (API route), as before.
- **IndustrySolutionsSection:** pill tabs are now a homepage-style segmented control (`rounded-md`, `bg-brand` when selected), with
  `aria-controls` and a polite live region on the panel. The bullet dot changed from accent to brand. State and handlers are unchanged.
- **DistributorRequestForm:** styling only. Inputs are 48px with token borders and a visible focus outline. The spinner gets
  `motion-reduce:animate-none`, and the error text uses `text-error`. Fields, names, honeypot, validation, POST /api/distributors and
  the mailto fallback are unchanged.

## Hard-rule / data observations

- **Lead-time and cutoff conflicts (copy kept, owner to resolve):**
  - IndustrySolutionsSection says "Stock: same day before 1 PM ET · Custom print: 3–4 weeks after proof" on every panel.
  - The IndustryLandingPage default badges say "Generic Same Day (Before 1 PM ET)" and "Custom 3-4 Weeks".
  - /distributors says "Same-day shipping on stock orders placed before 1PM ET".
  - The drop ship page says "3–4 Weeks" for custom.
  - The verified trust fact is "Blank stock bags ship same day if ordered before **2pm ET**", and the homepage FAQ says 2 to 3 weeks after proof.
- **"Net 30 Available"** appears in the IndustryLandingPage badges (now visible on /industries/veterinary) and in /distributors
  ("Net 30 available for qualified accounts"). This is not a verified trust fact; the owner should confirm it.
- **Shipping claims:**
  - /distributors says "Free shipping on 8+ cases"; the verified fact is "No freight charge on 8+ cases (fuel surcharge only)".
  - /industries/retail says "Free shipping on 2+ cases" (hero note). That conflicts with the 8+ case rule unless it is a retail-catalog-specific offer.
- **Minimums:**
  - "No minimums" / "no minimums" appears on /distributors (stock), the drop ship page ("No contracts. No minimums."), and in
    pillar 3 ("No Minimums. No Pressure.").
  - "Low minimums on custom" also appears on /distributors.
  - These conflict with "4 cases per size" for custom.
- **Drop ship page unverified claims:**
  - "Trusted by … retailers across 40+ states"
  - "up and running within 48 hours"
  - "We've shipped for pharmacies across the Southeast, dispensaries from coast to coast…"
  - "100% Blind"
  - Kept, but not in trustFacts.ts.
- **Events / wineries** (drop ship page: "Wineries & Breweries", "Event Companies", "event production companies") were kept as
  instructed. Noted here.
- **Dispensaries:** SizeLineup shows #25 at a 6,000 minimum. The audit notes that 8,000 bags price lower than 6,000 in the data.
  Shared component, not changed.
- **Hard-coded price:** `money(43.4)` on /industries/smoke-shops is unchanged.
- **$75 setup fee:** on /distributors (aside and product card) and the drop ship page (pillar 4), unchanged.
- **Distributor pallet pricing table:** unchanged.
- No "Cardinal", no PMB address, and no cart/checkout/buy-now language in any file of this group. "Checkout" here only means the
  store counter.
- **/partners/dropship names a person** (Marc Castella) with a direct email and phone. This is existing copy and was kept.

## Social proof TODOs

- `components/DropShipPartnerLanding.tsx`, "A supplier worth trusting." section has a
  `TODO(social-proof)` comment. Partner testimonials or reseller logos would fit there once the owner supplies real ones. For now it shows
  `TrustList` (since1955, blindDropship, proofFirst, freight).
- /distributors "Why partner" and /industries/* pages have no testimonials. None were invented.

## Guard findings

Independent check of commit bf5df6b against 04bcb1f (read-only git; ESLint on all group files is clean after fixes).

Verified OK:
- metadata / buildPageMetadata / buildMetaWithCanonical: untouched in every file (no diff hunk touches them).
- StructuredData: every call and its data unchanged (buildFaqJsonLd on pharmacies/smoke-shops/retail/IndustryLandingPage,
  buildDistributorServiceJsonLd on /distributors). The old seo/FaqSection emitted no JSON-LD, so switching to ui/FaqSection
  neither drops nor duplicates schema. app/industries/veterinary/page.tsx and app/partners/dropship/page.tsx have no diff.
- Numbers: token diff of every digit-bearing literal shows no price, size, case count, minimum, $75 fee, zone/FSC %, lead time
  or pallet-table value removed or changed (only classNames/sizes attrs and heading tags differ). Pallet table rows unchanged.
- hrefs: every old target still present on its page. New: /makeyourquote on /distributors hero, the GS-22 photo, a
  mailto:dropship@ button in the drop ship hero. No cart/checkout/buy-now.
- H1: exactly one per page via PageHero, text identical. /partners/dropship previously had none; its headline is now the H1.
- Visible copy: script check of every 3+ word string; only button label casing and the logged trims differ.
- Forms: DistributorRequestForm diff is className-only (+ motion-reduce on spinner, text-error); fields, handlers, honeypot,
  POST endpoint, mailto fallback unchanged. IndustrySolutionsSection state unchanged (aria-controls/aria-live added).
- No "Cardinal", no PMB address, no invented testimonials/stats/logos, no hex colors or legacy aliases in rewritten markup.
- Imports/props checked against component source (PageHero, Section, SectionHeading, Callout, ProductCard, Steps, FaqSection,
  FaqAccordion, SpecList, TrustList keys, Eyebrow tones, Heading sizes, token classes in tailwind.config.js).

Fixed:
1. **DropShipPartnerLanding: restored the removed client logic.** The restyle deleted the `hasScrolled` state and its
   scroll listener effect (brief: do not change state/effects/handlers). Restored verbatim, plus the "Scroll" cue it drives,
   rebuilt to be safe: aria-hidden, desktop only (lg) inside the hero's bottom padding so it cannot overlap copy, white on the
   green hero (ink under high-contrast mode), and it only bounces for motion-safe users (also off under
   `html.a11y-reduce-motion`). Owner may still choose to drop it; that is a logic change for the owner to approve.
2. **/industries/smoke-shops: restored `product.caseCount` on the product cards** (as a detail line above the sizes).
   Dropping a data-driven case quantity is a hard-rule risk even though all six read "1,000/case" today. The repeated
   `product.description` trim stays (verified in data/catalogProducts.json: six identical sentences except the design number).
3. **/dispensaries print-color grid:** added the `grid-cols-1` base (mobile overflow safety).

Not logged by the restyle, now noted (trims kept, they duplicate the section headings):
- /distributors section kickers removed: "What We Carry", "Order Volume", "Wholesale Pricing", "Why Partner With Us",
  "How It Works", "Request Pricing".
- Card actions that changed target while the old target stays on the page: /industries/pharmacies stock cards now link to
  the product page (old button: /makeyourquote); /industries/retail cards link to the product page (old button:
  /catalog/retail-bags).

Left for the owner:
- /industries/retail Callout sentence is new copy and says "printed paper bags" while the retail catalog items are
  "Thank You" T-shirt bags. Accurate for the quote tool, but owner should approve or remove it.
- Footer CTA band now shows on /partners/dropship (layout's hide selector no longer matches Footer markup); see requests above.
