# Quote group notes

Files restyled: components/MakeYourQuoteConfigurator.tsx. app/makeyourquote/page.tsx left unchanged on purpose (it only holds
metadata, the WebPage JSON-LD and the configurator; nothing presentational to change). No new files under components/pages/quote/.

Untouched: pricing math, FSC/zone logic, caseCount/subtotal/plateFees/freight/estimatedTotal, the 4-case minimum, canContinue,
tier/belowMinimum logic, all state/effects/handlers, the ?item= deep link, trackQuoteEvent calls, the submit fetch to
/api/makeyourquote and its body, the form fields (keys, labels, types, order), DISCLAIMER, result rows, trustItems copy, the
`quote-web` class, framer-motion animations. `git diff -U0` checked: every changed line is className, a presentational wrapper,
a shared Heading/PageHero swap, or an a11y attribute.

## Component change requests

- **Footer closing CTA band** (chrome): on /makeyourquote itself it says "See your price in about 2 minutes / Get a price" and
  links back to the page you are on. Suggest hiding the CTA band (or swapping it for "Questions? Text us") on the quote routes.
- **Accessibility widget button** (chrome, fixed bottom-left) overlaps the configurator's fixed mobile Back/Continue bar at
  <=768px. Suggest lifting the widget above the bar (e.g. bottom offset ~80px) when `.quote-web` is on the page, or a body class.
- **PageHero**: no slot for a short list under the lede. I pass the hero trust list through `actions` (it is a `div.mt-8 flex
  flex-wrap gap-3`; the `<ul>` takes `w-full`). A `children`/`meta` slot would be cleaner.
- **Alert style**: no shared error/alert component. I used `rounded-xl border border-error bg-white text-error` for both
  error boxes (no alpha tints, since token colours cannot take opacity modifiers). A shared `Alert` would help (ContactForm etc.).
- **Selected option card**: there is no shared "selectable card" style. I used one pattern for every option in the tool
  (category, product, quantity, print colors, print sides): selected `border-brand bg-tint-brand text-ink ring-1 ring-brand`,
  idle `border-line bg-white hover:border-brand hover:shadow-card-hover`. Could become a `CARD_SELECTABLE` export in ui/Card.

## Trimmed copy

- None. All wording kept. Case-only change to the step H2s for the homepage's sentence case: "Select Bag Category" ->
  "Select bag category", "Select Product" -> "Select product", "Select Quantity" -> "Select quantity", "Printing Options" ->
  "Printing options", "Customer Information" -> "Customer information", "Quote Results" -> "Quote results".
  Button labels ("Continue", "Back", "Submit Quote Request", "Submit Quote", "Restart Quote") were left as they are.

## Judgment calls

- Hero: hand-built `section.page-hero` replaced with the shared `PageHero` (same H1 text "Get your bag price", same lede).
  Hero padding is now the shared one (slightly taller than before). Trust list is 1 col < 400px, 2 cols to md, a row from md,
  icons use `.muted-text` so they follow high-contrast mode.
- One selected-card pattern everywhere (light brand tint + green ring, ink text) instead of the old mix of solid green fills and
  a tint. This also removes the old cream `#F4E8D8` text on green. Quantity "Selected" badge is now a solid brand chip.
- Step H2s use `Heading size="band"` (30 -> 36px); success H2 uses `size="section"`. Big estimated total uses the display face in
  brand green (was `font-serif` ink). Product numbers / tier quantities use the display face instead of `font-black`.
- Flow panel: `min-h-[560px]` now only from md, and the mobile `pb-28` removed (the fixed bar sits over the aside / page spacer,
  not the panel; the existing `pb-24` spacer still clears it). This removes the big empty white block on mobile.
- Desktop Back/Continue row got a hairline above it; disabled opacity 50 -> 60 for a bit more contrast.
- Mobile fixed bar got `print-hide` and the shared `shadow-menu`.
- Upcoming step labels and disabled tiers use `text-muted-text` (#5F5F5A, passes AA) instead of #8A8A84.
- A11y attributes added (no logic): `aria-pressed` on product, quantity, print-color and print-side buttons; `aria-label`
  "1 color"/"2 colors"/"3 colors" on color buttons; `role="progressbar"` + aria values on the progress bar; `role="status"` on
  the "Preparing step" overlay; `role="alert"` on the error message; `aria-hidden` on spinners and the success checkmark;
  `motion-reduce:animate-none` on spinners; `motion-reduce:transition-none` on option transitions.
- Not done (would touch form fields, which are off limits): `autocomplete` and `required`/`aria-required` on the inputs.
  Recommend the owner approves adding autocomplete="name|organization|email|tel|postal-code" and aria-required.
- MiniSummary (lg only) left as is. Showing it on mobile would not help: step changes scroll the panel to the top, so a summary
  above the panel would be off screen. A sticky compact total inside the mobile bar would be better (needs layout decision).
- The aside heading "Your quote" stays an h3 (audit says h2 would be fine; left to avoid reordering headings mid-flow).

## Hard-rule / data observations

- No "Cardinal", no PMB address, no cart/checkout language on this page.
- Trust items in the hero ("Made in Monroe, NC", "Family-made since 1955", "Digital proof before printing", "No freight charge on
  8+ cases") are kept verbatim per the audit; they match TRUST_FACTS in substance but are not drawn from trustFacts.ts.
- Plastic bags category (#30/#32/#35) is still offered; product data, left as is.
- Lead time, #25/#14 price inversion, 9,000 tiers, flat #15 price, 3-color surcharge, freight wording: see DESIGN_AUDIT
  "Hard-rule observations". Not touched.
- The success state still has no next-step links (audit suggests "Text (704) 862-9256"). Not added, to keep the success markup
  unchanged; the Footer CTA band offers Text right below.

## Social proof TODOs

- None needed on this page (the hero trust list covers it with true facts).

## Guard findings

Independent check of `git diff 04bcb1f` for app/makeyourquote/page.tsx (unchanged) and components/MakeYourQuoteConfigurator.tsx.
No files under components/pages/quote/.

- Metadata, JSON-LD, page.tsx: untouched (empty diff). Pass.
- Numbers/prices/minimums: every digit-bearing change in the diff is a className. "Below 4-case minimum", "Custom printed bags
  require a minimum order of 4 cases.", "Step {step} of 6", tier/case math, freight/DISCLAIMER strings and money() calls are identical. Pass.
- Hrefs/CTAs: none changed; no cart/buy-now language. Pass.
- H1: the hand-built `<h1>Get your bag price</h1>` became PageHero's `Heading level={1}` with the same text; it is the only H1. Pass.
- Copy: no sentence removed. The only text change is sentence case on the six step H2s, which DESIGN_AUDIT.md asks for (line ~707). Accepted.
- Logic: state, handlers, input `value`/`onChange`/`type`, the submit/trackQuoteEvent calls and the ?item= deep link are unchanged. The only
  attributes added are aria-*/role. Removing `outline-none` from the inputs brings back the default focus ring, which is an a11y improvement. Pass.
- Hard rules: no Cardinal, no PMB, no hex colours or legacy alias classes left in the file (grep). The hero trust items were there before
  and match TRUST_FACTS. Pass.
- Imports: Heading and PageHero are exported from components/ui/index.ts. Props used (title/lede/actions; level/size/className) exist, and
  sizes "band"/"section" are valid. Every token class used exists in tailwind.config.js or globals.css (line, line-strong,
  body, muted-text, tint, tint-brand, surface-cream, error, shadow-card-hover, shadow-menu, print-hide, muted-text utility). eslint passes.
- Mobile: option grids now have a grid-cols-1 base, panels have min-w-0, long values use break-words. The only fixed widths are the
  78px category thumbnail, max-w-[180px] on summary values and min-w-[210px] on the desktop-only submit button. No tables. Pass.
- Fixed (cosmetic): the Back buttons (desktop and mobile) still used disabled:opacity-50 while Continue moved to 60. I set Back to 60 to match.
- Unverified: nothing was rendered, so contrast of text-brand on bg-tint-brand in selected cards and the hero trust list layout at
  375/768/1280 still need a visual check.
