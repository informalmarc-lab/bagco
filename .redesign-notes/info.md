# Info group notes

Files restyled: app/about/page.tsx, app/contact/page.tsx, components/ContactForm.tsx, app/manufacturing/page.tsx,
app/shipping/page.tsx, app/payments/page.tsx, app/custom-printing/page.tsx, app/samples/page.tsx,
components/SampleRequestForm.tsx, app/request-sample/page.tsx, app/gallery/page.tsx.
New file: components/pages/info/galleryLabels.ts (display-only label/alt helpers for /gallery).

Untouched on purpose: every `export const metadata` (byte-identical, checked with a diff), the layout.tsx metadata files
for /contact, /request-sample and /gallery, all form fields, names, `required`, validation, the honeypots, fetch endpoints
(/api/contact, /api/samples), payloads, state, effects and handlers in ContactForm, SampleRequestForm and the gallery page,
the shipping rules/zone values, the payment method copy, and every existing href target. No StructuredData existed on these pages.
Checks: `eslint` is clean on all my files, and `tsc` scoped to my files plus their imports passes. I used a temporary tsconfig and removed it afterwards.

All pages now use PageHero (the existing kicker becomes the `eyebrow`, and each H1 keeps its exact text, Title Case included),
then cream/white `Section`s with `SectionHeading`, `Card`, `Steps`, `ProductCard`, `Callout` and `TrustList`. No page adds a closing CTA band.

## Component change requests

- **Callout**: needs an `actions` slot with two buttons. Manufacturing and custom-printing wrap the two buttons in `<div className="flex flex-wrap gap-3">`.
  This is the same request the catalog group made.
- **Steps**: an optional `detail`. A step with only a title renders an empty `<p>` today. Payments got short titles to work around this.
- **DataTable** (shared hairline table in an overflow-x-auto card). The shipping zone table is hand-built with tokens. +1 to the catalog group's request.
- **Lightbox / Dialog** (shared, with a focus trap and focus return). The gallery lightbox now has `role="dialog"`, `aria-modal`, a label,
  autoFocus on Close and a neutral `bg-black/85` backdrop. Focus trap and focus return would need new effects, and I may not change client logic.
- **CheckList** (a ✓ ruled list). Custom-printing ("What to prepare") and request-sample ("Include these details") both hand-build it.
- **AccessibilityControls** (not ours): the floating button overlaps form labels at the left edge on mobile (contact-mob.png). Please offset it on pages with forms.
- **app/api/gallery/route.ts** (not ours): the folder label is relative to public/gallery, so catalog images report `../catalog/pharmacy/gs`.
  I clean it up for display in `galleryLabels.ts`. The API should return a clean collection name, and the order is randomised on every request.

## Trimmed copy

- /shipping hero: "FSC here means Fuel Surcharge." was removed from the lede. It repeated the definition paragraph above it.
  The full definition paragraph ("FSC stands for Fuel Surcharge — …") moved, unchanged, to the lede of the "Fuel surcharge groups" section.
- /custom-printing: the panel kickers "How It Works" (now the section H2 "How it works"), "Turnaround", "Artwork", "Program Fit",
  "What to Prepare" (now the card H3 "What to prepare") and the "Next Step" heading were dropped. Each headline already says what the panel is.
- /custom-printing: the capability chips "1-color / 2-color / 3-color custom printing" are now the titles of the three ProductCards.
  "Multiple bag sizes and formats" and "Proofing path before production" are a bullet line under them. No words were removed.
- /request-sample: no copy removed. The hero "Text Us" button became "Text (704) 862-9256".
- /gallery: no copy removed. "Browse Catalogs" became "Browse catalogs".
- Button and label casing only (sentence case, same words): "Build a Quote" → "Get a price" (README label) on shipping, custom-printing and gallery;
  "Contact Team" → the /contact link moved into the Callout as "Contact our team"; "Text Billing" → "Text (704) 862-9256";
  "Contact Billing" → "Contact billing"; the "Shipping Policy" btn-quiet → the inline link "shipping policy"; "Text Our Team" → the inline link "text our team";
  "Open Custom Catalog" → "Open custom catalog"; "Contact Form" / "Go to Contact Form" → "Contact form" / "Go to contact form";
  the ContactForm labels "Full Name / Email Address / Phone Number / Company Name / Shipping Preference / Bag Type" are now sentence case;
  "Send Message" → "Send message"; "Back to Home" → "Back to home".
- H2/H3 sentence case: "Fuel Surcharge Groups" → "Fuel surcharge groups", "3-Step Payment Flow" → "3-step payment flow",
  "Credit Card" → "Credit card" (the payments `methods` data is unchanged; the case is changed at render), "Include These Details" → "Include these details",
  "Need Help Choosing a Program?" → "Need help choosing a program?".

## Judgment calls

- **New short labels (presentation only, logged so the owner can veto):**
  - /manufacturing H2 "Why buy from the maker" over the four strengths, which are now H3s (the audit asked for an H2 over them). Second H2 "Finished bags"; third "Good to know".
  - /manufacturing photo card titles and links: "Stock pharmacy · GS design, #22 → See pharmacy bags", "Custom 2 color · #22 shown → See custom bags",
    "Stock veterinary · VB1 design, #22 → See vet bags". The audit asked for alt text and captions.
  - /shipping H2 "How freight is charged" and rule card titles "Under 8 cases" / "8 cases or more" / "Large LTL orders". The rule sentences are verbatim.
  - /payments H2 "Accepted methods" and step titles "Confirm" / "Pay" / "Send confirmation". The step sentences are verbatim.
  - /payments Callout "Questions about an invoice? Text … Freight and fuel surcharge rules are on the shipping policy page." and
    "Ready to reorder? The quote tool shows your price in about 2 minutes." These add the body /makeyourquote CTA the audit asked for.
  - ContactForm fieldset legends "Your details" / "Your bags". They group the 8 fields, as the audit noted ("no grouping").
  - "Good to know" heading over the TrustList on /about, /manufacturing, /shipping and /samples.
  - /samples, /request-sample and /contact reuse the existing contact-page line "Just need a price? The quote tool shows it in about 2 minutes."
- /about: "How we work" now uses the shared `Steps` (3 across). The "Find us" card sits next to a new "Good to know" TrustList card below the steps.
- /manufacturing hero aside: a real press photo (`/catalog/college/5d0fb47c15_IMG_7802…JPG`, the same image and alt as the homepage photo strip), `priority`.
- /samples: now has the green PageHero like every other info page. The form sits in a 1.2fr/0.8fr grid with an aside on the right:
  a #25 2-color render, TrustList (since1955, recycledPaper, proofFirst) and a Get a price Callout. This fills the empty right column the audit noted.
  The page stays noindex (metadata untouched).
- /gallery: tiles are buttons with `aria-label="View larger: …"` and an empty image alt (the label is on the button). The lightbox image
  gets alt text built from the collection. I removed `unoptimized` and `sizes="100vw"` from the lightbox image in favour of
  `sizes="(min-width: 1152px) 1152px, 100vw"`, so it goes through the optimizer like the tiles. Revert if the originals must stay full-resolution.
- /contact hero: the primary button stays "Text (704) 862-9256" and the secondary stays "Call us", as before. "Get a price" is in the aside.
- The success panels of both forms are white line cards with `role="status"` and `aria-live="polite"`, and their headings use the shared Heading.
- The ContactForm error message and success copy still hard-code "(704) 862-9256". The error string is set in the submit handler, so I left it alone.
  The SampleRequestForm error writes "704-862-9256". Swap both for siteConfig `contactPhone` when logic edits are allowed.

## Hard-rule / data observations

- **Cardinal:** `public/catalog/dispensary/f2ad41db0e_Cardeinal-Bag-Dispensary-Bags-Case-Count_cbcb244f.jpg` is a size and case-count chart
  with a red cardinal-bird logo on every block. /api/gallery serves it, so it shows on /gallery. I did not change it (I may not edit the API or the data).
  The owner should add it to `BLOCKED_NAME_SNIPPETS` in lib/imageFilters.ts or remove the file. Its case quantities (e.g. #21 3,000/case)
  may also conflict with the site's own data.
- The gallery also serves the /catalog pharmacy "DS" renders (Rx "Prescriptions / Thank You") inside the "Dispensary" collection label.
  That mislabels them; it is a data/API issue.
- **Lead time conflict:** /custom-printing says "3-4 week production schedule". The homepage says "2 to 3 weeks". I kept the wording and left a TODO(owner) comment.
- /custom-printing "structured production recommendation" and ContactForm "structured recommendation" are jargon the audit flagged. The wording is kept.
- /request-sample duplicates /samples (no form; it points to /contact). Owner decision: link it to /samples? The URL is not changed.
- /samples form assumes dispensaries ("Dispensary *", state default "CO"). Unchanged (form logic and fields).
- /gallery loads every catalog image with no pagination (the API returns everything). Paging would need new state. I left it for an owner or API change.
- No PMB address, cart, checkout or "buy now" on these pages. The address shown is siteConfig `contactAddress` (912 Houston Drive).
- I did not touch any Mylar, label, cigar or event content (none on these pages).
- College gallery photos show university and pharmacy client names (homepage strip already uses them). I reuse one on /manufacturing, as the homepage does.

## Social proof TODOs

- None added. Every trust line comes from `TrustList` / `trustFacts.ts`. No testimonials, ratings or logos were added.
  /about and /manufacturing would suit owner-approved customer quotes or Google reviews (the homepage `GoogleReviews` component) later.

## Guard findings

Independent check of every info-group file against 04bcb1f (read-only git diff).

- Metadata: no `export const metadata` lines in the diff for any file, and no layout.tsx files changed. No StructuredData, generateStaticParams, redirects or notFound in these files.
- Numbers: I extracted every digit-bearing token from the removed lines and compared it with the added lines. Only Tailwind class values and hex colors disappeared. Shipping rules, FSC zone values, "3-4 week", "(704) 862-9256", "24 hours" and "2 minutes" are all intact.
- Hrefs: every old target is still present (/makeyourquote, /contact, /shipping, /manufacturing, /catalog, /catalog/custom, contact sms:/tel:/mailto:, the whatWeMake/whoWeServe data hrefs). The added targets are /makeyourquote?item=25/26/23 (the same as the homepage print options), /catalog/pharmacy and /catalog/veterinary. There is no cart or buy-now wording.
- H1: each page has exactly one H1, rendered by PageHero, with the same text as before.
- Copy: the only sentence removed is "FSC here means Fuel Surcharge." on /shipping. It duplicates the definition that is kept, and the trim is logged. The kickers on custom-printing panels are logged too. The new copy reuses existing site lines (homepage/contact).
- Forms/logic: field names, `required`, autoComplete, the radio `name`, state, handlers, fetch endpoints and honeypots are unchanged in ContactForm and SampleRequestForm. Gallery state, effects and handlers are unchanged.
- Hard rules: no "Cardinal", no PMB address, no fabricated proof. TrustList uses trustFacts keys only. There are no hex colors or legacy classes (font-serif, kraft-*, accent-*, tonal-panel, surface-card, text-muted, brand-600) in the rewritten markup. `text-muted-text` is the README token.
- Imports/props: I checked them against the component sources (PageHero facts/aside, Section aria-label, Card as/padding, ProductCard image.maxWidth/objectPosition, ProductPhoto zoomOnHover, TrustList facts/columns, Steps, Heading sizes, Button arrow/fullWidth). All exist and are typed. All referenced /public images exist. ESLint is clean on all 12 files.
- Mobile: grids have a grid-cols-1 or 2 base with min-w-0. The shipping table sits in overflow-x-auto. The email uses break-all. There are no fixed page widths.

Fixed:
- app/gallery/page.tsx: I restored `unoptimized` and `sizes="100vw"` on the lightbox image. Removing them changed how the original full-resolution image is delivered (behavior, not styling), and these gallery images come from the runtime API.
- components/ContactForm.tsx: I removed a whitespace-only line left in the JSX.

Left as-is (owner may veto): the "Find us" card is now an H3 under "How we work" on /about (it was an H2); /payments shows "Contact billing" in both the hero and the Callout.
