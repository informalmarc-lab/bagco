# components/ui — the shared design system

Every public page should look like the homepage. These components are the homepage's own building blocks,
pulled out so other pages can reuse them. Import from the barrel:

```tsx
import { PageHero, Section, SectionHeading, Button, Steps, FaqAccordion, Callout } from '@/components/ui'
```

All of them are server components (no `'use client'`, no hooks), so they also work inside client components.
None of them contain copy or data: text, prices and links come in as props.

## Tokens

Values live in **one place**: CSS variables on `:root` in `app/globals.css` (`--bsc-*`). `tailwind.config.js`
exposes them as theme tokens. Use the token classes; do not write hex values in new code.

| Token (CSS var) | Value | Tailwind | Use |
|---|---|---|---|
| `--bsc-ink` | `#1A1A1A` | `text-ink`, `border-ink` (legacy alias, same value) | Headings, strong text, 2px step rule, link hover |
| `--bsc-body` | `#3D3D39` | `text-body` | Paragraphs on light backgrounds |
| `--bsc-muted` | `#5F5F5A` | `text-muted-text` | Footnotes, meta ("#25 shown"), captions, labels |
| `--bsc-line` | `#E3E3DE` | `border-line`, `divide-line` | Every 1px hairline: cards, section edges, tables, FAQ |
| `--bsc-line-strong` | `#D9D9D2` | `border-line-strong` | Input / hamburger borders |
| `--bsc-green` | `#1E4D2B` | `text-brand`, `bg-brand`, `border-brand`, `outline-brand` | Hero band, links, prices, step numbers, focus outlines, card hover border |
| `--bsc-green-deep` | `#173C22` | `bg-brand-deep` | Primary hover, feature panel on green (InkBag) |
| `--bsc-cream` | `#FAF6F0` | `bg-surface-cream` (legacy `bg-cream`, same value) | Page background; "cream" sections set no background |
| `--bsc-white` | `#FFFFFF` | `bg-surface` / `bg-white` | White sections, cards, header |
| `--bsc-dark` | `#1A1A1A` | `bg-surface-dark` | Top trust bar, photo strip band |
| `--bsc-tint` | `#F3F3EF` | `bg-tint` | Dropdown / mobile link hover |
| `--bsc-tint-strong` | `#EFEFEA` | `bg-tint-strong` | Nav chip hover |
| `--bsc-tint-on-green` | `#F1F1EC` | `bg-tint-on-green` | White button hover on green |
| `--bsc-tint-brand` | `#EEF4EF` | `bg-tint-brand` | `.btn-secondary` hover |
| `--bsc-error` | `#C0392B` | `text-error` | Error text only |
| `--bsc-radius-card` | `12px` | `rounded-card` (= `rounded-xl`) | Cards, panels, callouts |
| `--bsc-radius-panel` | `16px` | `rounded-panel` (= `rounded-2xl`) | Feature panel on green |
| `--bsc-radius-button` | `8px` | `rounded-button` (= `rounded-lg`) | Buttons, inputs, photos |
| `--bsc-shadow-card-hover` | `0 14px 34px rgba(26,26,26,.10)` | `shadow-card-hover` | Link-card hover (cards are flat at rest) |
| `--bsc-shadow-menu` | `0 12px 32px rgba(0,0,0,.10)` | `shadow-menu` | Dropdowns, popovers |
| `--bsc-shadow-hero-button` | `0 8px 24px rgba(0,0,0,.18)` | `shadow-hero-button` | White hero button on green |
| `--bsc-container` | `1200px` | `max-w-container` (or just use `Container`) | Page width |

On green/dark bands use Tailwind's `text-white`, `text-white/85` (lede), `text-white/75` (microcopy, labels),
`border-white/15` (dividers). The token colours are CSS variables, so opacity modifiers like `text-body/50` do not work.

**Type.** DM Sans body (`font-sans`, 16px, line-height 1.6). Archivo condensed display (`font-display`,
weight 800, `font-stretch: 78%`) for headings: the global `h1, h2, h3` rule already applies it, so a bare `<h3>`
is on-brand. Use `Heading` for sizes. `font-serif` is a legacy alias of the display face; don't use it in new code.

**Spacing.** Section padding `py-16 md:py-24` (compact bands `py-10 md:py-14`). Heading → lede `mt-4`;
heading block → content `mt-10`; content → footnote `mt-6`; content → callout `mt-12`; button row `mt-8 flex flex-wrap gap-3`.
Grids: 3-up cards `grid gap-5 sm:grid-cols-3`; steps `grid gap-8 md:grid-cols-3 md:gap-10`; FAQ split
`grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`. Text widths: `max-w-2xl` ledes/answers, `max-w-sm` step text.

**Legacy aliases (unchanged).** `brand-50…900`, `accent-*` (now greens), `kraft-*` (greys), `cream`, `ink`,
`muted` (follows `--muted-rgb`, which flips to light inside `.page-hero`) and `font-serif` keep their old values
because older pages rely on them. Don't use them in new code.

**Components carry no outer margin.** Pass spacing (`mt-10`, `mt-12` …) through `className`.

## Components

### Container
`<Container as?="div" className? id?>` → `div.section-container` (max 1200px, 20/32px gutters, 16px at ≤768px).

### Section
```tsx
<Section tone="white" border="bottom">…</Section>
<Section>…</Section>                       {/* cream: one <section class="section-container py-16 md:py-24"> */}
<Section tone="white" border="top" containerClassName="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">…</Section>
```
Props: `tone?: 'cream'|'white'|'dark'|'green'` (default cream = page background), `border?: 'none'|'top'|'bottom'|'y'`,
`padding?: 'default'|'compact'|'none'`, `id?`, `aria-label?`, `aria-labelledby?`, `className?` (outer), `containerClassName?` (inner).
`green` uses `bg-brand`, so `Button variant="primary"` inside it flips to white automatically.

### Heading
```tsx
<Heading level={2} size="section">How ordering works</Heading>
<Heading level={1} size="hero" tone="white" className="mt-8 md:mt-10">…</Heading>
```
Props: `level?: 1|2|3|4`, `size?: 'hero'|'page'|'section'|'band'|'card'|'step'|'item'`, `tone?: 'ink'|'white'|'inherit'`, `id?`, `className?`, `style?`.

| size | Classes | Use |
|---|---|---|
| `hero` | 46px → `sm` 60px → `lg` 76px, leading 0.94 | Homepage H1 only |
| `page` | 40px → `sm` 48px → `lg` 60px, leading 0.96 | Inner-page H1 (PageHero) |
| `section` | 36px → `sm` 48px | H2 on light sections |
| `band` | 30px → `sm` 36px | H2 on dark bands, smaller sections |
| `card` | 30px | Card titles |
| `step` | 24px | Step titles |
| `item` | 36px display | Big item number ("#25") |

`tone="inherit"` follows `--ink-rgb` (white in `.page-hero`, black in high-contrast mode); PageHero uses it.

### SectionHeading
```tsx
<SectionHeading
  title="Print in one, two, or three colors."
  lede="Choose from 24 stock inks…"
  action={{ href: '/catalog/custom', label: 'See every size' }}
/>
```
Props: `title`, `lede?`, `action?: {href, label}` (underline link, right-aligned from md), `level?: 2|3`, `tone?: 'ink'|'white'`, `id?`, `className?`.
Follow it with content at `mt-10`.

### Eyebrow
`<Eyebrow tone?="auto"|"brand"|"muted"|"onDark" as?="p">Price per 1,000 bags</Eyebrow>`. Renders `.kicker`
(12px bold uppercase, 0.14em). `auto` flips to white inside `.page-hero`. The homepage puts no eyebrow above H2s:
use it rarely.

### Button
```tsx
<Button href="/makeyourquote">Get a price</Button>
<Button variant="secondary" href={contactTextHref}>Text {contactPhone}</Button>   {/* sms: → plain <a> */}
<Button size="lg" href="/makeyourquote" arrow>Get a price</Button>
<Button type="submit" fullWidth>Send</Button>                                      {/* no href → <button> */}
```
Props: `href?` (`/path` → `next/link`; `sms:`, `tel:`, `mailto:`, `https:`, `#hash` → `<a>`; none → `<button type="button">`),
`variant?: 'primary'|'secondary'|'inverse'|'heroPrimary'|'heroSecondary'`, `size?: 'md'|'lg'` (48px / 54px, 17px text),
`arrow?` (appends `→`), `fullWidth?`, `className?`, plus normal anchor/button attributes.
- `primary` / `secondary` / `inverse` map to `.btn-primary` / `.btn-secondary` / `.btn-secondary-inverse` in globals.css.
  `primary` turns white on `bg-brand`, `bg-brand-600`, the green-gradient panels and inside `.page-hero`;
  `secondary` turns into a white outline inside `.page-hero`. `inverse` is for green/dark bands outside `.page-hero`.
- `heroPrimary` / `heroSecondary` are the homepage hero's hand-built pair on the green band (white button with
  shadow; white outline). Inside `PageHero` use `primary` / `secondary` with `size="lg"` instead.
- Button labels: "Get a price" for `/makeyourquote`, "Text (704) 862-9256" for SMS. Never "Buy now", "Add to cart" or "Checkout": the site is quote-only.

### TextLink
`<TextLink href="/industries/retail" tone?="light"|"dark">retail</TextLink>`: semibold green underline, hover ink
(`dark`: white, hover white/80).

### ArrowLink / ArrowLabel / Arrow
```tsx
<ArrowLink href="/catalog/custom">See every size</ArrowLink>                {/* standalone link */}
<ArrowLabel className="mt-auto pt-5">Price this bag</ArrowLabel>             {/* inside a link card (group) */}
```
The `→` is a text glyph that nudges right on `group-hover` (`motion-reduce` disables it). No icon library.

### Card
```tsx
<Card>Static content</Card>
<Card href="/catalog/pharmacy" as="li">…</Card>
```
Props: `href?` (whole card is the link: green border + `shadow-card-hover` on hover, green focus outline, adds `group`),
`as?: 'div'|'li'|'article'`, `padding?: 'md'|'none'` (`p-5 sm:p-6`), `className?`. Base `rounded-xl border border-line bg-white`.
`CARD_BASE` and `CARD_LINK` class strings are exported for custom layouts.

### ProductCard
```tsx
<ul className="mt-10 grid gap-5 sm:grid-cols-3">
  <ProductCard
    href="/makeyourquote?item=25"
    image={{ src: '/catalog/custom/1-color/CBC-25-FC1C.webp', alt: 'White paper #25 bag printed with a sample 1 color logo' }}
    title="1 color"
    meta="#25 shown"
    description="The classic logo bag."
    cta="Price this bag"
  />
</ul>
```
Props: `href`, `image: {src, alt, objectPosition?, maxWidth?, sizes?}`, `title`, `meta?`, `description?`, `cta`,
`reveal?` (default true), `headingLevel?: 2|3|4`, `as?: 'li'|'div'`, `className?`.

### ProductPhoto / GalleryPhoto
```tsx
<ProductPhoto src={src} alt={alt} maxWidth={190} objectPosition="64% 50%" />
<GalleryPhoto src="/catalog/college/….JPG" alt="Pharmacy bag printed in blue" />
```
`ProductPhoto`: 3:5 frame, `next/image fill` + `object-cover`, hover zoom on a `group` parent. Props `src`, `alt`,
`maxWidth?` (210), `objectPosition?`, `sizes?` (`(min-width: 640px) 30vw, 80vw`), `zoomOnHover?` (true),
`framed?` (true: white well with bottom hairline), `priority?` (only for the first above-the-fold image), `className?`.
`GalleryPhoto`: real photo, `rounded-lg object-cover`, fixed `width`/`height` (260×340), `sizes?` ("260px"),
`className?` (display size; default the photo strip's 200×260 → 260×340).

### PriceTable / SpecList
```tsx
<SpecList className="mt-4" rows={[{ label: 'Size', value: '6" × 3-1/2" × 11"' }, { label: 'Minimum order', value: '6,000 bags' }]} />
<PriceTable className="mt-4" bands={bands} />
```
`PriceTable` props: `bands: {quantity, price}[]`, `caption?` ("Price per 1,000 bags"), `highlightLast?` (true), `unit?` ("bags"), `className?`.
Build `bands` from `data/makeYourQuoteProducts.json` the same way SizeLineup does; never type prices into a page.
`SpecList` props: `rows: {label, value}[]`, `className?`.
The full size/price card stays in `components/home/SizeLineup.tsx` (`SizeLineup`, `DISPENSARY_LINEUP`): import it, don't copy it.

### FactsBand
`<FactsBand facts={[{ value: 'Since 1955', label: 'Family-made paper bags' }]} tone?="green"|"hero" />`. The fact row
along the bottom of a green hero (2 columns, 4 from md). `green` for a `bg-brand` band, `hero` inside `.page-hero`.
Only true facts (see TrustList).

### Callout
```tsx
<Callout className="mt-12" action={<Button href="/makeyourquote">Get a price</Button>}>
  Our white paper is 45% post-consumer recycled.
</Callout>
```
Props: `children` (inline content; rendered in a `<p>`), `action?`, `className?`. White card, text left, button right.
**The Footer already renders the big green closing CTA band on every page** ("See your price in about 2 minutes."
with Get a price / Text buttons). Never add a page-level closing CTA band; end the last section with a Callout instead.

### FaqAccordion / FaqSection
```tsx
<StructuredData data={buildFaqJsonLd(faqItems)} />   {/* the page keeps its own JSON-LD */}
<FaqSection
  title="Common questions"
  intro="Something else on your mind? Text us and a person on our team will answer."
  items={faqItems}
  action={<Button variant="secondary" href={contactTextHref} className="mt-6">Text {contactPhone}</Button>}
/>
<FaqAccordion items={[{ question: 'What is the minimum order?', answer: <>4 cases per size. <TextLink href="/makeyourquote">Get a price</TextLink>.</> }]} />
```
`FaqAccordion` props: `items: {question: string, answer: ReactNode | string}[]`, `className?`. Native `<details>`;
string answers render in `<p>`, nodes in `<div>`. **Neither component emits JSON-LD.** Keep the page's existing
`StructuredData` exactly as it is. `FaqSection` props: `title`, `intro?`, `items`, `action?`, `id?` (white section, top hairline, two columns).
(`components/seo/FaqSection.tsx` is a different, older component used by the industry pages.)

### Steps
`<Steps className="mt-10" steps={[{ title: 'Get a price', detail: '…' }]} columns?={3} numberSize?="lg" reveal? headingLevel?={3} />`.
Big green numeral over a 2px ink rule.

### PageHero
```tsx
<PageHero
  breadcrumbs={<Breadcrumbs items={[{ label: 'Catalog', href: '/catalog' }, { label: 'Pharmacy bags' }]} />}
  title="Pharmacy bags"                       // keep the page's existing H1 text
  lede="Stock Rx designs with no minimum, or your logo on every bag."
  actions={<>
    <Button size="lg" href="/makeyourquote" arrow>Get a price</Button>
    <Button size="lg" variant="secondary" href={contactTextHref}>Text {contactPhone}</Button>
  </>}
  note="Prices online, no sales call needed."
  aside={<ProductPhoto src="…" alt="…" framed={false} priority />}
/>
```
Props: `title`, `eyebrow?`, `lede?`, `actions?`, `note?`, `breadcrumbs?`, `aside?`, `asideTone?: 'dark'|'light'`
(`light` wraps the aside in `.on-light`), `facts?`, `titleId?`, `className?`.
Built on `.page-hero` (green band, serrated bottom edge, colour flips, high-contrast overrides), with the homepage hero
padding (`pb-12 pt-8 md:pb-16 md:pt-12`) and a `lg:grid-cols-[1.1fr_0.9fr]` split when there is an aside.
Inner-page H1 uses `size="page"` (40 → 48 → 60px, max 22ch); see DECISIONS.md. Lede and note use `.muted-text`
(≈ white/85 on the hero; dark in high-contrast mode). Don't put `text-white/…` on hero copy: it disappears in high-contrast mode.

### Breadcrumbs
`<Breadcrumbs tone?="hero"|"light" items={[{ label: 'Catalog', href: '/catalog' }, { label: '#25' }]} />`.
`<nav aria-label="Breadcrumb">`, `/` separators, last item `aria-current="page"`. **No JSON-LD**: pages that already
output BreadcrumbList keep it; pages that don't must not gain it.

### TrustList
```tsx
<TrustList />                                               {/* all verified facts */}
<TrustList facts={['since1955', 'proofFirst', 'freight']} tone="dark" columns={2} />
```
Props: `facts?: TrustFactKey[]`, `tone?: 'light'|'dark'|'hero'`, `columns?: 1|2`, `className?`.
The strings live in `trustFacts.ts` (`TRUST_FACTS`) and are the **only** trust claims the site may make:

- Family bag makers since 1955 (NC and NJ)
- About 700 NJ and 500 NY pharmacies and vet clinics served
- 45% post-consumer recycled paper (meets NJ 40% law)
- Proof approval before anything prints
- No freight charge on 8+ cases (fuel surcharge only)
- Blank stock bags ship same day if ordered before 2pm ET
- Blind dropship available

Never invent testimonials, ratings, review counts, customer logos, awards or other stats.

### Helpers
`cx(...classes)` joins class names (no conflict resolution, so don't pass two values for one property).
`SmartLink` / `isInternalHref` pick `next/link` or `<a>`.

## Page recipe

```
PageHero                                   green band, H1 (existing text), lede, Get a price + Text buttons
Section (cream)  → SectionHeading → content (cards / Steps / SpecList / PriceTable)
Section tone="white" border="y" → SectionHeading → content
Section (cream)  → … alternate cream / white …
FaqSection (white, border top)             + the page's own <StructuredData> for FAQ JSON-LD, unchanged
  …the last section ends with <Callout action={<Button href="/makeyourquote">Get a price</Button>}>
Footer (automatic)                         provides the closing green CTA band; do not add another
```

Header, top trust bar, footer, mobile CTA bar and accessibility controls come from `SiteChrome` on every non-admin
page. Pages never render their own.

## Rules

1. **No one-off colours, fonts or spacing.** Use the tokens above and the component props. No new hex values,
   no `font-serif`, no gold, no `rounded-[2rem]` panels, no gradient CTA panels, no `font-black` headings.
2. **Keep every page's H1 text** exactly. Restyle, don't rewrite.
3. **Keep metadata and JSON-LD untouched**: titles, meta descriptions, canonicals, `StructuredData`, sitemap, robots, URLs/slugs.
   No component here emits structured data.
4. **Never change data**: prices, case quantities, minimums, product data, the feed, the $75 artwork fee.
   Prices come from the data files.
5. **Quote-only site**: CTAs go to `/makeyourquote` (or SMS/phone/contact). No cart, buy-now or checkout language.
6. **Trust facts** only from `trustFacts.ts`.
7. **Images** via `next/image` with `sizes`, lazy by default (`priority` only for the one above-the-fold hero image),
   and either `width`/`height` or `fill` inside a sized/aspect-ratio box so nothing shifts while loading. Descriptive `alt`;
   `alt=""` only for decorative duplicates.
8. **Interaction**: rely on the global `:focus-visible` ring or add `focus-visible:outline-brand` (white on green);
   guard any transition or transform with `motion-reduce:transition-none` / `motion-safe:`. Touch targets ≥ 44px.
9. **Server components** unless the piece needs state. Don't add icon libraries; use text glyphs (`→`, `+`) or inline SVG.
10. **Page agents consume, they don't edit** `components/ui/`, `globals.css` or `tailwind.config.js`. Log change requests
    in `DECISIONS.md` → "Judgment calls → Shared-component change requests".
