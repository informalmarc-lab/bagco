# Decisions log

This file records the judgment calls made during the sitewide redesign (branch `redesign/sitewide-match-home`) and every item that needs the owner's input. The redesign only changes look and layout. **No price, product data, policy wording, URL or meta tag is changed without the owner's approval**; anything that looks wrong is logged here instead of fixed.

Status key: **OPEN** = needs owner input · **DONE** = decided, no action needed · **LOGGED** = noted, no change planned.

Agents append to the matching section below. Each entry keeps `file:line` and the exact quote. Shared-component change requests from page agents go under "Judgment calls → Shared-component change requests".

---

## Cardinal mentions

- **DONE — none found.** `grep -riIl cardinal` over `app components lib data public` (admin excluded) returned 0 matches in all six group audits (catalog, industry, quote, info, blog, legal). The verification pass re-runs this check after the restyle.

## Removed-product pages/links (Mylar, labels, cigar, events)

- **DONE — no Mylar or cigar pages or links** in any group.
- **OPEN — labels:** `components/CatalogExplorerClient.tsx:83` — "Exit bags, labels, and compliant packaging paths." No labels product exists. Remove "labels"?
- **OPEN — events (drop ship page, noindex):**
  - `components/DropShipPartnerLanding.tsx:129` — "Event Companies" (industry chip)
  - `components/DropShipPartnerLanding.tsx:274-275` — "drop ship programs for pharmacies, dispensaries, veterinary clinics, wineries, event companies, and retailers"
  - `components/DropShipPartnerLanding.tsx:547` — "event production companies, and boutique retailers"
  - `components/DropShipPartnerLanding.tsx:634` — "Serving pharmacies, dispensaries, vet clinics, wineries, event companies, and retailers nationwide"
- **LOGGED — not a product:** `components/DropShipPartnerLanding.tsx:319` — "Blind labels on every box" (shipping labels).
- **LOGGED (critic re-grep) — not a product:** `lib/seo/compliance.ts:5` — "We size pharmacy bags to fit required prescription labels, auxiliary warnings…"; `lib/seo/compliance.ts:9` — "accommodate medication labels, dosing instructions, and client handouts" (city pages; refers to prescription labels, not a labels product).
- **LOGGED (critic re-grep) — data only, not rendered:** `data/seo/industryCounts.json:17` and per-city rows — `"event-company"` NAICS counts. `lib/seo/industries.ts` defines no event industry, so no event page or text is rendered from it.

- **Critic re-grep (completeness check):** `grep -rniI` for cardinal, mylar, "6120 Old Monroe", PMB, "add to cart", checkout, "buy now", cigar, label, event over `app components lib data public` (node_modules, .next, images, admin, api excluded). Cardinal/Mylar/cigar/PMB/6120 Old Monroe/add to cart/buy now: 0 matches. Skipped as false positives: `aria-label`, `<label>`/`htmlFor`, `label:`/`.label`/`*Label` props and variables, `pointer-events`, event handlers/`CustomEvent` (e.g. `lib/makeYourQuote/analytics.ts:4`). Every other hit is already logged above or added below.

## PMB address

- **DONE — none found.** No "6120 Old Monroe" or "PMB" in `app components lib data public`. The address everywhere (footer, JSON-LD) is `components/siteConfig.ts:7` "912 Houston Drive, Monroe, NC 28110".

## Cart/buy-now

- **DONE — no cart, checkout, buy-now or add-to-cart flow.** Every CTA goes to `/makeyourquote` (quote request posted to `/api/makeyourquote`), a size page or `/contact`. "checkout" appears only as copy about store counters (e.g. `app/catalog/retail-bags/page.tsx:28` "Wholesale Retail Checkout Bags", `app/blog/dispensary-exit-bag-requirements/page.tsx:23` "after checkout").
- **OPEN:** `app/terms/page.tsx:100` — "standard shipping rates, which will be displayed at checkout or included in your quote". The site has no checkout. Legal copy; owner to decide whether to reword.
- **LOGGED (critic re-grep, not public UI):** `public/robots.txt:6` — "Disallow: /checkout" (no such route exists; harmless, robots.txt not changed). `data/catalogProducts.json:756` / `public/feed.xml:226-322` — "BAGS ADD A SPLASH TO YOUR CHECKOUT!" (store-counter copy, not a cart).
- **LOGGED (chrome):** `components/CouponDropDown.tsx:167` — floating "Get Employee Pricing" button on `/catalog/**` and `/products`. Not a cart, but it overlaps hero content on mobile (catalog_custom-mob screenshot). Chrome change request only.

## Suspicious data (prices, lead times, freight wording)

### Lead time — OPEN: which is correct, "2 to 3 weeks" or "3–4 weeks"?
Homepage `app/page.tsx:75`: "Most orders ship 2 to 3 weeks after you approve the proof." Everywhere else says 3–4 weeks or "about 4 weeks":
- `components/CatalogExplorerClient.tsx:497` — "3-4 weeks after proof"
- `lib/catalogProducts.ts:235` — "Custom print lead time: 3-4 weeks after proof approval"; `:240` — "Custom: 3-4 weeks"
- `app/catalog/custom/page.tsx:16` — "Lead time is about 4 weeks after you approve the proof."
- `lib/customCatalogContent.ts:29` — "Standard lead time is about 4 weeks after proof approval"; `:78` — "{ value: 'About 4 weeks', label: 'After you approve the proof' }"
- `lib/makeYourQuote/calculate.ts:43` — "Custom printed paper bags typically ship in 3-4 weeks after artwork approval."
- `components/IndustryLandingPage.tsx:51-53` — "Generic Same Day (Before 1 PM ET)", "Custom 3-4 Weeks", "Net 30 Available"
- `components/seo/IndustryHubPage.tsx:48` — "Same-day or 3-4 weeks"
- `components/IndustrySolutionsSection.tsx:32,50,68,78,86` — "Custom print: 3–4 weeks after proof"
- `app/custom-pharmacy-paper-bags/page.tsx:21` — "3 to 4 week lead times for most custom runs"
- `app/custom-printing/page.tsx:57` — "Most custom orders move on a 3-4 week production schedule after artwork approval."
- `app/blog/custom-bag-lead-times/page.tsx:17` — "stock in roughly 3 to 5 days and custom in roughly 3 to 4 weeks after approvals" (stock is "Same day" elsewhere)
- `app/terms/page.tsx:94` — "Custom-printed orders ship within 3–4 weeks from artwork approval."
- `components/DropShipPartnerLanding.tsx:114,141,164,206` — "3–4 weeks from artwork approval" / stat "3–4 Weeks"

### Freight / shipping wording — OPEN
Homepage `app/page.tsx:85`: "Orders of 8 cases or more have no freight charge, only a fuel surcharge based on your zone. Smaller orders ship UPS Ground at cost."
- `app/catalog/custom/page.tsx:15` — "Orders of 8 cases or more ship freight-free to commercial addresses. Smaller orders ship at standard UPS rates."
- `lib/customCatalogContent.ts:32` — "Free freight to commercial addresses on orders of 8 cases or more"; `:77` — "{ value: '8+ cases', label: 'Free freight to commercial addresses' }"
- `app/catalog/retail-bags/page.tsx:38`, `app/industries/retail/page.tsx:62` — "Free shipping on 2+ cases"; `lib/retailCatalog.ts:54` — "Order 2+ cases and get free shipping." (is the retail 2-case rule real?)
- `data/catalogProducts.json:289` — "Classic RX … is on sale for $110 with free shipping. #12-DS (7" x 10") pricing remains unchanged and is not free shipping." (card shows "from $45.00"); `:293` — "Classic RX (10" x 5" x 1") 1000 qty - FREE SHIPPING" (is this sale still running?)
- `app/distributors/page.tsx:141` — "Free shipping on 8+ cases"
- `components/DropShipPartnerLanding.tsx:170` — "8 Cases or More? Shipping's on Us." (body mentions FSC); FSC zones `:192-194` "Zones 2–3 5% / 4–6 7.5% / 7–8 10%"
- `app/terms/page.tsx:97-100` — "4.2 Free Shipping … Free standard shipping is available on qualifying orders of 8 or more cases" (no fuel surcharge mentioned)
- `app/shipping/page.tsx:13-15` — "Orders under 8 cases ship UPS Ground and freight is added to invoice." / "Orders at 8+ cases use Fuel Surcharge (FSC) only based on zone group." / "Large LTL orders use pallet-based Fuel Surcharge (FSC) and are confirmed after review." (substance matches; FSC defined twice at `:32` and `:35`)
- `lib/makeYourQuote/calculate.ts:85-90` — under 8 cases: "Shipping calculated after quote review" (vs "UPS Ground at cost")
- `app/pharmacy-paper-bags-wholesale/page.tsx:19` — "Same-day shipping on select stock programs"
- `lib/seo/delivery.ts:10-11`, `components/seo/IndustryCityPage.tsx:117,188` — "Same-day pickup" / "Orders picked before the daily cutoff can be staged for same-day pickup in Monroe, NC" (confirm pickup is offered)

### Minimums — OPEN
- `app/page.tsx:65` — "4 cases per size. For the #25 the minimum is 6,000 bags." The enforced rule is 4 cases (`components/MakeYourQuoteConfigurator.tsx:272`); #25 packs 1,000/case, so 4 cases = 4,000. It reads as consistent only because the #25 tier list starts at 6,000. #26 (also 1,000/case) offers 4,000.
- `app/catalog/custom/page.tsx:12` — "4-case minimum for each bag size." Custom #25 is 2,000/case (`data/catalogProducts.json:642`), so that is 8,000 bags.
- `data/catalogProducts.json:642` (custom #25 "2,000 per case" $133.08) vs `:42` (stock #25 "1,000 per case" $65.91) — case quantity differs by program.
- `components/DropShipPartnerLanding.tsx:100` — "We don't lock you into rigid order minimums"; `:287` — "No contracts. No minimums. No complexity."
- `app/distributors/page.tsx:19-20,25,247,293` — "no minimums" on stock white/kraft bags
- `app/custom-pharmacy-paper-bags/page.tsx:20`, `app/independent-pharmacy-packaging/page.tsx:20`, `app/made-in-usa-paper-bags/page.tsx:20` — "Low minimum…"
- `app/blog/dispensary-exit-bag-requirements/page.tsx:37-38` — "Mini-case ordering is useful for new stores…" / "mini-case for lower-turn or seasonal variants" (no mini-case product)

### Fees — OPEN: one wording for the $75 fee
- `components/home/SizeLineup.tsx:175` — "Add a one-time $75 plate per size."
- `app/catalog/custom/page.tsx:13` — "A one-time $75 art and plate fee covers your first order. It applies again only if the art changes."
- `lib/customCatalogContent.ts:30` — "$75 art and plate fee applies to initial orders and proof changes"
- `app/terms/page.tsx:121` — "A one-time custom artwork setup fee of $75 applies to all new customer custom print orders."
- `components/DropShipPartnerLanding.tsx:114` — "Setup fee is a one-time $75 for new accounts."
- `app/distributors/page.tsx:29,250` — "one-time $75 setup fee"
- `lib/makeYourQuote/calculate.ts:38-40` — calculator charges $75 (front) / $110 (front + back)
- 3-color surcharge: `app/page.tsx:51` "Full-color look. Adds 25% on smaller runs." and `SizeLineup.tsx:175` "3 colors adds 25% on smaller runs", but the calculator never prices by color count.
- `app/distributors/page.tsx:58,143,339` — "Up to 20% savings on pallet orders" (confirm)

### Prices — OPEN (data; not changed)
- `data/makeYourQuoteProducts.json` #25 — 6,000 @ $83.45/M = $500.70 vs 8,000 @ $62.28/M = $498.24. The larger run costs less in total; shown in the homepage and `/dispensaries` SizeLineup.
- `data/makeYourQuoteProducts.json` #14 — 6,000 @ $63.06/M = $378.36 vs 8,000 @ $47.11/M = $376.88. Same inversion.
- `data/makeYourQuoteProducts.json` #21/#22/#23/#12 — 9,000-tier total above the 12,000-tier total (#21 $363.24 vs $361.32; #22 $454.32 vs $453.24; #23 $446.22 vs $443.88; #12 $437.94 vs $435.96). The 9,000 tier is 3 cases and is disabled as below minimum (`MakeYourQuoteConfigurator.tsx:614`). Remove the dead tier?
- `data/makeYourQuoteProducts.json` #15 — 4,000/6,000/8,000/9,000 all $90.51/M (no volume break).
- Catalog audit read the homepage screenshot as "#25 6,000 bags $83.45 / 8,000 bags $91.84" per 1,000 (price going up). The JSON says $62.28 at 8,000. **Verification agent: re-check what SizeLineup actually renders.**
- `data/catalogProducts.json:38` — #23 3,000/case: GS 117.42, TY 117.41, FC1C 117.40, FC2C 117.39 (cent drift); also hard-coded at `components/catalog/PharmacyCatalogClient.tsx:14` "$117.41" and `:29` "$117.42".
- `data/catalogProducts.json` FC1C/FC2C — "#22 … 119.8", "#14 … 99.68": custom priced at or below stock ($119.81, $99.69).
- `lib/customCatalogContent.ts:16` — "Two ink colors for the same price as one." (FC2C 117.39 vs FC1C 117.40).
- `components/catalog/PharmacyCatalogClient.tsx:7-47`, `components/catalog/VeterinaryCatalogClient.tsx:18-46` — hard-coded size/price tables duplicating `data/catalogProducts.json` (drift risk).
- `app/industries/smoke-shops/page.tsx:95` — "From {money(43.4)} / case" (hard-coded; matches DS-* startingPrice today).
- `app/distributors/page.tsx:62-134` — hard-coded pallet table ("6lb Bag 6 x 3.5 x 11 $53 min 1,000", "Rx Bag 3.5 x 1.5 x 10 $78 min 3,000") inconsistent with homepage minimums (#25 6,000; #21 12,000) and `makeYourQuoteProducts` #25 $83.45 @ 6,000.
- `app/products/page.tsx:50` — "From {money(product.startingPrice)}/case" (per case) vs homepage per 1,000 bags.

### Product data — OPEN
- `app/distributors/page.tsx:22-25`, `components/DistributorRequestForm.tsx:17` — "Stock Kraft Paper Bags" / "kraft paper bags"; no kraft products in `data/catalogProducts.json`.
- `data/catalogProducts.json:26` — "come in a range of Eight Quantity/Size options" (9 sizes listed); `components/IndustrySolutionsSection.tsx:40` — "GS and TY stock designs … eight size options" (9 in data).
- `app/blog/rx-bag-sizes-chart/page.tsx:8,23-24,30,44,68`, `app/blog/page.tsx:25` — "Understand #6, #8, #10, #12, and #14 pharmacy bag sizes" (#6/#8 not sold; #10 not a pharmacy size).
- `app/blog/how-many-pharmacy-bags-per-case/page.tsx:23` — "sizes such as 5x2x10, 6x3.5x11, 7x4x13, and 10x5x15" (#26 is 6.5x4x13.5; no 10x5x15 bag).
- `components/CatalogExplorerClient.tsx:340-353` — "USA-Made Collection" / "Seasonal Collection" filters return 0 of 25 products. Hide them? (UI logic; not changed without approval.)

### Contact, brand and placeholder copy — OPEN
- `app/returns/page.tsx:26,62-63,106-107` — "support@bagsupplyco.com" vs `components/siteConfig.ts` "Marc.Castella@bagsupplyco.com". Which is correct?
- `app/terms/page.tsx:157` — "Notify BagSupplyCo within 5 business days of delivery … Marc.Castella@bagsupplyco.com" vs `app/returns/page.tsx:26` — "Contact us within 7 days of receiving your order … support@bagsupplyco.com". Claim window and email differ. Remedies differ too: `terms:174-176` "replacement shipment or a credit toward a future order" vs `returns:41` "Approved returns will be replaced or refunded at our discretion".
- `app/returns/page.tsx:7,10,21,56` — "BagSupplyCo" vs "Bag Supply Co" (`:7` is the meta title; not changed).
- `app/distributors/page.tsx:507` — visible placeholder "Footer CTA"; `app/industries/pharmacies/page.tsx:272`, `app/industries/smoke-shops/page.tsx:227` — visible placeholder "Contact CTA". (Proposed: page agents may hide or replace these placeholder kickers as a design fix, since they are scaffolding labels, not content. See judgment call (g).)
- `app/distributors/page.tsx:514-515` — public `<Link href="/admin">Log in to your account</Link>`. Keep?
- `app/blog/custom-bag-lead-times/page.tsx:6,73`, `app/blog/page.tsx:63` — "What to Expect in 2025"; `app/blog/dispensary-exit-bag-requirements/page.tsx:6,66` — "(2025 Guide)" and promises "by State" with no state data. Titles are meta; not changed.
- `app/blog/buying-direct-vs-distributor-pharmacy-bags/page.tsx` argues against distributors while `/distributors` runs a distributor program.
- `app/privacy-policy/page.tsx` — no mention of the analytics loaded in `app/layout.tsx` (Microsoft Clarity, visitor beacon). Owner/legal copy needed; not invented.

## Social proof TODOs

No fabricated reviews, testimonials, ratings, client logos or awards exist on the site, and none will be added. Items to confirm:
- **OPEN:** `components/DropShipPartnerLanding.tsx:281` — "Trusted by pharmacies, dispensaries, veterinary clinics, and retailers across 40+ states." Is "40+ states" verifiable?
- **OPEN:** `components/DropShipPartnerLanding.tsx:546-547` — "We've shipped for pharmacies across the Southeast, dispensaries from coast to coast, veterinary groups, event production companies…"
- **OPEN:** `components/DropShipPartnerLanding.tsx:598` — "Most partners are up and running within 48 hours" (vs `:154`, `:220` "within one business day").
- **LOGGED:** `components/DropShipPartnerLanding.tsx:145` — "100% Blind" stat.
- **OPEN:** `data/catalogProducts.json:691` — "FULL-CUSTOM, 2-COLOR, BAGS ARE OUR MOST POPULAR OPTION!"; `lib/customCatalogContent.ts:17` — "Our most ordered print."; `data/catalogProducts.json:26` — "our most popular item for many years". Confirm these popularity claims.
- **OPEN — client permission:** `components/catalog/VeterinaryCatalogClient.tsx:133` — the "Custom veterinary paper bag examples" gallery shows real client bags with names, addresses and phone numbers (`public/catalog/veterinary/vb1/a50ecf2ed2_IMG_0477_aef43c55.JPG` "Carolina Veterinary Specialists"; `public/catalog/veterinary/vb6/15b131caac_IMG_8482_7d1515c9.JPG` "Neffsville Veterinary Clinic", Lancaster PA, with the AAHA logo). Not fabricated. Does the owner have permission to show them?
- **LOGGED:** `components/seo/IndustryCityPage.tsx:122-126` — "Wholesale alternatives" competitor count card from CBP data (off-brand, not fabricated).
- **LOGGED:** `lib/customCatalogContent.ts:40` "We follow up within 24 hours of your quote request" vs `data/catalogProducts.json:626` "will be in touch with you in less than 24 hours".
- **TODO (future, owner-supplied only):** if the owner wants reviews or client logos, they must supply real ones with permission. No placeholder testimonials.

## Trimmed copy

Layout-only restyles may shorten visible UI chrome (button labels, section kickers, scaffolding headings) but must not change policy, price, product or meta text. Every trim is listed here as `file:line — "before" → "after"`.

- _(none yet — page agents append here)_

## Judgment calls

- **(a) DONE — separate worktree.** All work is done in a separate git worktree at `/root/bagco-redesign` on branch `redesign/sitewide-match-home`, branched from the live branch `site-redesign` @ `2d8c0da` (not `main`), because running `next build` inside `/var/www/bagco` would overwrite the `.next` folder the live pm2 process serves from.
- **(b) DONE — screenshots.** Screenshots go to `/root/bagco-redesign/redesign-screenshots/` (git-excluded via `.git/info/exclude`). Baseline "before" shots were taken from the live site.
- **(c) DONE — admin out of scope.** `app/admin/**` (and `components/admin/**`) is an internal portal and is out of scope. `app/api/**`, `app/sitemap.ts` and the text route handlers (`app/bags.txt`, `app/bags-prices.txt`, `app/s/[slug]`) have no UI and are also out of scope.
- **(d) DONE — route ownership where audits overlapped.** `/returns` → legal; `/gallery`, `/samples`, `/request-sample` → info; `/products` and `/products/[slug]` → catalog; `/partners/dropship` and `/local/[city]` → industry; `/custom-printing` → info; the four SEO landing pages and `/{industry}-bags/[city]` → industry.
- **(e) DONE — component ownership.** Components used only inside one group belong to that group (e.g. `RelatedIndustryLinks` and `FallbackImage` → catalog; `FaqSection`, `IndustryHubPage`, `IndustryCityPage`, `CityHubPage`, `SeoLandingPage`, `IndustryLandingPage`, `DropShipPartnerLanding` → industry; `BlogPostTemplate`, `NewsletterSignup` → blog, since grep shows only blog routes import them; `ContactForm`, `SampleRequestForm` → info). Owners may change their **styling** only; form submit logic, JSON-LD and data stay as they are. `FallbackImage` is also used by industry pages; the catalog agent owns it and industry logs requests.
- **(f) DONE (see (l)) — inner-page H1 scale.** Choose once between the `.page-hero .heading-display` clamp (max 4rem) and the homepage H1 scale (up to 4.75rem) for `PageHero`. Proposed: use the `.heading-display` clamp on inner pages so long SEO H1s don't wrap to 4+ lines; the homepage keeps its larger H1.
- **(g) PROPOSED — placeholder kickers.** "Contact CTA" and "Footer CTA" are scaffolding text that leaked into the UI. Proposed: page agents may remove them as part of the restyle and log the change under Trimmed copy. Owner may veto.
- **(h) DONE — `.reveal` and screenshots.** `.reveal` leaves off-screen elements at `opacity:0` in full-page captures. Verification captures emulate `prefers-reduced-motion: reduce` (or scroll first), so blank cards in screenshots are not counted as regressions.
- **(i) DONE — 404 page.** `app/not-found.tsx` does not exist. The legal agent may add one; it does not change any existing URL or meta.
- **(j) DONE — dead code.** `components/AppleStory.tsx`, `components/LeadDock.tsx`, `components/GenericQuoteTool.tsx`, `components/QuickQuoteForm.tsx` are imported nowhere. Left in place (skip); deletion is outside the restyle.
- **(k) DONE — build discipline.** The VPS has 2 GB RAM. Only one `next build` or dev/test server runs at a time; page agents do not build. One final build and verification pass runs at the end.
- **(l) DONE — inner-page H1 scale (design-system step).** `Heading size="page"` (used by `PageHero`): 40px → `sm` 48px → `lg` 60px (`text-[2.5rem] sm:text-5xl lg:text-[3.75rem]`), leading 0.96, tracking -0.02em, `max-w-[22ch]`. Between the old `.page-hero .heading-display` clamp (max 4rem/64px) and the homepage H1 (max 4.75rem/76px): long SEO H1s stay at 2–3 lines on desktop, and only the homepage gets the 76px hero size (`size="hero"`).
- **(m) DONE — 375px horizontal scroll on the homepage hero.** Cause: `components/home/InkBag.tsx` swatch `<fieldset>`. Browsers give fieldsets `min-inline-size: min-content`, so the 8 swatch buttons (8×36px + 7×4px gap = 316px) plus the card's `px-6` and border (50px) set a 366px minimum on the InkBag card. The hero grid has no explicit column template, so its implicit `auto` column grew to 366px instead of the 343px available at 375px (16px gutters), and every hero element (H1, toggle row, lede, card) ended at x=382. Fix: `max-[389px]:min-w-0` on the fieldset, so below 390px the swatch buttons may shrink (to ~33px; the 28px circles are unchanged). Scoped to <390px so nothing changes at 390px and up. Note: at 390–397px the hero column is still 366px and runs up to 8px into the right gutter (no horizontal scroll); widening the scope to `max-sm:` would also even out that gutter, at the cost of a ≤8px change at 390–397px. Owner/verifier can decide.
  - **Update (main session, after the build check):** the fieldset fix alone did not remove the scroll (375px screenshot still showed hscroll; hero elements still ended at x=382). The real limit was the hero grid's implicit `auto` column. Replaced with `grid-cols-1` on the hero grid in `components/home/AudienceHome.tsx` (column becomes `minmax(0,1fr)`) plus an unconditional `min-w-0` on the fieldset. This also evens out the 390–397px gutter. No change at 398px and up (column there is wider than the content minimum). Re-verified in the final build.
- **(n) DONE — tokens.** Design tokens live once, as `--bsc-*` CSS variables on `:root` in `app/globals.css`, exposed in `tailwind.config.js` as `text-ink` (legacy alias, same value), `text-body`, `text-muted-text`, `border-line`/`divide-line`, `border-line-strong`, `bg-brand`/`text-brand`, `bg-brand-deep`, `bg-surface`/`bg-surface-cream`/`bg-surface-dark`, `bg-tint*`, `text-error`, `shadow-card-hover`/`shadow-menu`/`shadow-hero-button`, `rounded-card`/`rounded-panel`/`rounded-button`, `max-w-container`. Legacy names (`brand-50…900`, `accent-*`, `kraft-*`, `cream`, `ink`, `muted`, `font-serif`) keep their values. The color name `muted-text` (fixed #5F5F5A) is different from the existing `.muted-text` utility class and the `muted` color (both follow `--muted-rgb`, #3D3D39, flipping inside `.page-hero`); README spells this out.
- **(o) DONE — homepage refactor uses token classes.** Homepage hex classes were replaced with token classes that compute to identical values (e.g. `text-[#1E4D2B]` → `text-brand` = `var(--bsc-green)` = #1E4D2B), and inline `fontStretch`/`color: #FFFFFF` styles were kept exactly. DOM structure is unchanged except: (1) the homepage link cards gained `motion-reduce:transition-none` on their border/shadow hover (only matters with reduced motion turned on); (2) text nodes such as "6,000 bags" are now built in one expression (same rendered text). The `.btn-*` buttons keep relying on the global `:focus-visible` ring as before (no new focus classes, so no focus-ring change).
- **(p) DONE — shared CSS fixes applied (globals.css, end of file).** Scoped to `.page-hero`, green-gradient panels and the new `bg-brand`/`bg-brand-deep` classes, none of which the homepage uses: green text classes inside `.page-hero` map to white (green again inside light cards/`.on-light`/`.bg-white`; black in high contrast); white surfaces (`.bg-white`) inside `.page-hero` get light-section ink/muted/button/kicker variables back (fixes the invisible white chips); `.btn-quiet` on the hero becomes a white outline button; `.page-hero.overflow-hidden` now clips only sideways (`overflow-x: clip`) so the serrated edge shows; `.btn-primary` flips to white on `bg-[linear-gradient(135deg,#1E4D2B…)]` panels. **Exception:** `.mobile-sticky-cta` border changed from legacy gold to `var(--bsc-line)` (#E3E3DE). That bar is chrome and also shows on the homepage at ≤768px after scrolling, so this one fix is visible on the homepage's mobile sticky bar (a hairline colour only).
- **(q) DONE — chrome check.** `components/SiteChrome.tsx` renders the top trust bar, `Navbar`, `CouponDropDown`, `AccessibilityControls`, `MobileCtaBar` and `Footer` around every non-`/admin` page; no page imports its own Navbar/Footer. One existing exception, not changed: `/partners/dropship` (noindex) — `app/partners/dropship/layout.tsx` hides the site Navbar (`body > header.print-hide`) and the mobile CTA bar and renders its own gold "BS" header; its footer-CTA hiding selector no longer matches (already logged below). Left for the industry/dropship owner.
- **(r) DONE — price helpers not moved.** The audit suggested moving `priceAtMinimum`/`priceBands` to `lib/pricing/bands.ts`. Not done in this step to keep price logic byte-for-byte untouched; `PriceTable` takes ready-made `bands`. Can move later unchanged if a catalog page needs it.
- **(s) DONE — Callout instead of CtaBand.** The Footer already renders the closing green CTA band on every page, so there is no page-level CtaBand component; `Callout` (inline white CTA row) is the in-page CTA. Documented in `components/ui/README.md` and in `Callout.tsx`.
- **(t) DONE — `next lint` cannot load here.** `next lint` loads `next.config.js`, which throws without `BAGCO_ADMIN_PASSWORD` (env files are off-limits), so lint was run as `npx eslint` with the same `.eslintrc.json` on the changed files. `tsc --noEmit` passes.
- **(u) DONE — homepage Google reviews (Step 3).** The owner supplied two real Google reviews via chat (Jonathan S / Eugene OG, Eugene OR, Sep 2026; Robert Souders / Elevated Herb, Oct 2026). The earlier Google Places API plan was replaced by a static file per the owner's follow-up: reviews live in `data/reviews.json`, so no `GOOGLE_PLACES_API_KEY` / `GOOGLE_PLACE_ID` (or any env var) is needed. `components/home/GoogleReviews.tsx` (server) renders them in `app/page.tsx` right before the FAQ. Calls made:
  - **Adding reviews:** append an object to `data/reviews.json` with the same keys (`name`, `business`, `location` — `""` hides it, `rating`, `text`, `date` as `YYYY-MM`, `source`). Copy `text` verbatim from Google; never edit, shorten or paraphrase. Only reviews with `rating >= 4` and non-empty text show; with none, the section renders nothing. 3+ reviews switch to `lg:grid-cols-3`.
  - **Surface:** order is Print options (white) → How ordering works (cream) → Reviews → FAQ (white, top hairline). Reviews use cream (page background) with a top hairline, so it never sits white-on-white against the FAQ; the cream-on-cream join with "How ordering works" is split by the hairline, the same device the white FAQ uses. White cards on cream match the Steps/Callout pattern.
  - **Date:** shown as month + year ("September 2026"), parsed by hand from `YYYY-MM` (no time-zone shift). A relative date ("2 months ago") would go stale on a statically rendered page, so it is not used.
  - **Text:** rendered exactly as in the JSON. The string is unmodified in the DOM; HTML whitespace collapses the double space before "Thanks Marc" visually (`whitespace-pre-line` keeps any line breaks). Reviews over 280 chars get a client `ReviewText` "Read more" toggle (`components/home/ReviewText.tsx`) that clamps with CSS only (full text stays in the DOM) and only expands. Neither current review triggers it.
  - **No Google branding / no claims:** each card has the plain text label "Google review" (no "G" mark or Google logo). Stars are one SVG in brand green (`role="img"`, `aria-label="5 out of 5 stars"`), not Google gold, to stay in the homepage palette. Heading "What customers say", no lede, no aggregate rating or review count (no verified total), and no AggregateRating/Review JSON-LD. Footer line "Reviews from Google, shown word for word." Links "Leave a review" (secondary button) and "See all our reviews on Google" (text link) both go to `https://g.page/r/CeFybmqWVM26EAI/review`, `target="_blank" rel="noopener noreferrer"`, with an sr-only "(opens in a new tab)".
- **(v) REVIEW — independent review of 49f5e4e..HEAD (design system + reviews).** Read-only review; no code changed. `tsc --noEmit` and `eslint` on components/ui, components/home, app/page.tsx pass. Homepage strings, metadata and JSON-LD unchanged; class lists compute to the same values; `data/reviews.json` matches the owner text exactly (double space kept); no review schema; no hard-rule hits. Nothing blocks page work. Open items, for the owner or a later shared-component pass:
  - Owner to confirm `https://g.page/r/CeFybmqWVM26EAI/review` (`GoogleReviews.tsx:16`). Nothing in the repo shows where it came from. The text link "See all our reviews on Google" (`:115`) goes to the write-a-review URL, not to a list of reviews.
  - The `rating >= 4` filter (`GoogleReviews.tsx:65`) hides lower-rated reviews, while the page links to "all our reviews". Today it hides nothing. Owner to decide whether to keep it, given the FTC rule against hiding reviews because of their rating.
  - README gap: it does not say that `text-brand`/`text-accent-*`/`text-brand-*` turn white inside `.page-hero` (except in white/light cards). `Eyebrow tone="brand"` ("always green") is therefore white in a PageHero. `hover:text-ink` on TextLink does nothing there.
  - `.mobile-sticky-cta` border (globals.css:939) is a visible homepage change at <=768px (already logged in (p)). The owner must accept it, or it should be reverted to keep the homepage pixel-identical.
  - `.page-hero.overflow-hidden` fallback (globals.css:1397-1400): in browsers without `overflow: clip`, `overflow-y: visible` + `overflow-x: hidden` computes to `overflow-y: auto`, so the hero can become a vertical scroll box. The comment says the old behaviour is kept, which is wrong.

### Shared-component change requests (page agents log here; one agent applies them after the page work)
- **APPLIED (see (p))** `.page-hero`: `text-accent-*` / `text-brand-600` render green on green (catalog `[sku]:89,93`, `[size]:119,123`, `retail-bags/[slug]:174,178`, `terms:25`, `returns:52`). Option: override in globals.css, or fix per page.
- **APPLIED (see (p))** `.page-hero`: `.btn-quiet` and `rounded-full bg-white text-muted` chips are invisible (industries/veterinary, smoke-shops).
- **APPLIED (see (p))** `.page-hero overflow-hidden` clips the serrated edge (industries/pharmacies, smoke-shops, retail).
- **APPLIED (see (p))** `.btn-primary` does not flip to white on green-gradient CTA panels (industries/pharmacies, smoke-shops).
- `components/CouponDropDown.tsx` overlaps hero content on mobile on `/catalog/**`.
- `components/AccessibilityControls.tsx` floating button overlaps form labels and body text on mobile (contact, blog, terms) and the quote Continue bar.
- `components/Footer.tsx`: consider linking `/returns`; the footer CTA is redundant on `/makeyourquote`.
- `app/partners/dropship/layout.tsx`: selector `footer .section-container > .rounded-3xl` no longer matches Footer markup, so the footer CTA now shows on the partner page.
- **APPLIED (see (p))** `.mobile-sticky-cta` border still uses legacy gold `rgba(196,147,90,0.45)`.
- `app/api/gallery/route.ts` (not UI): folder label renders like `../catalog/pharmacy/gs`.

## Owner answers (received 2026-11-26, during the run)
- **Lead time:** use "2–3 weeks after proof approval" everywhere (the holiday season can run longer). Remove "3–4 weeks" and "about 4 weeks" wording. → Applied in a single sweep after the parallel page work. Where the same sentence appears in visible FAQ copy and in its FAQ JSON-LD, both are updated together so the structured data keeps matching the page (owner-approved wording change; logged as the one deliberate exception to "don't change structured data / meta").
- **Freight:** 8+ cases = no freight charge, fuel surcharge only; under 8 cases ships UPS Ground at cost. Remove "free shipping on 2+ cases" and "free freight" everywhere. → Applied in the same sweep.
- **#25 at 8,000 cheaper than 6,000:** correct. Prices left alone.
- **University pharmacy photos:** approved. Keep them on the homepage and use them on pharmacy pages too. → Applied after the parallel page work.
- **Homepage:** keep the current design exactly. Only the 375px fix, the reviews section and corrected lead-time/freight wording may change it.
- **Stock-bag same-day cutoff: STILL OPEN.** The answer arrived as the unfilled template text "[1pm or 2pm] ET". Product data says "before 1 PM ET"; the trust-fact list says "before 2pm ET". Nothing changed: product data left at 1 PM, and the same-day trust fact is not shown on pages that also show the 1 PM data. **Owner: pick one time** and it will be applied everywhere, including product data.
- **Vet catalog clinic logos: STILL OPEN.** The answer arrived as the unfilled template text "[keep them / replace them ...]". Kept as-is for now (keeping is the reversible choice; replacing needs new artwork). **Owner: confirm keep or replace.**
