# Catalog group notes

Files restyled: app/catalog/page.tsx (unchanged, renders CatalogExplorer), components/CatalogExplorer.tsx (unchanged),
components/CatalogExplorerClient.tsx, components/FallbackImage.tsx (unchanged), app/catalog/custom/page.tsx,
components/catalog/CustomCatalogClient.tsx, app/catalog/pharmacy/page.tsx, components/catalog/PharmacyCatalogClient.tsx,
app/catalog/veterinary/page.tsx, components/catalog/VeterinaryCatalogClient.tsx, components/seo/RelatedIndustryLinks.tsx,
app/catalog/retail-bags/page.tsx, app/catalog/retail-bags/[slug]/page.tsx, app/catalog/[folder]/[sku]/page.tsx,
app/catalog/[folder]/[sku]/[size]/page.tsx, app/products/page.tsx.
No new files under components/pages/catalog/ were needed.

Untouched on purpose: every `metadata` / `generateMetadata`, `generateStaticParams`, every `StructuredData` call and its data,
all prices / price math (`formatPerBag`, `getDiscountedRetailPrice`, `money`), case counts, PRODUCT_INFO / VET_DESIGNS data,
all filter/query logic, state, effects and handlers in CatalogExplorerClient and the three catalog clients, every existing href target.

## Component change requests

- **CouponDropDown "Get Employee Pricing"** (not ours): the floating button overlaps hero content on mobile on every /catalog route
  (was over the custom-page proof points; those now sit in the PageHero `facts` band, still in the overlap zone). Please move it
  above the mobile CTA bar or hide it on small screens.
- **FactsBand**: value text has no `break-words`. On /catalog/[folder]/[sku]/[size] the "Selected size" fact is a long size label
  (e.g. `#22 (4.5" x 2.25" x 11")`) at 24-28px in a 2-column grid at 375px. It wraps on spaces today, but `break-words min-w-0`
  on the `<div>` would make it bullet-proof.
- **Callout**: accepts a single `action`. Several catalog pages need two buttons (Get a price + Text / secondary catalog link);
  I wrap them in `<div className="flex flex-wrap gap-3">`. A built-in `actions` slot with that wrapper would avoid repeats.
- **A shared `DataTable`** (hairline rows, uppercase muted header, sr-only caption, `overflow-x-auto` card) would help:
  I hand-built the same table style in Pharmacy, Veterinary, retail [slug] (x2) and [size]. `PriceTable` only takes
  numeric quantity bands, so it does not fit these "label / per case / per bag" tables.
- **Lightbox**: Custom, Pharmacy and Veterinary clients each own a copy. A shared `Lightbox` with a real focus trap and focus
  return would fix the remaining a11y gap (see Judgment calls).

## Trimmed copy

- Hero kickers removed (three-label stack): "Catalog" (/catalog), "Pharmacy Catalog" / "Veterinary Catalog" (kept as the
  breadcrumb tail), "Retail Bags" (kept as breadcrumb tail), "Retail SKU" (retail [slug]; the "SKU {sku}" line is now the eyebrow),
  "SKU Overview" ([sku]; "Design Number: {sku}" is now the eyebrow), "Size Detail" ([size]; "{sku} - {size}" is now the eyebrow),
  "Product Directory" (/products), "Discounts & Shipping" (retail [slug] section kicker).
- "Back to Catalog" buttons (pharmacy, vet, retail-bags heroes) and "← All bags" (custom) replaced by Breadcrumbs
  (custom crumb keeps the words "All bags").
- [sku]: the developer-ish "Size Option" label and the "N row(s)" count on each size card removed; the nested "Pricing" label
  box was flattened to "From $X/case". The duplicated "View Size" button was removed (whole card is now the link, with
  "View Size →" arrow label).
- [sku]: hero stat boxes became the PageHero facts band; labels merged: "Starting Price"/"per case" -> "Starting price per case",
  "Available Sizes"/"size options" -> "Available size options". [size]: "Selected Size", "Starting Price … per case", "Per Bag"
  -> "Selected size", "Starting price per case", "Per bag".
- [sku] custom hero white box (headline + "{printLabel}. Artwork, proofing, and reorder setup all sit inside the same custom
  program.") moved into the "SKU Specs" section lede, wording unchanged.
- Pharmacy/vet size cards became one table per design: "#{id}", dims, qty and "{price} / case" kept verbatim; added column
  headers Size / Dimensions / Case / Price.
- retail-bags card: second button "Build a Quote" removed from the card (one action per card); "View Product" -> "View product".
  Hero and the closing Callout still carry Get a price.
- RelatedIndustryLinks titles: trailing periods dropped ("Related pharmacy and clinic packaging pages", "Related healthcare bag
  verticals", "Related retail and smoke shop bag pages").
- CTA labels to /makeyourquote standardised to "Get a price" (were "Build a Quote" / "Get a Quote"); "Select a Size" -> "Select a size".
  Href targets unchanged (`/makeyourquote`, `/makeyourquote?sku=…`, `#available-sizes`).
- /products: "View Product" button per card -> whole-card link with "View Product →" label.

Added copy (small, reused from existing site wording):
- /catalog and /products closing Callout: "Pick a size, quantity, and number of colors. The quote tool shows your price right away."
  (homepage step text). /catalog "Browse by who you sell to" cards get a "See bags →" label.
- /catalog/custom: "Sample artwork shown. Your logo, license number, and copy go in its place." (homepage footnote);
  closing Callout uses TRUST_FACTS.proofFirst + recycledPaper.
- Pharmacy/vet: "See every size" SectionHeading action per design (links to /catalog/pharmacy/ty|gs|pfcgsp and
  /catalog/veterinary/vb1|vb2|vb6, which exist via generateStaticParams); "+ Zoom" hint (aria-hidden) on photo tiles;
  closing Callout keeps "Need wholesale veterinary bags instead?" / "Need custom printed veterinary bags instead?" and adds Get a price.
- retail-bags + retail [slug] closing Callout: "Not sure which bag? Text us or get a price online."
- [sku] / [size] closing Callout: TRUST_FACTS (proofFirst + freight for custom; since1955 + freight for stock).
- Hero Text buttons ("Text (704) 862-9256") added on custom (already had), pharmacy, vet, retail-bags, /products.

## Judgment calls

- /catalog: kept a single filtered grid (no grouping by industry) so filter/query behaviour and result counts are unchanged.
  Filter panel is now a flat hairline card (was tonal-panel with shadow), badges are sentence-case 12px (was uppercase 11px tracking),
  "Browse by who you sell to" moved out of the results column into its own white section with link cards.
- First product image on /catalog, /products, retail-bags, custom and the hero image on [sku]/[size]/retail [slug] get `priority`;
  everything else stays lazy.
- [sku] and [size]: the product image moved into the PageHero aside (white card, `asideTone="light"`), so the hero is no longer an
  empty green band with stat boxes. `getCatalogImageClass` is still applied, so custom renders stay `object-contain p-4`.
- Breadcrumbs on [sku], [size], retail [slug] now use the shared component: `aria-label="Breadcrumb"`, `aria-current="page"`, and the
  current item follows the hero ink (white), which fixes the invisible green tail and the hover-to-green links. None of these pages
  had BreadcrumbList JSON-LD and none was added.
- Lightboxes (custom, pharmacy, vet): added `role="dialog"`, `aria-modal`, `aria-label`, `autoFocus` on Close, visible focus ring,
  44px Close button, neutral `bg-black/85` scrim (was `bg-brand-600/85`). A full focus trap and focus return would need new
  effect logic, which this pass may not change: left as-is.
- Pharmacy/vet photo alt text no longer uses filenames: "White paper pharmacy bag, GS design, photo 2",
  "White paper veterinary bag, VB1 Design, photo 1", "Custom printed paper veterinary bag, example 3". The enlarged lightbox image
  still uses `selected.name` (filename) as alt, and the custom page thumbnails' aria-labels still use filenames
  ("View larger: CBC-12-FC1C"), because those names come from the image data.
- RelatedIndustryLinks gained two optional props: `children` (closing Callout inside the same section) and `tone` ('white' default |
  'cream') so pages can keep cream/white alternating. Used only by catalog routes.
- Custom catalog "Get a price" buttons still go to plain `/makeyourquote` (audit suggests `?item=`/`?sku=` deep links; not changed
  because href targets are frozen).
- /products "Download Plain Text" stays a plain `<a href="/bags.txt">` (static file, not a page). The plain-text list is now on a
  cream well in DM Sans instead of green monospace.

## Hard-rule / data observations

- No "Cardinal" and no PMB address in any catalog file.
- Lead time conflicts (copy/data, not changed): /catalog cards "3-4 weeks after proof"; `getLeadTimeShort` "Custom: 3-4 weeks"
  ([sku] facts + specs); custom page GOOD_TO_KNOW / CUSTOM_PROOF_POINTS "About 4 weeks"; homepage says "2 to 3 weeks".
- Stock ship cutoff conflict: `getLeadTimeShort('stock')` = "Same day before 1 PM ET" vs TRUST_FACTS.sameDayStock "before 2pm ET".
  I avoided the sameDayStock fact on catalog pages because of this.
- Freight conflicts: custom page "Free freight to commercial addresses" (CUSTOM_PROOF_POINTS, GOOD_TO_KNOW) vs homepage "no freight
  charge, only a fuel surcharge"; retail-bags hero "Free shipping on 2+ cases" (kept, now hero note) vs the 8+ case rule.
- $75 fee wording conflict: custom GOOD_TO_KNOW "applies again only if the art changes" vs customCatalogContent rules
  "applies to initial orders and proof changes". Neither says "per size". Not changed.
- Minimum: custom "4-case minimum for each bag size" vs homepage "#25 minimum is 6,000 bags" (custom #25 is 2,000/case => 8,000).
- Pharmacy TY #23 $117.41 vs GS #23 $117.42 hard-coded in PharmacyCatalogClient: not edited. Pharmacy/vet prices are hard-coded in
  the client files rather than read from data/; flag for a data-source cleanup.
- [size] "Default Case Count" shows the product range string (e.g. "500-3,000/case"), not the selected size's count: data, kept.
- /catalog filters "USA-Made Collection" and "Seasonal Collection" match 0 products (dead filters): kept, logic unchanged.
- BUYER_PATHS "Dispensary Packaging" detail mentions "labels" (removed product line): noted, not deleted.
- Retail product is a plastic t-shirt bag and pharmacy has a plastic GS line: off-message for a white-paper brand, but product data.
- No cart / checkout / buy-now language in the group.

## Social proof TODOs

- Vet custom examples gallery shows real client clinic names and logos (e.g. Carolina Veterinary Specialists, Neffsville
  Veterinary Clinic with an AAHA mark). Not fabricated, but the owner should confirm permission to show them (code comment left in
  VeterinaryCatalogClient). No testimonials, ratings or logos were added anywhere in this group; only TRUST_FACTS strings are used.

## Guard findings

Independent check of the catalog group's diff against 04bcb1f (16 files; app/catalog/page.tsx, CatalogExplorer.tsx and
FallbackImage.tsx are unchanged).

What passed:
- Metadata and generateMetadata, generateStaticParams, notFound guards, and every StructuredData call and its data: the diff
  does not touch any of them.
- Prices, price maths (money, formatPerBag, getDiscountedRetailPrice, Math.min lowest), case counts, the hard-coded
  pharmacy and vet size data, CUSTOM_PROOF_POINTS ($75, 4 cases, 8+ cases) and the lead-time strings ("3-4 weeks after
  proof", getLeadTimeShort) all still render from the same sources. The numbers that "disappeared" in a literal diff were
  only class names (px values, opacity values, hex codes).
- Hrefs: every old target is still there. "/", "/catalog" and the parent links moved into Breadcrumbs items, and
  `/makeyourquote?sku=…` on [size] moved into `quoteHref`. The new links (/makeyourquote, sms:, and the pharmacy/vet
  "See every size" links to /catalog/pharmacy/{ty,gs,pfcgsp} and /catalog/veterinary/{vb1,vb2,vb6}) go to existing SKUs in
  data/catalogProducts.json and are built by generateStaticParams. No cart, checkout or buy-now wording. The "checkout"
  hits are "checkout counter" copy.
- One H1 per page, from PageHero `title`, with the same text as before. No client component renders another h1.
- Filter form: value, onChange and handler calls, options, the aria-live count, and the lightbox state and handlers are
  unchanged. No fetch endpoints in the group.
- No "Cardinal", no PMB address, no invented proof. The only trust copy is TRUST_FACTS strings. No hex colours or legacy
  alias classes (font-serif, kraft-*, accent-*, bg-cream, bare text-muted) are left in the rewritten files.
- Imports and props checked against the component source: Card as="li"+href, SpecList ReactNode values, PageHero
  eyebrow/facts/asideTone, Fact {value: string, label}, Steps columns={2} numberSize="md", Section aria-labelledby, and
  ArrowLabel/Arrow. FallbackImage passes `priority` through. siteConfig exports contactPhone and contactTextHref.
- ESLint on all 16 files: 0 problems (before and after my fixes).

Fixed:
1. RelatedIndustryLinks titles had their trailing period removed, which changes the wording. I restored the period on
   pharmacy ("Related pharmacy and clinic packaging pages."), veterinary ("Related healthcare bag verticals.") and
   retail-bags ("Related retail and smoke shop bag pages."). The "Trimmed copy" entry above about these periods no longer
   applies.
2. [sku] size cards no longer showed the "{n} row(s)" count, a number shown to users. I restored it as a small muted
   line under "From $X/case".
3. [size] pricing table had min-w-[320px] inside a padded Card. At 375px the card's inner width is about 303px, so the
   table scrolled sideways for no good reason. I lowered it to min-w-[280px], matching the retail [slug] case table. It
   stays inside overflow-x-auto.

Accepted, not reverted (logged above by the restyler):
- Hero kickers and helper labels were removed ("Size Detail", "SKU Overview", "Size Option", "Pricing", "Discounts &
  Shipping", etc.). These are labels, not sentences, and the breadcrumb tail or eyebrow carries the same information.
- CTA labels "Build a Quote" and "Get a Quote" became "Get a price". The targets are the same, and this follows the
  README rule. The /catalog card buttons still say "Get a quote" / "See sizes", which was not changed.
- The pharmacy and vet "Need … instead?" H2s are now bold text inside a Callout. The wording is kept, but the heading is
  gone.

Left open:
- The [sku] and [size] closing Callouts say TRUST_FACTS.freight ("No freight charge on 8+ cases") on every SKU page. This
  is an approved fact, but it sits next to the custom "Free freight to commercial addresses" data and the retail "Free
  shipping on 2+ cases" (the conflicts are listed above). The owner should settle the freight wording.
- The lightbox <Image alt={selected.name}> still uses the camera filename (unchanged from before). This should be
  replaced with the descriptive alt, but that needs a small state change, so I left it.
- Visual check at 375, 768 and 1280px still not done (no dev server allowed).
