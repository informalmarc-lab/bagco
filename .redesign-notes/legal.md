# Legal group notes (terms, privacy-policy, returns, 404)

## Component change requests
- Footer: add a link to `/returns` next to Terms and Privacy (the page is otherwise unlinked). Log only; Footer not touched.
- (Optional) `components/ui`: a small `Prose`/legal-text helper could live in the shared kit if other groups need long-form text. For now the helpers are local: `components/pages/legal/LegalProse.tsx` (LegalP, LegalList, LegalSubheading, LegalBlock, LegalToc).

## Trimmed copy
- None. All legal wording on /terms, /privacy-policy and /returns is word-for-word (checked by script against the originals). Section data arrays and metadata are byte-identical.

## Judgment calls
- /terms: PageHero (eyebrow "Legal", same H1, lede; "Effective Date: March 2026" moved to the hero `note` so it is visible; it was green-on-green). Two-column layout from lg: sticky "On this page" contents card (labels = the existing H2 text, anchors `#acceptance` ... `#contact`) and plain prose at max-w-2xl, sections divided by hairlines. Section 6 kept as a highlighted white Card (homepage card style); its bold lead line is now ink semibold with a green left rule instead of font-black green. H3s are ink (step size), not green. Ended with a Callout "Something else on your mind? Text us and a person on our team will answer." + Text button (homepage FAQ intro wording; new microcopy).
- /privacy-policy: one white card with three hairline-divided rows (H2 left, copy right from md). Added the same text-us Callout (new microcopy, no policy content added).
- /returns: hero note shows "Defective product claims only" (was invisible). Hero buttons kept ("Contact Team" -> /contact; "Email support@bagsupplyco.com" mailto) with `break-all` so the email button cannot overflow at 375px. "Contact Team" Title Case kept to avoid changing wording.
  Presentational reorder: cream section = "Our Return Policy" (SectionHeading + lede) with "What Qualifies as Defective" / "What Does Not Qualify" as two cards (now H3 under that H2); white section = "How to Request a Return" and "Resolution" side by side (H2), then the "Need Help?" card. Original order was Policy, How to request, Qualifies, Not qualify, Resolution.
- 404: new `app/not-found.tsx` (no existing copy; the default Next 404 had none worth keeping). Eyebrow "404", H1 "We can’t find that page.", lede, Get a price + Text buttons, "Popular pages" link cards (Get a price, Catalog, Pharmacies, Vet clinics, Dispensaries, All industries) and homepage/contact text links. No metadata export (Next adds noindex). No app/error.tsx added (not in file list).
- Removed the outer `pb-16` wrapper divs; Section padding provides the rhythm.

## Hard-rule / data observations
- /terms 4.2 "...standard shipping rates, which will be displayed at checkout or included in your quote" implies checkout on a quote-only site. Legal copy, not rewritten (code comment left).
- /terms 4.2 "Free standard shipping ... 8 or more cases" omits the fuel surcharge stated on the homepage.
- /terms 4.1 "3–4 weeks from artwork approval" vs homepage "2 to 3 weeks".
- /terms 5 "$75 applies to all new customer custom print orders" — one of several $75 fee wordings (unchanged).
- /terms 6.1 "within 5 business days ... Marc.Castella@bagsupplyco.com" vs /returns "within 7 days ... support@bagsupplyco.com"; remedies differ (replacement/credit vs replaced or refunded). Owner should reconcile.
- /returns uses "BagSupplyCo" (site brand "Bag Supply Co"); unchanged.
- /privacy-policy does not mention the analytics loaded in app/layout.tsx (Clarity, visitor beacon) or cookies; no effective date. TODO(owner) comment left in the page; copy must come from the owner.
- No "Cardinal", no PMB address, no cart/buy-now language added.

## Social proof TODOs
- None. No trust claims added on legal pages or the 404.

## Guard findings
Independent check of app/terms/page.tsx, app/privacy-policy/page.tsx, app/returns/page.tsx, app/not-found.tsx, components/pages/legal/LegalProse.tsx against 04bcb1f.
- Metadata / generateMetadata (title, description, robots, canonical): untouched in all three pages (diff does not touch those lines). No StructuredData, generateStaticParams, redirects or notFound logic on these pages. not-found.tsx exports no metadata (Next adds noindex).
- Copy: script word-count diff (old vs new visible text) shows no removed words; hero text moved into PageHero props, H2 text moved into the CONTENTS labels (identical strings). Only additions: the "Something else on your mind? Text us..." Callout on /terms and /privacy-policy (new microcopy, already logged) and code comments.
- Numbers: all digit-bearing copy kept (3%, Net 30, 2%, 3–4 weeks, 8 or more cases, $75, 5 business days, 2 business days, (704) 862-9256, March 2026). Only className numbers disappeared.
- Hrefs: every old href still present (mailto:Marc.Castella@..., tel:+17048629256, https://www.bagsupplyco.com, /contact, mailto:support@...). New hrefs: sms: text link and 404 links (/makeyourquote, /catalog, /industries/pharmacies, /industries/veterinary, /dispensaries, /industries, /, /contact); all routes exist. No cart / buy-now.
- H1: one per page, identical text (Terms and Conditions, Privacy Policy, Return Policy) via PageHero. Heading order logical (h1 > h2 > h3).
- No Cardinal, no PMB address, no hex colours, no legacy aliases (text-muted-text / kicker are documented tokens). No fabricated proof. 404 card copy checked against existing site copy ("about 2 minutes" from Footer, "Opaque white paper" from /dispensaries).
- Imports/props: every component and prop used exists in components/ui (PageHero eyebrow/lede/actions/note, Button size/variant/arrow/href/className, Card as/href/className, Heading level/size/id, Section tone/border/containerClassName, SectionHeading title/lede, Eyebrow tone, TextLink, ArrowLabel, Callout action, cx). siteConfig exports contactPhone/contactTextHref. ESLint passes on all five files.
- Mobile: grids all start at grid-cols-1, min-w-0 on grid children, emails use break-all, no tables or fixed widths.
- FIXED: /terms section 6 wrapped `<Card as="article">` around `LegalBlock` (which already renders `<article>`), giving nested articles. Changed the Card to the default div.
- Not verified: no browser render (build/dev not allowed), so 375/768/1280 layouts are checked by reading code only.
