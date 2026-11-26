# Design audit: make every page match the homepage

Branch `redesign/sitewide-match-home` (git worktree at `/root/bagco-redesign`, branched from `site-redesign` @ `2d8c0da`). This is a read-only audit; nothing here has been changed in code yet. Owner decisions and judgment calls are logged in `DECISIONS.md`.

## Project map

- **Framework:** Next.js **14.2.35** (from `node_modules/next/package.json`; `package.json` pins `"next": "^14.0.0"`), **App Router** (`app/`). There is no `pages/` directory.
- **Styling:** Tailwind CSS (`tailwind.config.js`) plus one global stylesheet, `app/globals.css`. Legacy Tailwind names are remapped in the config: `accent-*` points to the brand green, `kraft-*` to neutral greys, `font-serif` to the display face, `cream` to `#FAF6F0`. Old pages therefore already pick up the new palette, but keep off-system shapes (2xl/3xl radii, uppercase micro-labels, `font-black`).
- **Fonts:** `app/layout.tsx` loads DM Sans (`--font-sans`) and Archivo with the `wdth` axis (`--font-display`) through `next/font`, both set on `<body>`.
- **Root layout:** `app/layout.tsx` holds site metadata, sitewide JSON-LD and analytics (Microsoft Clarity plus a visitor beacon), and wraps every page in `components/SiteChrome.tsx`.
- **SiteChrome** (`components/SiteChrome.tsx`, client): on `/admin/**` it renders only a bare `<main>`. Everywhere else it renders, in order: skip link → the dark top trust bar (`bg-[#1A1A1A]`, "Family-made in Monroe, NC since 1955 · No freight charge on 8+ cases · You approve a proof before we print") → `components/Navbar.tsx` (header) → `components/CouponDropDown.tsx` (floating "Get Employee Pricing" on pricing paths) → `<main id="main-content" class="site-surface">` → `components/AccessibilityControls.tsx` (floating a11y widget) → `components/MobileCtaBar.tsx` (sticky mobile CTA) → `components/Footer.tsx` (green closing CTA band "See your price in about 2 minutes." + link columns + copyright).
- **Header:** `components/Navbar.tsx`. **Footer:** `components/Footer.tsx`. **Contact constants:** `components/siteConfig.ts` (phone, email, address "912 Houston Drive, Monroe, NC 28110", hours).
- **Homepage:** `app/page.tsx` + `components/home/{AudienceHome,InkBag,PhotoStrip,SizeLineup}.tsx`.
- **Shared design-system components:** `components/ui/` does **not** exist yet; it is proposed below.
- **Section-level shared components already in use:** `components/seo/{IndustryHubPage,IndustryCityPage,CityHubPage,FaqSection,RelatedIndustryLinks,StructuredData}.tsx`, `components/{IndustryLandingPage,IndustrySolutionsSection,SeoLandingPage,BlogPostTemplate,NewsletterSignup,FallbackImage}.tsx`, `components/catalog/*Client.tsx`.
- **Unused components (imported nowhere):** `components/AppleStory.tsx`, `components/LeadDock.tsx`, `components/GenericQuoteTool.tsx`, `components/QuickQuoteForm.tsx`.
- **Out of scope:** `app/admin/**` and `components/admin/**` (internal portal), `app/api/**`, `app/sitemap.ts`, the text route handlers `app/bags.txt/route.ts`, `app/bags-prices.txt/route.ts` and `app/s/[slug]/route.ts`.
- **Missing:** `app/not-found.tsx`, `app/error.tsx` and `app/global-error.tsx` do not exist, so the default Next.js 404 renders.
- **Build constraint:** the VPS has 2 GB RAM. Only one `next build` or dev server may run at a time. `npm run build` also runs `scripts/seo/check-meta.mjs` and `scripts/generate-feed.mjs` first.

## Route inventory

Each route is assigned to exactly one group. Where two group audits both covered a route, the owner chosen here wins (returns → legal; gallery, samples, request-sample → info; products → catalog; partners/dropship and local/[city] → industry).

| Route | Group | Page file | Sample URL |
|---|---|---|---|
| `/` | shared (homepage) | `app/page.tsx` | `/` (also `/?for=dispensaries` etc.) |
| `/catalog` | catalog | `app/catalog/page.tsx` (+ `app/catalog/layout.tsx`) | `/catalog` |
| `/catalog/custom` | catalog | `app/catalog/custom/page.tsx` | `/catalog/custom` |
| `/catalog/pharmacy` | catalog | `app/catalog/pharmacy/page.tsx` (+ layout) | `/catalog/pharmacy` |
| `/catalog/veterinary` | catalog | `app/catalog/veterinary/page.tsx` (+ layout) | `/catalog/veterinary` |
| `/catalog/retail-bags` | catalog | `app/catalog/retail-bags/page.tsx` | `/catalog/retail-bags` |
| `/catalog/retail-bags/[slug]` | catalog | `app/catalog/retail-bags/[slug]/page.tsx` | `/catalog/retail-bags/thank-you-t-shirt-bags` |
| `/catalog/[folder]/[sku]` | catalog | `app/catalog/[folder]/[sku]/page.tsx` | `/catalog/pharmacy/gs` |
| `/catalog/[folder]/[sku]/[size]` | catalog | `app/catalog/[folder]/[sku]/[size]/page.tsx` | `/catalog/pharmacy/gs/22` |
| `/catalog/products/[slug]` | catalog (redirect, no UI) | `app/catalog/products/[slug]/page.tsx` | `/catalog/products/pharmacy-bag-gs-design` (308 → `/catalog/pharmacy/gs`) |
| `/products` | catalog | `app/products/page.tsx` | `/products` |
| `/products/[slug]` | catalog (redirect, no UI) | `app/products/[slug]/page.tsx` | `/products/pharmacy-bag-gs-design` (308 → `/catalog/pharmacy/gs`) |
| `/dispensaries` | industry | `app/dispensaries/page.tsx` | `/dispensaries` |
| `/dispernys` | industry (redirect, no UI) | `app/dispernys/page.tsx` | `/dispernys` (308 → `/dispensaries`) |
| `/dispensary-bags` | industry | `app/dispensary-bags/page.tsx` | `/dispensary-bags` |
| `/dispensary-bags/[city]` | industry | `app/dispensary-bags/[city]/page.tsx` | `/dispensary-bags/charlotte-nc` |
| `/pharmacy-bags` | industry | `app/pharmacy-bags/page.tsx` | `/pharmacy-bags` |
| `/pharmacy-bags/[city]` | industry | `app/pharmacy-bags/[city]/page.tsx` | `/pharmacy-bags/charlotte-nc` |
| `/veterinary-bags` | industry | `app/veterinary-bags/page.tsx` | `/veterinary-bags` |
| `/veterinary-bags/[city]` | industry | `app/veterinary-bags/[city]/page.tsx` | `/veterinary-bags/bend-or` |
| `/smoke-shop-bags` | industry | `app/smoke-shop-bags/page.tsx` | `/smoke-shop-bags` |
| `/smoke-shop-bags/[city]` | industry | `app/smoke-shop-bags/[city]/page.tsx` | `/smoke-shop-bags/boulder-co` |
| `/industries` | industry | `app/industries/page.tsx` | `/industries` |
| `/industries/pharmacies` | industry | `app/industries/pharmacies/page.tsx` | `/industries/pharmacies` |
| `/industries/veterinary` | industry | `app/industries/veterinary/page.tsx` | `/industries/veterinary` |
| `/industries/smoke-shops` | industry | `app/industries/smoke-shops/page.tsx` | `/industries/smoke-shops` |
| `/industries/retail` | industry | `app/industries/retail/page.tsx` | `/industries/retail` |
| `/industries/distributors` | industry (redirect, no UI) | `app/industries/distributors/page.tsx` | `/industries/distributors` (→ `/distributors`) |
| `/distributors` | industry | `app/distributors/page.tsx` | `/distributors` |
| `/local/[city]` | industry | `app/local/[city]/page.tsx` | `/local/charlotte-nc` |
| `/custom-pharmacy-paper-bags` | industry | `app/custom-pharmacy-paper-bags/page.tsx` | `/custom-pharmacy-paper-bags` |
| `/independent-pharmacy-packaging` | industry | `app/independent-pharmacy-packaging/page.tsx` | `/independent-pharmacy-packaging` |
| `/pharmacy-paper-bags-wholesale` | industry | `app/pharmacy-paper-bags-wholesale/page.tsx` | `/pharmacy-paper-bags-wholesale` |
| `/made-in-usa-paper-bags` | industry | `app/made-in-usa-paper-bags/page.tsx` | `/made-in-usa-paper-bags` |
| `/partners/dropship` | industry (noindex) | `app/partners/dropship/page.tsx` (+ layout) | `/partners/dropship` |
| `/makeyourquote` | quote | `app/makeyourquote/page.tsx` | `/makeyourquote` (deep link `/makeyourquote?item=25`) |
| `/generic-bag-quote` | quote (redirect, no UI) | `app/generic-bag-quote/page.tsx` | `/generic-bag-quote` (→ `/makeyourquote`) |
| `/about` | info | `app/about/page.tsx` | `/about` |
| `/contact` | info | `app/contact/page.tsx` (+ layout) | `/contact` |
| `/manufacturing` | info | `app/manufacturing/page.tsx` | `/manufacturing` |
| `/shipping` | info | `app/shipping/page.tsx` | `/shipping` |
| `/payments` | info | `app/payments/page.tsx` | `/payments` |
| `/custom-printing` | info | `app/custom-printing/page.tsx` | `/custom-printing` |
| `/samples` | info (noindex) | `app/samples/page.tsx` | `/samples` |
| `/request-sample` | info | `app/request-sample/page.tsx` (+ layout) | `/request-sample` |
| `/gallery` | info | `app/gallery/page.tsx` (+ layout) | `/gallery` |
| `/blog` | blog | `app/blog/page.tsx` | `/blog` |
| `/blog/how-many-pharmacy-bags-per-case` | blog | `app/blog/how-many-pharmacy-bags-per-case/page.tsx` | same as route |
| `/blog/rx-bag-sizes-chart` | blog | `app/blog/rx-bag-sizes-chart/page.tsx` | same as route |
| `/blog/dispensary-exit-bag-requirements` | blog | `app/blog/dispensary-exit-bag-requirements/page.tsx` | same as route |
| `/blog/child-resistant-vs-standard-pharmacy-bags` | blog | `app/blog/child-resistant-vs-standard-pharmacy-bags/page.tsx` | same as route |
| `/blog/how-to-order-custom-printed-paper-bags` | blog | `app/blog/how-to-order-custom-printed-paper-bags/page.tsx` | same as route |
| `/blog/veterinary-bag-sizes-guide` | blog | `app/blog/veterinary-bag-sizes-guide/page.tsx` | same as route |
| `/blog/buying-direct-vs-distributor-pharmacy-bags` | blog | `app/blog/buying-direct-vs-distributor-pharmacy-bags/page.tsx` | same as route |
| `/blog/custom-bag-lead-times` | blog | `app/blog/custom-bag-lead-times/page.tsx` | same as route |
| `/terms` | legal | `app/terms/page.tsx` | `/terms` |
| `/privacy-policy` | legal | `app/privacy-policy/page.tsx` | `/privacy-policy` |
| `/returns` | legal | `app/returns/page.tsx` | `/returns` |
| 404 (unmatched URL) | legal | **missing**: `app/not-found.tsx` (to be created by the legal agent) | `/this-page-does-not-exist` |
| `/s/[slug]` | skip (route handler, no UI) | `app/s/[slug]/route.ts` | `/s/anything` (plain-text 404; `data/short-links.json` is empty) |
| `/bags.txt`, `/bags-prices.txt` | skip (text route handlers) | `app/bags.txt/route.ts`, `app/bags-prices.txt/route.ts` | `/bags.txt` |
| `/admin/**` | skip (internal portal) | `app/admin/**` | n/a |

## Homepage design system

Taken from the code in `/root/bagco-redesign`: `app/page.tsx`, `components/home/{AudienceHome,InkBag,PhotoStrip,SizeLineup}.tsx`, `components/{Navbar,Footer,SiteChrome,MobileCtaBar,CouponDropDown}.tsx`, `app/layout.tsx`, `app/globals.css`, `tailwind.config.js` and `components/siteConfig.ts`. The baseline screenshot `redesign-screenshots/before/home-desk.png` was checked against it.

**Screenshot finding to act on.** In `home-desk.png` the print-option cards ("Print in one, two, or three colors") and the numbered steps ("How ordering works") are blank, though their headings and the footnote line show. Both of those use `.reveal`. `.reveal` is a scroll-driven animation (`animation-timeline: view()` with `both` fill), so a full-page capture leaves elements outside the viewport at `opacity:0`. Real users scrolling the page are fine, but every screenshot comparison will be misleading. The SizeLineup price cards also use `.reveal` and did render in this capture. The sticky header in the middle of the image and the visible "Skip to main content" link are also capture artifacts. Verification should either disable `.reveal` (emulate `prefers-reduced-motion: reduce`, or add `html.a11y-reduce-motion`) or scroll through the page before capturing.

### 1. Colors

The homepage uses **hard-coded hex values in Tailwind arbitrary classes**. The CSS variables and Tailwind tokens hold the same values for older pages.

| Value | Token / var | Role and where |
|---|---|---|
| `#1E4D2B` | `brand-600`, `accent-500/600`, `--brand-rgb 30,77,43`, `--btn-bg`, `--kicker`, `--ring-rgb` | Main brand green. Hero band `bg-[#1E4D2B]` (AudienceHome). Footer `bg-brand-600`. Text-link and arrow-link color `text-[#1E4D2B]`. Step numbers, prices, FAQ "+" icon, focus outlines `focus-visible:outline-[#1E4D2B]`, card hover border, logo svg, active mobile nav pill `bg-[#1E4D2B] text-white`, serrated-edge SVG fill `%231E4D2B` |
| `#173C22` | `brand-700`, `--btn-bg-hover` | Primary button hover. InkBag panel surface `bg-[#173C22]` (darker card inside the hero) |
| `#1A1A1A` | `ink`, `--ink-rgb`, `--foreground-rgb` | Headings `text-[#1A1A1A]` and body text. Top trust bar `bg-[#1A1A1A]`. PhotoStrip dark band `bg-[#1A1A1A]`. Step rule `border-t-2 border-[#1A1A1A]`. Shelf line in SizeLineup. Link hover color `hover:text-[#1A1A1A]` |
| `#3D3D39` | `--muted-rgb 61,61,57`, `muted` | Body / supporting paragraphs `text-[#3D3D39]` on light backgrounds |
| `#5F5F5A` | (no token) | Secondary meta and small print: `text-sm text-[#5F5F5A]` footnotes, "#25 shown", ruler labels, table caption eyebrow, nav tagline "Made in USA since 1955", "Call or text" label |
| `#E3E3DE` | `--line` | Every hairline border and divider: cards, sections `border-b/border-t border-[#E3E3DE]`, FAQ `divide-[#E3E3DE]`, dropdown, header bottom border, table row borders |
| `#D9D9D2` | (no token; `.btn-quiet` border) | Input and hamburger borders in the Navbar |
| `#FAF6F0` | `cream`, `--background-rgb 250,246,240` | Page background (`body`, `.site-surface`). The alternating "off-white" sections on home are this color, because they set no background |
| `#FFFFFF` | `--surface-rgb` | Alternating white sections `bg-white` (print options, FAQ), cards, header |
| `#F3F3EF` / `#EFEFEA` / `#F1F1EC` | none | Hover tints. `#F3F3EF`: dropdown and mobile-link hover. `#EFEFEA`: `.nav-chip:hover` and search button hover. `#F1F1EC`: white-button hover on green |
| `#EEF4EF` | `accent-50`-ish, `--btn2-bg-hover` | `.btn-secondary` hover |
| `#EDEDE8`, `#C9C9C1`, `#8C8C86` (`kraft-500`), `#B9BAB4` | none | SizeLineup drawing: inch grid lines, dashed 5"/10" rulers, height dimension line, bag bottom fold |
| `#E6E7E2`, `#D5D6D0`, `#ECECE8`, `#F3F3EF` | none | InkBag SVG paper shading |
| `white/70`, `/75`, `/80`, `/85`, `/60`, `/65` | none | Text on green and dark bands. `/85`: hero lede. `/75`: hero microcopy, fact labels, InkBag labels, footer small text. `/80`: footer lede. `/70`: PhotoStrip lede, "Show bags for". `/60`: footer column headings. `/65`: copyright row |
| `white/15`, `white/10`, `white/60`, `black/25` | none | Dividers on green `border-white/15`. InkBag border `border-white/10`. Outline button on green `border-white/60`. Audience toggle track `bg-black/25` |
| `#C0392B` | none | Error text only (CouponDropDown) |
| Legacy gold `#B5813A`, `#C4935A`, `rgba(196,147,90,…)`, `#F4E8D8`, `#5F4D33`, `#7A6548`, `#7A603D` | `accent-*` now remapped to green | **Not on home.** Remains in globals.css: `.story-*`, `.lead-dock*`, `.mobile-sticky-cta` border, `.quote-pdf-*`. Also in high-contrast selectors that target old classes |

Shadows use `rgba(26,26,26,…)` (neutral) on home. The coupon and old components use `rgba(30,77,43,…)` (green-tinted).

### 2. Typography

- **Families** (`app/layout.tsx`): DM Sans → `--font-sans` (body, `font-sans`). Archivo with the `wdth` axis → `--font-display`. Both variables sit on `<body>`. Tailwind: `font-sans`, `font-display`, and `font-serif`, which is legacy and now aliased to display.
- **Global heading rule** (globals.css L73–90): `h1,h2,h3,.font-serif { font-family: display; font-weight:800; font-stretch:78%; letter-spacing:-0.015em; line-height:1.05 }`, plus `color: rgb(var(--ink-rgb)); text-wrap: balance` on h1–h3. So **every h3 on the site is already condensed display at weight 800**, even with no classes.
- **Body**: `line-height:1.6`, antialiased, color `#1A1A1A`.
- **font-stretch**: headings use `style={{ fontStretch: '78%' }}` inline. That repeats the global rule but is needed on spans and `<p>` elements. The wordmark uses `'82%'`. Footer column h3s reset to `fontStretch: '100%'` with `font-sans`.

| Role | Exact classes (homepage) |
|---|---|
| H1 (hero, on green) | `mt-8 font-display text-[2.9rem] font-extrabold leading-[0.94] tracking-[-0.02em] sm:text-6xl md:mt-10 lg:text-[4.75rem]` + `style={{fontStretch:'78%', color:'#FFFFFF'}}` |
| H2 section (light) | `font-display text-4xl font-extrabold tracking-[-0.01em] text-[#1A1A1A] sm:text-5xl` + `fontStretch 78%` (repeated 4× in home: AudienceHome, print, steps, FAQ) |
| H2 on dark band (PhotoStrip) | `font-display text-3xl font-extrabold tracking-[-0.01em] sm:text-4xl` + `color:#FFFFFF` |
| H2 closing CTA (Footer) | `font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.02em] text-white md:text-6xl` |
| H3 card title | `text-3xl text-[#1A1A1A]` (print card). `font-display text-4xl font-extrabold text-[#1A1A1A]` (SizeLineup item #) |
| H3 step | `mt-3 text-2xl text-[#1A1A1A]` |
| Big number / stat | Step number: `font-display text-6xl font-extrabold text-[#1E4D2B]` + stretch 78%. Fact value: `block font-display text-2xl font-extrabold text-white sm:text-[1.75rem]`. Price: `font-display text-2xl font-extrabold text-[#1E4D2B]` |
| Lede | `mt-4 max-w-2xl text-lg text-[#3D3D39]`. Hero: `mt-6 max-w-[34rem] text-lg leading-relaxed text-white/85` |
| Body | `text-[#3D3D39]` (default size 16px), often `mt-2 max-w-sm` or `max-w-2xl` |
| Small / footnote | `mt-6 text-sm text-[#5F5F5A]`. Drawing caption: `mt-3 text-xs text-[#5F5F5A]` |
| Eyebrow / label | Table caption: `text-xs font-bold uppercase tracking-[0.08em] text-[#5F5F5A]`. Mobile nav group: `text-xs font-bold uppercase tracking-[0.12em] text-[#5F5F5A]`. Footer column: `text-xs font-bold uppercase tracking-[0.14em] text-white/60`. Legacy `.kicker`: `text-xs font-bold uppercase tracking-[0.14em]` color `var(--kicker)`. **The homepage has no eyebrow above its H2s**; eyebrows appear only as table and nav labels. |
| Legacy heading classes | `.heading-display` (2.6rem→md:6xl, lh 0.98, -0.02em; inside `.page-hero` it is `clamp(2.35rem,2.6vw+1.2rem,4rem)`, max 22ch). `.section-title` (3xl→md:2.75rem, lh 1.02). Both are close to the home H1/H2 but **not identical**: section-title tops out at 2.75rem, home H2 at 3rem/`text-5xl` |

### 3. Spacing, layout, grids

- `.section-container` (globals L332): `@apply mx-auto w-full max-w-[1200px] px-5 md:px-8;`, overridden at ≤768px to `padding-left/right: 1rem` (L866). Used by nav, every section and the footer.
- **Section padding**: the standard is `py-16 md:py-24`. Hero: `pb-12 pt-8 md:pb-16 md:pt-12`. Facts strip: `py-7 md:py-8`. PhotoStrip: `py-10 md:py-14`. Footer: `py-14 md:py-20`.
- **Section rhythm** (alternating backgrounds): green hero → cream (sizes) → `#1A1A1A` (photos) → white with `border-b border-[#E3E3DE]` (print) → cream (steps) → white with `border-t` (FAQ) → green footer. Sections sit edge to edge. A white section wraps an inner `div.section-container py-16 md:py-24`; a cream section puts `section-container` directly on the `<section>`.
- **Vertical gaps**: heading→lede `mt-4`, heading block→content `mt-10`, content→footnote `mt-6`, steps→callout `mt-12`, buttons `mt-8 flex flex-wrap gap-3`, microcopy `mt-5`.
- **Grid patterns**:
  - Heading row with a right-hand link: `grid gap-4 md:grid-cols-[1fr_auto] md:items-end`
  - Hero split: `grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16`
  - 3-up cards: `mt-10 grid gap-5 sm:grid-cols-3`. SizeLineup uses `sm:gap-10`.
  - Steps: `mt-10 grid gap-8 md:grid-cols-3 md:gap-10`
  - FAQ split: `grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`. The dispensary page uses `[0.85fr_1.15fr]`.
  - Facts: `grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4 md:gap-x-10`
  - Footer: `grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr]` (CTA) and `lg:grid-cols-[1.3fr_1fr_1fr_1fr]` (links)
- **Max text widths**: `max-w-2xl` (ledes and answers), `max-w-sm` (step text, FAQ intro), `max-w-[34rem]` (hero lede), `max-w-xl` (footer lede).

### 4. Radius, shadow, borders

- **Radius**: cards and panels `rounded-xl` (12px). InkBag panel `rounded-2xl`. Buttons and toggle 8px (`rounded-lg`, `border-radius:8px`). Toggle items `rounded-md`. Photos `rounded-lg`. SizeLineup frame `rounded-t-xl`. Legacy `.tonal-panel` 14px; `.story-media` 28px (unused).
- **Shadows**: home cards are flat at rest. Hover shadow `hover:shadow-[0_14px_34px_rgba(26,26,26,0.10)]` (= `--shadow-pop`). Dropdown and search `shadow-[0_12px_32px_rgba(0,0,0,0.1)]`. White hero button `shadow-[0_8px_24px_rgba(0,0,0,0.18)]`. `.btn-primary`: `0 1px 0 rgba(0,0,0,.04), 0 6px 16px rgba(0,0,0,.12)`. Bag drawing `drop-shadow-[0_6px_10px_rgba(26,26,26,0.10)]`. Legacy `--shadow-soft: 0 1px 2px rgba(26,26,26,.04)`.
- **Borders and dividers**: 1px `#E3E3DE` everywhere. A 2px `#1A1A1A` rule as the step top border and the shelf line. `border-white/15` on green. FAQ `divide-y divide-[#E3E3DE] border-y border-[#E3E3DE]`.
- **Serrated paper edge**: `.edge-serrated` (hero; 8px green triangles below) and `.edge-serrated-top` (footer; above). `.page-hero::after` draws the same edge for inner pages.

### 5. Buttons and links (CSS quoted from globals.css)

```css
.btn-primary,.btn-secondary,.btn-secondary-inverse,.btn-quiet {
  @apply inline-flex min-h-[48px] items-center justify-center gap-2 px-6 py-2.5 text-[15px] font-bold;
  border-radius: 8px; border: 2px solid transparent; line-height: 1.2; }
.btn-primary { border-color: var(--btn-bg); background: var(--btn-bg); color: var(--btn-fg);
  box-shadow: 0 1px 0 rgba(0,0,0,0.04), 0 6px 16px rgba(0,0,0,0.12); }
.btn-primary:hover { border-color: var(--btn-bg-hover); background: var(--btn-bg-hover); color: var(--btn-fg); }
.btn-primary:active, .btn-secondary:active { transform: translateY(1px); }
.bg-brand-600 .btn-primary, .bg-brand-700 .btn-primary, .bg-\[\#1E4D2B\] .btn-primary, .bg-\[\#1e4d2b\] .btn-primary
  { border-color:#fff; background:#fff; color: rgb(var(--brand-rgb)); box-shadow:none; }   /* hover → #f1f1ec */
.btn-secondary { border-color: var(--btn2-border); background: var(--btn2-bg); color: var(--btn2-fg); }
.btn-secondary:hover { background: var(--btn2-bg-hover); color: var(--btn2-fg); }
.btn-secondary-inverse { border-color: rgba(255,255,255,0.6); background: transparent; color:#fff; }
.btn-secondary-inverse:hover { border-color:#fff; background: rgba(255,255,255,0.08); }
.btn-quiet { border-color:#d9d9d2; background:transparent; color: rgb(var(--brand-rgb)); }  /* hover border brand */
```

- `:root` defaults: `--btn-bg rgb(30,77,43)`, `--btn-bg-hover #173c22`, `--btn-fg #fff`, `--btn2-bg #fff`, `--btn2-fg/--btn2-border rgb(30,77,43)`, `--btn2-bg-hover #eef4ef`. `.page-hero` flips these to white/transparent; `.on-light` restores them.
- **Focus**: global `:focus-visible { outline: 2px solid rgba(var(--ring-rgb),0.75); outline-offset: 2px }`. Home components add explicit `focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D2B]`, or `outline-white` on green. Global transition: `a,button,input,textarea,select { transition: color/bg/border/box-shadow/opacity 160ms ease }`.
- **Hero buttons are hand-written, not `.btn-*`**:
  - Primary: `inline-flex min-h-[54px] items-center gap-2 rounded-lg bg-white px-7 text-[17px] font-bold text-[#1E4D2B] shadow-[0_8px_24px_rgba(0,0,0,0.18)] hover:bg-[#F1F1EC] focus-visible:… outline-white`, followed by `<span aria-hidden="true">→</span>`
  - Secondary: `inline-flex min-h-[54px] items-center rounded-lg border-2 border-white/60 px-7 text-[17px] font-bold text-white hover:border-white hover:bg-white/10 …`
  - The large-size variant elsewhere is `btn-primary min-h-[54px] px-7 text-[17px]` (dispensaries) and `min-h-[54px] px-8 text-base` (footer).
- **Underline link**: `font-semibold text-[#1E4D2B] underline decoration-1 underline-offset-4 hover:text-[#1A1A1A]` (3× on home, plus 6 other files).
- **Arrow link** (inside a card that is itself a link, `group`): `mt-auto inline-flex items-center gap-1.5 pt-5 font-bold text-[#1E4D2B]` with `<span aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none">→</span>`.
- **Footer link**: `.footer-link { color:#faf6f0 }`, `:hover { opacity:.7 }`.
- **Nav chip**: `.nav-chip` `my-auto inline-flex min-h-[44px] items-center rounded-lg px-3.5 text-[15px] font-semibold text-[#1A1A1A]`. Hover: bg `#efefea`, brand color. `.nav-chip-active`: brand color, weight 700, `inset 0 -2px 0` brand underline, radius 0.

### 6. Product cards and price tables (#23/#25/#26)

**A. Size/price card (where the price tables live)**: `components/home/SizeLineup.tsx` L114–171. Prices come from `data/makeYourQuoteProducts.json` through `priceAtMinimum()` and `priceBands()`; no price is hard-coded. The only fixed copy is the footnote text ("3 colors adds 25%… one-time $75 plate per size"). Used on home (per-audience lineups) and `app/dispensaries/page.tsx` (`DISPENSARY_LINEUP`).

```tsx
<div className="reveal flex flex-col rounded-xl border border-[#E3E3DE] bg-white p-5 sm:p-6">
  <div className="flex items-baseline justify-between gap-3">
    <h3 className="font-display text-4xl font-extrabold text-[#1A1A1A]">#25</h3>
    <p className="text-right text-sm text-[#3D3D39]">from <span className="font-display text-2xl font-extrabold text-[#1E4D2B]" style={{fontStretch:'78%'}}>$xx.xx</span>
      <span className="block text-xs text-[#5F5F5A]">per 1,000 bags</span></p>
  </div>
  <p className="mt-1 font-semibold text-[#1E4D2B]">{note}</p>
  <dl className="mt-4 space-y-1.5 text-sm text-[#3D3D39]">
    <div className="flex justify-between gap-4 border-b border-[#E3E3DE] pb-1.5"><dt>Size</dt><dd className="font-semibold text-[#1A1A1A]">…</dd></div>
    … Style … / last row without border-b: Minimum order
  </dl>
  <table className="mt-4 w-full text-sm">
    <caption className="pb-1.5 text-left text-xs font-bold uppercase tracking-[0.08em] text-[#5F5F5A]">Price per 1,000 bags</caption>
    <tbody><tr className="border-t border-[#E3E3DE]">
      <th scope="row" className="py-1.5 text-left font-normal text-[#3D3D39]">6,000 bags</th>
      <td className="py-1.5 text-right font-semibold text-[#1A1A1A] | last row text-[#1E4D2B]">$xx.xx</td></tr></tbody>
  </table>
  <div className="mt-auto pt-5"><Link href="/makeyourquote?item=25" className="btn-secondary w-full">Price the #25</Link></div>
</div>
```

**B. Photo link card (print options)**: `app/page.tsx` L121–153. The same pattern is copied in `app/dispensaries/page.tsx` L153–190, which uses image `max-w-[190px]`, `object-[64%_50%]` and a "from $X a case" price line.

```tsx
<li className="reveal flex"><Link className="group flex w-full flex-col overflow-hidden rounded-xl border border-[#E3E3DE] bg-white transition-[border-color,box-shadow] hover:border-[#1E4D2B] hover:shadow-[0_14px_34px_rgba(26,26,26,0.10)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D2B]">
  <div className="border-b border-[#E3E3DE] bg-white px-5 py-5"><div className="relative mx-auto aspect-[3/5] w-full max-w-[210px] overflow-hidden">
    <Image fill sizes="(min-width: 640px) 30vw, 80vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"/></div></div>
  <div className="flex flex-1 flex-col p-5 sm:p-6">
    <div className="flex items-baseline justify-between gap-3"><h3 className="text-3xl text-[#1A1A1A]">…</h3><span className="text-sm font-semibold text-[#5F5F5A]">#25 shown</span></div>
    <p className="mt-2 text-[#3D3D39]">…</p>
    {ArrowLink-span "Price this bag →"}
  </div></Link></li>
```

The legacy `.product-card` / `.product-card-price` classes (8 and 7 files) are the older version of this card. They add `translateY(-2px)` on hover; the home card does not.

### 7. Chrome and section patterns

- **Trust/top bar** (`SiteChrome.tsx` L23): `<p className="print-hide bg-[#1A1A1A] px-4 py-2 text-center text-[13px] font-semibold leading-snug text-white">Family-made in Monroe, NC since 1955<span className="hidden sm:inline"> · No freight charge on 8+ cases · You approve a proof before we print</span></p>`. It renders on every page.
- **Facts band** (the trust bar inside the hero): AudienceHome L157–171 `<div className="border-t border-white/15"><dl className="section-container grid grid-cols-2 … md:grid-cols-4 …">` with `dt.sr-only` and a `dd` holding a value span and a label span. **Duplicated verbatim** in `app/dispensaries/page.tsx` L112–121.
- **Header** (`Navbar.tsx`): `sticky top-0 z-50 border-b border-[#E3E3DE] bg-white`, nav `min-h-[68px] xl:min-h-[76px]`. Wordmark is a bag-outline SVG plus "Bag Supply Co" (`font-display text-[21px] font-extrabold`, stretch 82%) and an uppercase tagline. Desktop links appear at `xl` only. Dropdowns open on hover/focus: panel `absolute left-0 top-full z-30 w-60 pt-1`, inner `rounded-xl border border-[#E3E3DE] bg-white p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.1)]`, items `block rounded-lg px-3.5 py-2.5 text-[15px] font-semibold … hover:bg-[#F3F3EF] hover:text-[#1E4D2B]`; Esc closes them. The search popover uses `btn-primary` (Search). There is a phone block and a `btn-primary min-h-[46px] px-5` "Get a price". The mobile menu is a card with a search field, two-column link pills and Text/Call `btn-secondary` buttons.
- **Footer** (`Footer.tsx`): `edge-serrated-top bg-brand-600 text-white`. **It includes the closing CTA band** (H2 "See your price in about 2 minutes.", `btn-primary` (which flips to white on green) and `btn-secondary-inverse`), then a 4-column link grid and a copyright row. Every page therefore already ends with a CTA band.
- **FAQ accordion** (`page.tsx` L199–229): native `<details className="group py-5">` + `<summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-[#1A1A1A] focus-visible:… [&::-webkit-details-marker]:hidden">` + a "+" span `text-2xl font-normal text-[#1E4D2B] group-open:rotate-45 motion-safe:transition-transform` + answer `mt-2 max-w-2xl text-[#3D3D39]`. The wrapper is `divide-y divide-[#E3E3DE] border-y border-[#E3E3DE]`. The left column has the H2, a lede `max-w-sm text-lg` and `btn-secondary mt-6` "Text {phone}". JSON-LD comes from `buildFaqJsonLd(faqItems)`. Duplicated in dispensaries (L233+); `app/distributors` also uses `<details>`.
- **Numbered steps** (L166–176): `<ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10"><li className="reveal border-t-2 border-[#1A1A1A] pt-5">` number (`font-display text-6xl font-extrabold text-[#1E4D2B]`) + h3 `mt-3 text-2xl` + p `mt-2 max-w-sm text-[#3D3D39]`. The dispensaries copy uses `sm:grid-cols-2`, `pt-4` and `text-5xl` with no `.reveal`. The `border-t-2 border-[#1A1A1A]` pattern also appears in about, manufacturing, catalog/custom and MakeYourQuoteConfigurator.
- **Inline callout row** (after the steps): `mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-xl border border-[#E3E3DE] bg-white p-5 sm:p-6`, holding text plus `btn-primary`.
- **Closing CTA band**: lives only in the Footer (see above). The home page has no separate band.
- **Photo strip** (`PhotoStrip.tsx` + CSS `.photo-strip`, `.photo-strip-track` (flex, gap 1rem, `photoStrip 60s linear infinite`, translateX(-50% - .5rem)), `.photo-strip-item`): the list renders twice, with the second copy `aria-hidden` and empty alt. It pauses on hover/focus-within. Under reduced motion it stops animating and becomes `overflow-x:auto`. Images are `h-[260px] w-[200px] rounded-lg object-cover sm:h-[340px] sm:w-[260px]`. The band is `bg-[#1A1A1A] py-10 md:py-14 overflow-hidden`.
- **Size lineup / to-scale drawing** (`SizeLineup.tsx`): a frame `relative overflow-hidden rounded-t-xl border border-b-0 border-[#E3E3DE] bg-white px-3 pt-8 [--ppi:10px] sm:px-10 sm:pt-10 sm:[--ppi:20px]`. The inch grid is a repeating-linear-gradient of `#EDEDE8`. 5" and 10" dashed rulers show at sm+. Bags are SVGs with serrated tops, sized `calc(var(--ppi)*w)`, with height dimension lines `bg-[#8C8C86]`. The shelf is `border-t-2 border-[#1A1A1A]`, followed by the caption and the price cards.
- **Hero interactive** (`InkBag.tsx`): green card `rounded-2xl border border-white/10 bg-[#173C22]`, an SVG bag, a name input (the global `#main-content` input styles apply) and 8 ink swatch buttons (`h-11 w-9 sm:w-11`, `aria-pressed`). The audience toggle in AudienceHome is a segmented control: `inline-flex gap-1 rounded-lg bg-black/25 p-1`, buttons `min-h-[44px] rounded-md px-3 text-sm font-bold sm:px-4 sm:text-[15px]`, selected `bg-white text-[#1E4D2B]`. It syncs with `?for=`.
- **Mobile CTA bar** (`MobileCtaBar.tsx` + `.mobile-sticky-cta*`): shown at ≤768px after `scrollY>480`; hidden on the quote routes. Its border still uses legacy gold `rgba(196,147,90,0.45)`.
- **CouponDropDown**: fixed bottom-right `btn-primary` "Get Employee Pricing" on pricing paths. The modal uses `rounded-lg border-[#E3E3DE]`, a green-tinted shadow, `text-2xl font-black` (not the display face) and `#FAF6F0` for the success box. It is chrome, not page design; leave it alone.
- **Reveal animation**: `.reveal` runs `revealUp` (`translateY(14px)`→0, opacity 0→1) with `animation-timeline: view(); animation-range: entry 0% entry 40%`, only inside `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. `html.a11y-reduce-motion .reveal { animation:none !important }`. The site's AccessibilityControls toggle `a11y-reduce-motion`, which kills every animation and transition. Hover motion uses `motion-reduce:transition-none` or `motion-safe:`. Legacy `.reveal-up` is a load animation, used only in GenericQuoteTool.

### 8. Image treatment

- Product renders (`/catalog/custom/{1,2,3}-color/CBC-*.webp`) sit in a white well `px-5 py-5` with `relative mx-auto aspect-[3/5] w-full max-w-[210px] overflow-hidden`, using `next/image fill object-cover` and a hover `group-hover:scale-[1.03]` over 300ms.
- Gallery photos (`/catalog/college/*.JPG`) appear only in the strip: fixed `width/height` 260×340 with `rounded-lg object-cover`.
- Illustrations (InkBag, SizeLineup) are inline SVG drawn in the display font, with no raster.
- Alt text is descriptive ("White paper #25 bag printed with a sample 1 colors logo"). The duplicate strip images have `alt=""`.

### 9. globals.css: homepage vs legacy

- **Used by home and chrome (keep)**: `:root` vars, base heading rule, `:focus-visible`, `#main-content` form-field rules, `.skip-link`, a11y classes, `.accessibility-*`, `.site-surface`, `.section-container`, `.btn-primary/secondary/secondary-inverse` (+ the on-green flip), `.footer-link`, `.nav-chip(-active)`, `.edge-serrated(-top)`, `.reveal`, `.photo-strip*`, `.mobile-sticky-cta*`, `@media print`/`.print-hide`, `@keyframes revealUp`.
- **Legacy but live (files using it)**: `.page-hero`/`.page-hero-inner` (34/32), `.kicker` (36), `.heading-display` (35), `.section-title` (29), `.tonal-panel` (34), `.hero-panel` (3), `.surface-card` (23), `.muted-text` (39), `font-serif` (23), `.product-card`/`-price` (8/7), `.split-panel` (7), `.btn-quiet` (5), `.on-light` (3), `.heading-serif` (4), `.reveal-up` (1), `.industry-panel` (1, IndustrySolutionsSection, on `/industries`), `.quote-pdf-*`/`.quote-print-table` (the quote PDF; still gold).
- **Dead (0 uses in .tsx)**: `.title-xl`, `.gradient-hero`, `.page-hero-home` (+ its heading rule), `.hero-divider`, `.hero-reveal`, `.hero-delay-1..4`, `.idea-step*`, `.idea-media*`, `.home-scroll-motion`, `.text-balance` (used only through `@apply`), `@keyframes heroFadeUp`. `.story-*` and `.lead-dock*` are used only by `components/AppleStory.tsx` and `components/LeadDock.tsx`, which **nothing imports** (`app/partners/dropship/layout.tsx` only has a `.lead-dock` CSS selector).
- Tailwind `accent-*` and `kraft-*` are remapped to green and grey, so older pages already pick up the new palette.

## Proposed shared components

`components/ui/` does not exist yet. All of these should be server components unless noted, with an optional `className` merge prop. Copy text is passed in as props; components contain no data. The shared design-system step builds and commits these **before** any page agent starts. Page agents consume them and never edit them; change requests go to `DECISIONS.md`.

1. **Container**, `components/ui/Container.tsx`: `<div className={cx('section-container', className)}>`. Props: `as?`, `className?`, `children`.
2. **Section**, `components/ui/Section.tsx`. Props: `tone: 'cream'|'white'|'dark'|'green'`, `border?: 'top'|'bottom'|'y'|'none'`, `padding?: 'default'|'compact'` (`py-16 md:py-24` vs `py-10 md:py-14`), `id?`, `aria-label?`, `className?`. Markup: `<section className={tone bg + border-[#E3E3DE]}><div className="section-container py-16 md:py-24 …">`. Tones: cream = no bg; white = `bg-white`; dark = `bg-[#1A1A1A] text-white`; green = `bg-[#1E4D2B] text-white` (the `.btn-primary` flip already works because of the `bg-[#1E4D2B]` selector).
3. **Heading / SectionHeading**, `components/ui/Heading.tsx`. Props: `level: 1|2|3`, `size: 'hero'|'section'|'band'|'card'|'step'`, `tone?: 'ink'|'white'`, `children`. Classes: hero = the H1 string from §2 (stretch 78%, color via class rather than inline `#FFFFFF`); section = `font-display text-4xl font-extrabold tracking-[-0.01em] text-[#1A1A1A] sm:text-5xl`; band = `… text-3xl sm:text-4xl`; card = `text-3xl text-[#1A1A1A]`; step = `text-2xl text-[#1A1A1A]`. Add `[font-stretch:78%]` to the class string instead of the repeated inline `style`. **`components/ui/SectionHeading.tsx`**: props `title`, `lede?`, `action?: {href,label}`, `level?`. Renders the `grid gap-4 md:grid-cols-[1fr_auto] md:items-end` header with `p.mt-4.max-w-2xl.text-lg.text-[#3D3D39]` and an underline-link action. That header is repeated 3× on home and 2× on dispensaries.
4. **Button**, `components/ui/Button.tsx`. Props: `href?` (Link if internal; `<a>` for `sms:`/`tel:`/external), `variant: 'primary'|'secondary'|'inverse'`, `size?: 'md'|'lg'` (lg adds `min-h-[54px] px-7 text-[17px]`), `arrow?: boolean` (appends `<span aria-hidden="true">→</span>`), `fullWidth?`, plus button props. It maps to the existing `.btn-primary`, `.btn-secondary` and `.btn-secondary-inverse`, so the CSS stays the source of truth. Note that the hero's hand-written white button equals `.btn-primary` inside `.bg-[#1E4D2B]` plus a bigger shadow.
5. **TextLink**, `components/ui/TextLink.tsx`: `font-semibold text-[#1E4D2B] underline decoration-1 underline-offset-4 hover:text-[#1A1A1A]`. Props: `href`, `tone?: 'light'|'dark'` (dark: `text-white hover:text-white/80`), `children`. Today it is in 7 files.
6. **ArrowLink**, `components/ui/ArrowLink.tsx`. Props: `href?` (none means a span for use inside a group card), `children`. Markup: `inline-flex items-center gap-1.5 font-bold text-[#1E4D2B]` + arrow span `transition-transform group-hover:translate-x-1 motion-reduce:transition-none`. Also export `ArrowLabel` for in-card use, with `mt-auto pt-5` passed in through className.
7. **Card**, `components/ui/Card.tsx`. Props: `href?` (link card with the hover border/shadow and focus outline from §6B), `padding?: 'md'` (`p-5 sm:p-6`), `className`. Base: `rounded-xl border border-[#E3E3DE] bg-white`. **LinkCard / ProductCard** (`components/ui/ProductCard.tsx`): props `href`, `image: {src, alt, objectPosition?, maxWidth?}`, `title`, `meta?` (right-aligned small text, e.g. "#25 shown" or the price line), `description`, `cta` (ArrowLink label), `reveal?`. Extract it from page.tsx L121–153; it replaces the dispensaries copy.
8. **PriceTable**, `components/ui/PriceTable.tsx`. Props: `bands: {quantity:number; price:number}[]`, `caption?` (default "Price per 1,000 bags"), `highlightLast?: true`. Markup is SizeLineup L134–151. **SpecList** (`components/ui/SpecList.tsx`), props `rows: {label, value}[]`, covers the `dl` at L115–132. Also move `priceAtMinimum` and `priceBands` into `lib/pricing/bands.ts` (logic unchanged) so catalog pages can build tables from the same JSON. **SizePriceCard** stays in `components/home/SizeLineup.tsx` or moves there unchanged: page agents only consume `SizeLineup` and must not change price logic.
9. **TrustBar / FactsBand**, `components/ui/FactsBand.tsx`. Props: `facts: {value,label}[]`, `tone?: 'green'`. Markup: AudienceHome L157–171 (`border-t border-white/15` > `dl.section-container grid grid-cols-2 gap-x-6 gap-y-6 py-7 md:grid-cols-4 md:gap-x-10 md:py-8`). It is duplicated in dispensaries. The top trust bar in SiteChrome stays in chrome; don't extract it.
10. **CtaBand**, `components/ui/CtaBand.tsx`. The Footer already renders the closing green CTA on every page, so a page-level CtaBand would double it. Propose the **inline callout** variant instead: props `children` (text), `action: ButtonProps`, markup `mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-xl border border-[#E3E3DE] bg-white p-5 sm:p-6`. If a full band is ever needed, extract Footer L361–380 into `CtaBand` and have the Footer use it (a chrome change, done by one agent only).
11. **FaqAccordion**, `components/ui/FaqAccordion.tsx`. Props: `items: {question, answer}[]`, `jsonLd?: boolean` (renders `<StructuredData data={buildFaqJsonLd(items)}/>`; the page keeps control so existing schema output doesn't change). **FaqSection** (`components/ui/FaqSection.tsx`): props `title`, `intro?`, `items`, `showTextCta?` (adds `Button variant=secondary href={contactTextHref}` "Text {contactPhone}"), with the `lg:grid-cols-[0.8fr_1.2fr]` layout on `bg-white border-t`. Duplicated on home, dispensaries and distributors (whose markup differs). Note: `components/seo/FaqSection.tsx` already exists (numbered cards, used by the industry pages); the new one lives in `components/ui/` to avoid a name clash.
12. **Steps**, `components/ui/Steps.tsx`. Props: `steps: {title, detail}[]`, `columns?: 2|3`, `numberSize?: 'lg'|'md'` (6xl/5xl), `reveal?`. Markup: page.tsx L166–176. Duplicated in dispensaries; similar rules in about, manufacturing and catalog/custom.
13. **PageHero**, `components/ui/PageHero.tsx`. Props: `eyebrow?`, `title`, `lede?`, `actions?: ButtonProps[]`, `note?` (microcopy), `aside?: ReactNode` (right column; wrap it in `on-light` when light), `facts?` (renders FactsBand). Markup: `<section className="page-hero">` (or `edge-serrated bg-[#1E4D2B] text-white`) > `section-container grid items-center gap-10 pb-12 pt-8 md:pb-16 md:pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16` (single column when there is no aside), H1 at hero size, lede `mt-6 max-w-[34rem] text-lg leading-relaxed text-white/85`, actions `mt-8 flex flex-wrap gap-3` (size lg), note `mt-5 text-sm text-white/75`. Keep it on `.page-hero` so the 34 existing users and the high-contrast overrides keep working. On inner pages, h1 sizes should use the `.page-hero .heading-display` clamp or the home H1 scale (decide once and log it in DECISIONS.md).
14. **Breadcrumbs**, `components/ui/Breadcrumbs.tsx`. No homepage source exists (no breadcrumb markup anywhere in app/ or components/ that matches home). Proposed, derived from home tokens: `<nav aria-label="Breadcrumb"><ol className="flex flex-wrap items-center gap-x-2 text-sm text-white/75 | text-[#5F5F5A]">` with links `font-semibold hover:underline underline-offset-4` and a `/` separator `aria-hidden`; the last item gets `aria-current="page"`. Props: `items: {href?, label}[]`, `tone: 'onGreen'|'onLight'`. It must not add BreadcrumbList JSON-LD unless a page already has it (no meta changes). This also fixes the invisible green breadcrumb tail on the catalog SKU/size pages.
15. **Eyebrow**, `components/ui/Eyebrow.tsx`. Props: `tone?: 'brand'|'muted'|'onDark'`, `as?`. Classes: `text-xs font-bold uppercase tracking-[0.14em]` + brand `text-[#1E4D2B]` / muted `text-[#5F5F5A]` / onDark `text-white/70`. This is equivalent to `.kicker` (36 files); the component can just render `.kicker` so it flips correctly inside `.page-hero`.
16. **ProductPhoto**, `components/ui/ProductPhoto.tsx`. Props: `src`, `alt`, `maxWidth?` (210 default), `objectPosition?`, `sizes?`, `zoomOnHover?` (needs a parent `group`), `framed?` (adds the `border-b border-[#E3E3DE] bg-white px-5 py-5` well). Markup: `relative mx-auto aspect-[3/5] w-full max-w-[210px] overflow-hidden` > `<Image fill className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"/>`. Also export `GalleryPhoto` (`rounded-lg object-cover`, fixed width and height) to match the strip.
17. **Reveal** (optional), `components/ui/Reveal.tsx`: adds `reveal` to its wrapper. Simpler to keep the CSS class. Verification screenshots must account for the `.reveal` opacity-0 issue described at the top.

**Shared CSS fixes the design-system step should consider (one agent only):**
- Inside `.page-hero`, `text-accent-*` / `text-brand-600` render green on green (catalog SKU/size/retail pages, terms:25, returns:52). Either fix per page or add a `.page-hero` override mapping them to white.
- Inside `.page-hero`, `.btn-quiet` and `rounded-full bg-white text-muted` chips become invisible (industries/veterinary, smoke-shops), because `--muted-rgb` flips to light.
- `overflow-hidden` on `.page-hero` clips the serrated `::after` edge (industries/pharmacies, smoke-shops, retail).
- `.btn-primary` does not flip to white on the green-gradient CTA panels (they use a `linear-gradient`, not `bg-brand-600`).
- `.mobile-sticky-cta` border is still legacy gold.

### Homepage pieces duplicated today

- **H2 class string + `style={{fontStretch:'78%'}}`**: 4× in home and in 7 other files. The global h1–h3 rule already sets `font-stretch:78%`, so the inline style is only needed on spans and `<p>` elements.
- **Section header row with an underline link**: AudienceHome, page.tsx (print), dispensaries.
- **Underline-link class string**: page.tsx (×2), AudienceHome, dispensaries, about, contact, catalog/custom, CatalogExplorerClient.
- **Facts band**: AudienceHome and `app/dispensaries/page.tsx` L112–121 (verbatim).
- **Print-option photo card**: page.tsx and dispensaries L153–190 (near-verbatim).
- **Numbered steps**: page.tsx and dispensaries L198–207 (variant). Same rule style in about, manufacturing, catalog/custom and MakeYourQuoteConfigurator.
- **FAQ details/summary**: page.tsx and dispensaries L233+. Distributors has its own `<details>`.
- **Hero button pair**: AudienceHome uses hand-written classes; dispensaries uses `btn-primary/btn-secondary min-h-[54px] px-7 text-[17px]` inside `.page-hero` (same look by a different route).
- **Hero microcopy** "Prices online, no sales call needed. Most quotes take 2 minutes." (`mt-5 text-sm text-white/75`): AudienceHome and dispensaries.
- **Mobile `btn-primary min-h-[44px]` "Get a price"**: Navbar, MobileCtaBar and the Footer CTA (three "Get a price" entry points in chrome; leave them as they are).
- **`SizeLineup` and `DISPENSARY_LINEUP`**: already shared between home and dispensaries from `components/home/`. Page agents should import them and not move them.

## Page audits

Each group's audit follows. Routes owned by a different group than the one that wrote a section are marked; the route inventory above is authoritative for ownership.

### Catalog page group

**What the homepage uses:** a deep green (#1E4D2B) hero with a serrated bottom edge. H2s are `font-display` extrabold at `fontStretch 78%`, 4xl to 5xl, in #1A1A1A. Body text is #3D3D39 and secondary text #5F5F5A. Borders are #E3E3DE on white `rounded-xl` cards; on hover the border turns green and a soft shadow appears, plus a "Price this bag →" text affordance. Buttons are `.btn-primary` / `.btn-secondary` (8px radius, 48px tall). Numbered steps sit under a 2px black top rule. FAQs use `<details>`. Sections are `section-container py-16 md:py-24`. There are no kickers, uppercase labels or `font-serif`, and links have `focus-visible` outlines.

The tailwind config maps the legacy names `accent-*` → green, `kraft-*` → greys, `font-serif` → display, and `cream` → #faf6f0. So the legacy classes no longer *look* gold or serif, but they still produce off-system styles: 2xl radii, uppercase tracking labels, `font-black`, and cream #FAF6F0 image wells.

#### Problem shared by every hero (page-hero), high priority
- `.page-hero` sets a green background and makes `--ink`/`--muted` white. Several pages put **brand-green text directly on the green hero**, so it is invisible:
  - `text-accent-600` on "Design Number: {sku}": [folder]/[sku]/page.tsx:93, [size]/page.tsx:123, retail-bags/[slug]/page.tsx:178.
  - Breadcrumb current item `text-brand-600`: [sku]:89, [size]:119, retail [slug]:174.
  - Breadcrumb links `hover:text-brand-600`, so they vanish on hover.
- The breadcrumb `<nav>` has no `aria-label` and no `aria-current`.
- Kicker + `heading-display` + uppercase sub-label is a three-label stack. The homepage uses none of these.

#### /catalog: app/catalog/page.tsx → components/CatalogExplorer.tsx → CatalogExplorerClient.tsx (+ FallbackImage)
- **Mostly restyled already**: the cards, chips and dl rows match the homepage tokens.
- **Off-system details:**
  - It still uses a `kicker` ("Catalog").
  - The filter panel uses `tonal-panel` (14px radius plus a shadow), whereas homepage cards are flat `rounded-xl`.
  - The badge is uppercase 11px `tracking-[0.06em]`.
  - The card image `<Link>` has `tabIndex={-1}`, which is fine.
- **Copy:**
  - "Ships: 3-4 weeks after proof" (line 497) conflicts with the homepage "2 to 3 weeks".
  - BUYER_PATHS mentions "labels".
  - The "Browse by who you sell to" H2 is text-2xl and not display-styled.
- **Dead filters:** USA-Made and Seasonal match 0 products.
- **Screenshots, desktop:**
  - The dispensary and smoke-shop DS cards use `object-cover` on landscape cannabis artwork, so the leaf artwork is cropped huge and the cards look inconsistent with the bag-on-white cards.
  - DS-21 to DS-24 and the three custom cards render blank image wells. This is likely lazy loading during the full-page capture; the files exist.
  - The 25-card grid is a very long wall with no section breaks (stock vs custom, by industry).
- **Screenshots, mobile:** the page is 18,422px tall, one long column of 25 cards; filters are collapsed behind a button. Consider grouping by industry, a 2-up compact layout, or a "jump to" chip row.
- **A11y:**
  - Industry chips are `aria-pressed` buttons, which is fine.
  - Selects and checkboxes have no visible focus style beyond the browser default.
  - The `h2` "25 bags" is followed by `h3` cards, which is fine.

#### /catalog/custom: app/catalog/custom/page.tsx → components/catalog/CustomCatalogClient.tsx, components/seo/RelatedIndustryLinks.tsx
- **Closest to the homepage:** display numerals, numbered steps with a black top rule, bordered white cards.
- **Off-system:**
  - Size cards use `rounded-2xl`, where the homepage uses `rounded-xl`.
  - The "How ordering works" heading uses the `.section-title` utility, while the homepage writes the font-display classes inline. Visually equivalent.
  - The hero back-link "← All bags" is white/80 underline, which is fine.
- **Copy conflicts:**
  - Hero stats and Good to know say "About 4 weeks" and "Free freight to commercial addresses".
  - "$75 … applies again only if the art changes" contradicts customCatalogContent "applies to … proof changes" and the homepage "$75 plate per size".
  - "4-case minimum" vs the homepage "#25 minimum is 6,000 bags" (custom #25 is 2,000/case, so 4 cases = 8,000).
- **Mobile screenshot:** the floating "Get Employee Pricing" button (CouponDropDown, outside this group) overlaps the hero proof-point stats ("8+ cases").
- **Each colour block:**
  - The 9-row size list is dense but scannable.
  - The "Get a price" CTA goes to `/makeyourquote` with no `?item=` or `?sku=`, a missed deep link. The homepage uses `?item=`.
- **Lightbox (a11y):**
  - It has no `role="dialog"`, `aria-modal` or focus trap, and focus is not returned on close.
  - The Close button has no focus-visible style.
  - The thumbnail images are `alt=""`, but the button aria-labels use raw filenames ("View larger: CBC-12-FC1C").

#### /catalog/pharmacy: app/catalog/pharmacy/page.tsx (+ layout.tsx metadata) → components/catalog/PharmacyCatalogClient.tsx, RelatedIndustryLinks
- **Hero:**
  - A `btn-secondary` "Back to Catalog" button sits *above* the kicker. The homepage uses no back button; prefer a small text link like the custom page.
  - Kicker plus a long Title-Case H1 ("Wholesale Pharmacy Bags for Independent Pharmacies") and Title Case buttons ("Build a Quote") break the homepage's sentence case ("Get a price").
- **Sections:**
  - Each is a `tonal-panel` inside `py-20 md:py-24`, which leaves large empty gaps between the three panels (visible in the desktop screenshot).
  - H2s use `font-serif text-3xl text-ink`, a legacy class (line 86).
  - The H2 copy is SEO-ish and repetitive ("… for wholesale pharmacy ordering").
- **Size/price cards:**
  - `surface-card rounded-2xl` with `font-black text-brand-600`.
  - **No per-size CTA and no link to the size pages** (/catalog/pharmacy/gs/22), so there is no "Price this bag" affordance.
  - The image tiles are buttons with no visible zoom hint.
  - Image wells use cream `bg-[#FAF6F0]`.
- **Hard-coded duplicate price data** (TY #23 $117.41 vs GS $117.42) must not be edited, only restyled.
- **Alt text** is built from the filename: "GS-21-FRONT (1), white paper pharmacy bag", "TY-28-FRONT_8671770a-…".
- **Closing panel:** "Need wholesale veterinary bags instead?" is a heading with a lone button, a cramped CTA panel. The page has no final `/makeyourquote` CTA other than the hero button; the site footer CTA covers it.
- **Lightbox:** same a11y gaps as the custom page.

#### /catalog/veterinary: app/catalog/veterinary/page.tsx (+ layout.tsx) → components/catalog/VeterinaryCatalogClient.tsx, RelatedIndustryLinks
- **Same structure and issues as pharmacy:**
  - Back button above the kicker.
  - `font-serif` H2s ("Veterinary VB1 Design for clinic bag reorders").
  - A tonal-panel per design with `py-20 md:py-24`.
  - No per-size links or CTA.
  - Three identical size/price grids repeated (VB1, VB2 and VB6 share the same prices). Consolidate into a single size table plus a design picker.
- **Custom examples gallery:**
  - The alt text is the raw camera filename ("a50ecf2ed2_IMG_0477_aef43c55, custom paper veterinary bag").
  - The photos show **real client clinic names and addresses** (Carolina Veterinary Specialists, Neffsville Veterinary Clinic + AAHA logo). Owner should confirm permission. Not fabricated.
- Uses `pb-3`/`pt-3` spacing, inconsistent with the other sections.

#### /catalog/retail-bags: app/catalog/retail-bags/page.tsx → FallbackImage, RelatedIndustryLinks
- **Hero:**
  - Back button plus kicker.
  - "pill" badges (`rounded-full bg-white font-black text-brand-600`) for "Starting at" / "Free shipping on 2+ cases". The badges are not in the homepage system, and the shipping claim conflicts with the 8+ case rule.
- **Product grid:** only one product renders as a lone card in a 3-column grid on desktop, so it looks empty.
- **Card:**
  - Uppercase `text-accent-600` SKU label.
  - `font-serif` H2.
  - `hover:text-accent-500`.
  - Two buttons side by side ("View Product" primary + "Build a Quote" secondary). The homepage uses one action per card.
- **Product type:** a plastic t-shirt bag, off-message for a white-paper brand, but it is product data, so leave it.
- **RelatedIndustryLinks titles:** end with periods and read as SEO copy ("Related retail and smoke shop bag pages.").

#### /catalog/retail-bags/[slug]: e.g. /catalog/retail-bags/thank-you-t-shirt-bags
- **Hero:** invisible green breadcrumb and SKU line (see above).
- **Gallery cards:** `rounded-3xl`.
- **Tables:**
  - Green `bg-brand-600` header with cream zebra rows `bg-[#FAF6F0]`.
  - `text-accent-500` prices.
  - `border-kraft-400/40`.
  - The table has no `<caption>`.
  - The discount table hard-codes the "Large" / "Small" column headers while mapping variants. They match today but are fragile; do not change the logic.
- **Shipping note:** `border-accent-400/40 bg-[#FAF6F0]` with an uppercase label. Legacy styling.
- **Discounts section:** a kicker plus a long H2 ("Case pricing improves as reorder volume increases."). Could be a compact table with a one-line intro.
- **CTAs:** "Contact Team" sits as a secondary button next to "Build a Quote", a second Title Case CTA.

#### /catalog/[folder]/[sku]: e.g. /catalog/pharmacy/gs (also /catalog/custom/fc2c, /catalog/smoke-shop/ds-10, /catalog/dispensary/dispensary-prescription-exit-bag, /catalog/veterinary/vb1)
- **The most legacy-styled page in the group.**
- **Hero:**
  - Kicker "SKU Overview".
  - The "Design Number" uppercase line is invisible.
  - Three white `on-light` stat boxes inside the green hero, using uppercase `text-accent-600` labels with `font-black`.
- **Body:**
  - `split-panel`: the image card (cream well, `rounded-[10px]`) next to a `tonal-panel` "SKU Specs".
  - Specs are four stacked `rounded-2xl border-kraft-300/40` boxes, each with an uppercase accent label. That is a wall of boxes; a `<dl>` with divider rows, as on the /catalog cards, would match the homepage better.
- **Custom SKUs:** `customContent.features` and `rules` render as further grids of bordered boxes (6 rules, 5 features), plus duplicated "Best For" boxes. That is text-heavy and cramped.
- **Size cards:**
  - Each has an uppercase "SIZE OPTION" label, a `font-serif text-base` H3 (tiny), and a nested `rounded-2xl` box with "Pricing … N row(s)". "1 row" is developer language.
  - The "View Size" `btn-secondary` duplicates the image link.
- **CTA labels:** Title Case ("Select a Size", "Get a Quote", "View Pharmacy Catalog").
- **Lead time:** "Custom: 3-4 weeks" via getLeadTimeShort conflicts with the homepage.
- **Breadcrumb:** dispensary and smoke-shop SKUs link to /catalog?industry=…, which is fine.

#### /catalog/[folder]/[sku]/[size]: e.g. /catalog/pharmacy/gs/22
- **Same hero problems:** invisible SKU line and breadcrumb tail.
- **Stat boxes:** uppercase accent labels.
- **Pricing panel:**
  - Bordered boxes plus up to 4 rule boxes on a #F6F6F3 background, then a table with a green header, cream zebra rows and `text-accent-500` per-bag prices.
  - The "Default Case Count" label shows the range string ("500-3,000/case") rather than the case count for the selected size. That is confusing, but it is data, so leave the content.
- **Per-bag column:** shows 4 decimals, which is pricing math; do not change it.
- **"Other Sizes" links:** `surface-card rounded-2xl` with `hover:border-accent-400/60` and uppercase "VIEW PRICING". Restyle them as homepage-style link cards with an arrow.
- **Indentation glitch:** the indentation of the `Get a Quote` links is off at lines 130-132 and 222-224. Cosmetic only.

#### /products: app/products/page.tsx
- **Legacy throughout:**
  - Kicker "Product Directory".
  - Title-Case H1 "All Product Designs".
  - Cards: cream image well, uppercase `text-accent-600` meta, `font-serif text-lg` H2, `product-card-price`, and a "View Product" `btn-secondary` in every card. There are 25 of them.
- **Images:** `object-cover` on every product, without the `getCatalogImageClass` handling, so custom renders get cropped.
- **"All Bags (Plain Text)" panel:** a `<pre>` in `font-mono text-brand-600` with `border-kraft-400/40`. A developer-looking block; keep the /bags.txt link.
- **Missing CTA:** no `/makeyourquote` CTA on the page.
- **Duplication:** /products largely duplicates /catalog. Keep the URL, but restyle it to reuse the catalog card look.
- **Spacing:** two consecutive `py-20` sections create a big gap (legal audit).
- **Prices:** shown "From $X/case" via `money()`; the homepage shows per 1,000 bags. Do not change them.

#### /catalog/products/[slug] and /products/[slug]
- Permanent redirects to /catalog/{industry}/{sku}, with no UI. Leave them untouched; URL behaviour is load-bearing.

#### Legacy class hotspots (for the restyle agent)
| Legacy usage | Where |
|---|---|
| `font-serif` | PharmacyCatalogClient:86; VeterinaryCatalogClient H2s; [sku]:254; retail-bags:61; products:48 |
| `text-accent-*` | [sku] ×11; [size] ×8; retail [slug] ×4; retail-bags:60/62; products:46 |
| `border-kraft-*` | [sku], [size], retail [slug], products |
| `bg-[#FAF6F0]` cream | [sku], [size], retail pages, pharmacy, vet, products |
| `rounded-2xl` / `rounded-3xl` | catalog clients, [sku], [size], retail [slug] |
| `kicker` | catalog, pharmacy, vet, retail-bags, retail [slug], [sku], [size], products |
| Title Case CTAs ("Build a Quote", "Get a Quote", "View Product", "Back to Catalog") | throughout this group |

#### Shared-component change requests (log; do not edit from page agents)
- **CouponDropDown "Get Employee Pricing":** the floating button overlaps hero content on mobile on every /catalog route.
- **`.page-hero`:** consider a token so `text-accent-600` / `text-brand-600` inside the hero map to white, or fix the pages.
- **RelatedIndustryLinks:** fine as-is; it matches the homepage. (It is used only by catalog routes, so the catalog agent owns it.)

### Industry page group

**Homepage baseline:** green `#1E4D2B` hero with a serrated edge (`edge-serrated` / `.page-hero::after`). Headings use the condensed display face (`section-title`, `heading-display`, `font-display` + `fontStretch 78%`). Body text is `#3D3D39` on cream or white. Cards are `rounded-xl border-[#E3E3DE] bg-white`, and hover changes the border to `#1E4D2B` with a soft shadow. Buttons are `.btn-primary` / `.btn-secondary` at 48px tall with an 8px radius. Section padding is `py-16 md:py-24`. Text is short, FAQs use `<details>`, and there are clear "Get a price" CTAs to /makeyourquote. No gold.

#### Overall verdict
- **Already matches the homepage:** `/dispensaries`, `/industries` (index), and the `IndustrySolutionsSection` styling.
- **Legacy:** every other page in the group. They use the old `tonal-panel` / `surface-card` / `kicker` / `font-serif` / `text-accent-*` / `kraft-*` / `cream` / `rounded-full` chip patterns, and some have heavy gold (`#B5813A`, `#C4935A`, `#F4E8D8`, `#FFF8EA`).
- **Shared fixes worth logging for one agent:**
  - `.btn-quiet` and `rounded-full bg-white text-muted` chips are invisible inside `.page-hero`.
  - `overflow-hidden` on `.page-hero` clips the serrated edge.
  - The green-gradient CTA panels do not flip `.btn-primary` to white.

#### /dispensaries — app/dispensaries/page.tsx
- **Components:** `SizeLineup` (shared homepage component), `FallbackImage`, `next/image`.
- **Design:** closest to the homepage. Uses `page-hero`, the facts row, `section-title`, the homepage card pattern, the "How ordering works" numbered steps, and `btn-primary` / `btn-secondary`.
- **Minor differences:**
  - The hero CTAs are restyled ad hoc (`min-h-[54px] px-7 text-[17px]`); the homepage uses an inline white button.
  - The products in "Need bags this week?" use an `h3` with `font-sans` overrides.
  - There is no FAQ section, while the homepage has one.
  - Facts use `<dl>` with `dt` set to `sr-only` and the label repeated in `dd`, so screen readers announce it twice.
- **Data:** `SizeLineup` shows #25 at a 6,000 minimum. In the price data, 8,000 bags cost less than 6,000 (see hard rules).
- **Mobile:** fine in the screenshot.

#### /dispernys and /industries/distributors
- Redirects only: `permanentRedirect` to `/dispensaries` and `/distributors`. No UI.

#### /dispensary-bags, /pharmacy-bags, /veterinary-bags, /smoke-shop-bags
- **Page files:** `app/<x>/page.tsx` → `components/seo/IndustryHubPage.tsx`.
- **Design differences:**
  - The kicker reads "Industry Program" and the H1 is a generic "{label} programs".
  - Stat panels use `tonal-panel` with `text-accent-500 font-black uppercase` labels and `font-serif` values.
  - City links are `rounded-full border-kraft-400/30 ... hover:bg-cream` chips (20 of them, with CBP counts, which is jargon).
  - The SKU table uses `border-kraft-300/40 rounded-2xl` and a `bg-brand-600` header. It has no images and no CTA per row.
  - It ends with only a "Contact Team" secondary button. There is no final /makeyourquote CTA, no FAQ, and no imagery.
- **Copy:** "Same-day or 3-4 weeks" conflicts with the homepage.
- **Mobile:** the table needs `min-w-[640px]` and scrolls horizontally.

#### /[industry]-bags/[city]
- **Page files:** e.g. `app/pharmacy-bags/[city]/page.tsx`.
- **Samples:** `/pharmacy-bags/charlotte-nc` and `/dispensary-bags/charlotte-nc` (pickup-eligible), `/veterinary-bags/bend-or`. 197 cities, from `data/seo/cities.json`.
- **Component:** `components/seo/IndustryCityPage.tsx`.
- **Design differences:**
  - Same legacy four-stat `tonal-panel` grid (`text-accent-500`, `font-serif`).
  - The "Wholesale alternatives / competitor count" card is not customer-facing info.
  - The compliance note is in a `tonal-panel` with `section-title` at full size for a short paragraph.
  - The FAQ uses `<p class="font-semibold text-brand-600">` for questions. These are not headings, not `<details>`, and not the homepage FAQ pattern.
  - The legacy SKU table is repeated, and the page ends with two `btn-secondary` buttons.
- **Off-brand phrasing:** "City + Industry Program" kicker, "NAICS".
- **Structured data:** inline LocalBusiness / Product JSON-LD with prices. Treat as SEO-sensitive.

#### /local/[city]
- **Page file:** `app/local/[city]/page.tsx`. Samples: `/local/charlotte-nc`, `/local/bend-or`.
- **Component:** `components/seo/CityHubPage.tsx`.
- **Design differences:**
  - Same legacy stat grid. Population and "Business density per 1k" mean nothing to a buyer.
  - Industry cards are `tonal-panel` with `hover:-translate-y-1` and a `text-accent-500 font-black uppercase` "Open local page" link instead of the homepage card arrow link.
  - Sections use `pb-10` and `pb-6`, inconsistent with the homepage `py-16/24`.
  - It ends with only "Contact Team"; the only /makeyourquote CTA is the hero "Build a Quote".

#### /industries — app/industries/page.tsx
- **Components:** `IndustrySolutionsSection`.
- **Design:** the hero and segment cards match the homepage card pattern. Each segment card uses an `h2` at text-3xl; that is acceptable but they could be `h3` under a section `h2`.
- **IndustrySolutionsSection:**
  - Pill buttons use `rounded-full` (the homepage audience toggle uses `rounded-md`).
  - The bullet dot uses `bg-accent-500`.
  - The lead-time chip says "3–4 weeks", which conflicts with the homepage.
  - The tab buttons use `aria-pressed`, which is fine. Panel content is not tied to the buttons with `aria-controls`.

#### /industries/pharmacies — app/industries/pharmacies/page.tsx
- **Components:** `FaqSection`, `StructuredData`, `FallbackImage`.
- **Design differences:**
  - Gold radial glow in the hero: `rgba(181,129,58,0.24)` at line 78.
  - `page-hero overflow-hidden` clips the serrated bottom edge (no teeth in the screenshot).
  - Very long H1: "Pharmacy bag programs built for independent counters that need stock now and branded carry-out later."
  - `rounded-full` stat chips.
  - Three hero buttons, two of them secondary.
- **Wall of text:**
  - The About `tonal-panel` has two dense paragraphs at `text-sm leading-7`.
  - The "Why It Works" cards are green bold small text.
- **Product cards:**
  - `surface-card product-card` with `text-accent-600` SKU kicker, `font-serif` names, and `bg-[#FAF6F0]` image wells.
  - Every card has the same "Build a Quote" button.
  - The custom cards have no link on the image.
- **CTA panel (line 271):**
  - `rounded-[2rem]` gradient with `#F4E8D8` cream text.
  - The visible kicker reads "Contact CTA" (a placeholder).
  - `.btn-primary` stays green on the green gradient. In the screenshot it is barely visible.
- **FAQ:** `FaqSection` shows numbered `surface-card` items ("01") instead of `<details>`.

#### /industries/veterinary — app/industries/veterinary/page.tsx
- **Component:** `components/IndustryLandingPage.tsx` (plus `FaqSection`, `StructuredData`, `FallbackImage`).
- **Visible bugs in the screenshot:**
  - The six hero badges render white-on-white and cannot be read: `rounded-full bg-white` + `text-muted`, where `--muted-rgb` is light inside `.page-hero`.
  - The "Text Our Team" `.btn-quiet` is invisible (green text on the green hero).
- **Design differences:**
  - Product cards are cramped: three columns inside a two-thirds panel, names in `font-serif text-sm`, and "View Product" buttons wrap to two lines.
  - The "Most Ordered Sizes" aside uses `surface-card` pills.
  - The final CTA links to the catalog, not to /makeyourquote.
- **Copy:** the badges say "Custom 3-4 Weeks" and "Net 30 Available".

#### /industries/smoke-shops — app/industries/smoke-shops/page.tsx
- **Same legacy pattern as pharmacies:**
  - Gold radial glow (line 75) and a clipped serrated edge.
  - Long H1.
  - `rounded-full` chips.
  - `.btn-quiet` "Text Our Team" is invisible on the green hero.
- **Wall of text:** the About panel has two long paragraphs (lines 144-153).
- **Other differences:**
  - The "Program Snapshot" box uses `border-kraft-400/40` and `text-accent-600`.
  - Six product cards repeat almost the same description. On mobile this gives a 10,500px page.
  - `.btn-secondary mt-auto pt-4` adds padding inside the button and breaks its shape.
  - The CTA panel kicker reads "Contact CTA", and `btn-primary` is green on the green gradient.
- **Data:** hard-coded `money(43.4)`.

#### /industries/retail — app/industries/retail/page.tsx
- **Same legacy template:** gold glow (line 49), clipped edge, two About paragraphs, `product-card`, and `FaqSection`.
- **Copy:** the chip "Free shipping on 2+ cases" conflicts with the 8+ case rule.
- **CTAs:** every product card's button goes to the generic `/catalog/retail-bags` rather than to the product.

#### /distributors — app/distributors/page.tsx
- **Components:** `DistributorRequestForm` (form logic is sensitive), `StructuredData`.
- **Hero:**
  - A custom `bg-brand-600` section instead of `.page-hero`, so it has no serrated edge.
  - The badge kicker is cream `#F4E8D8`, and the H1 uses `heading-serif` at an ad hoc size.
  - The only CTA is `btn-secondary-inverse` "Request a Pricing Sheet". There is no primary button.
  - The aside is `rounded-[2.5rem] border-kraft-400/60 bg-[#FAF6F0]` with `text-accent-500`.
- **Cards:**
  - The "Featured product" card has a `bg-[linear-gradient(135deg,#FFF8EA,#FAF6F0)]` cream gradient and a `bg-accent-500` badge.
  - Seven product `tonal-panel`s have no images.
  - The five-column volume grid of `surface-card`s is cramped at `xl` (single short sentences in tall boxes).
- **Pricing table:** `bg-[#FAF6F0]`, `min-w-[980px]`, with list prices in `text-accent-500`.
- **Other sections:**
  - "Why partner": seven `surface-card`s with `text-accent-500` check icons.
  - "Why Source Domestic?" panel: gradient ends in brown `#3A2A19`, with `border-kraft` / cream cards.
  - The final panel has the placeholder kicker "Footer CTA" and links "Log in to your account" to `/admin`.
- **Radii:** `rounded-[2.5rem]` and `rounded-2xl` in many places versus the homepage `rounded-xl`.
- **CTAs:** there is no /makeyourquote CTA anywhere.
- **Form:** headings are `h3` with `font-black text-[#1E4D2B]`. Inputs pick up the global field styles.

#### /custom-pharmacy-paper-bags, /independent-pharmacy-packaging, /pharmacy-paper-bags-wholesale, /made-in-usa-paper-bags
- **Component:** `components/SeoLandingPage.tsx`.
- **Content:** very thin. The kicker reads "Specialized Resource"; the body is four `surface-card text-sm` bullets in a grid with no icons, images or prices.
- **Design differences:**
  - The "Talk to Our Team" panel uses `section-title text-2xl` and its CTA goes to /contact, not the quote tool.
  - Related links are `rounded-full border-kraft-400/30 hover:bg-cream` chips.
  - `py-20` spacing differs from the homepage `py-16 md:py-24`.
- **Copy:** "3 to 4 week" lead time; "Low minimums"; "Same-day shipping".

#### /partners/dropship — app/partners/dropship/page.tsx + layout.tsx → components/DropShipPartnerLanding.tsx (noindex)
This route is the furthest from the homepage design.
- **Layout (`layout.tsx`):**
  - Has its own green header bar with a gold `#B5813A` "BS" square badge and a `#C4935A66` border instead of the real wordmark.
  - Its global CSS hides the site chrome: `body.dropship-partner-page > header.print-hide` still matches the Navbar; `.lead-dock` and `.mobile-sticky-cta` are hidden. The selector `footer .section-container > .rounded-3xl` **no longer matches** (Footer.tsx has no `rounded-3xl`), so the footer "See your price" CTA now shows on this partner page. Needs checking.
- **Page:**
  - Entirely the retired gold/cream palette (`#B5813A`, `#C4935A`, `#FFFBF4`, `#FFFDF9`, `#FFFCF8`, `#F4E8D8`, browns `#4B3E2E`, `#3E3427`, `#5F4D33`, `#7A6548`).
  - `rounded-3xl` cards and `heading-serif font-black tracking-[-0.038em] text-[#1E4D2B]` headings (the homepage uses ink headings).
  - The full-viewport hero (`min-h-[100svh]`, gold radial gradient) has a bouncing "Scroll" indicator and a per-word reveal.
- **Accessibility:**
  - There is no `<h1>`: `WordReveal` renders every headline, including the hero, as an `<h2>`.
  - Content starts at `opacity-0` until the IntersectionObserver fires, so it is invisible without JS or in full-page screenshots.
  - The CTA panel runs an infinite `animate-[pulse_4s]` and `animate-bounce` that ignore reduced motion.
  - Gold `#B5813A` body text on cream fails contrast.
- **Walls of text:**
  - Four pillar cards with long paragraphs at `leading-8`.
  - Three hero paragraphs; two long centred paragraphs in the "trust" section; three paragraphs before the CTA button.
- **CTA:** `btn-secondary-inverse` "Download Partner Application" (PDF) plus mailto links; there is no green primary button and no /makeyourquote CTA.
- **Data, do not change:** the FSC zones, the 8-case shipping rule, the $75 setup fee, lead times, contact emails.
- **Hard-rule items:** events references, the "40+ states" and "48 hours" claims, and "No minimums".

#### Mobile (screenshots)
- **Smoke shops (mobile, 10,510px):**
  - The hero chips and the quiet button are lost.
  - Six full-width product cards repeat near-identical text.
  - The CTA panel stacks four full-width buttons.
- **Pharmacies, mobile (10,069px):** similar.
- **Distributors, mobile (12,443px):**
  - The pricing table needs horizontal scroll inside a `<details>`.
  - The five volume cards stack as tall single-sentence boxes.
- **Veterinary:** product cards are cramped, with "View Product" wrapping, and the badges are unreadable.

#### Accessibility summary
- **Heading order:**
  - The dropship page has no h1.
  - `IndustryLandingPage` uses `<p class="font-serif">` for product names.
  - City FAQs use `<p>` for questions.
  - `/industries` segment cards use `h2` per card.
- **Contrast:**
  - White-on-white badges in the `IndustryLandingPage` hero.
  - `.btn-quiet` on the green hero (veterinary, smoke shops).
  - Green `btn-primary` on green-gradient CTA panels (pharmacies, smoke shops).
  - Gold text on the dropship page.
- **Focus states:**
  - Most cards rely on the global `:focus-visible`, which is acceptable.
  - The homepage cards add explicit `focus-visible:outline`; the legacy cards do not.
- **Alt text:** comes from `getCatalogProductAlt` / `getRetailProductAlt`, which is fine. The hero renders on `/dispensaries` have descriptive alt text.
- **Motion:** the dropship `animate-bounce` and pulse do not respect `motion-reduce`.

### Quote group

#### Routes
| Route | Page file | Sample URL |
|---|---|---|
| `/makeyourquote` | `app/makeyourquote/page.tsx` | `/makeyourquote` (deep link `/makeyourquote?item=25` opens step 3) |
| `/generic-bag-quote` | `app/generic-bag-quote/page.tsx` | `/generic-bag-quote` (server `redirect('/makeyourquote')`, no UI) |

**Component tree:** `app/makeyourquote/page.tsx` (metadata + JSON-LD) renders `components/seo/StructuredData.tsx` and `components/MakeYourQuoteConfigurator.tsx` (952 lines, client). The configurator has these internal pieces: `TrustIcon`, `CountUpMoney`, `ProductVisual`, `SummaryRow`, `MiniSummary`. It uses `lib/makeYourQuote/{calculate,types,analytics}.ts`, `data/makeYourQuoteProducts.json` and `data/makeYourQuoteZipZones.json`, and posts to `app/api/makeyourquote/route.ts`, which calls `lib/makeYourQuote/quoteWebhook.ts`. Site chrome: `MobileCtaBar` and `CouponDropDown` are hidden on both quote paths.

#### Do not touch (restyle only)
- **Pricing math, FSC and zone logic, case counts:** all of `lib/makeYourQuote/calculate.ts`, plus configurator lines 266-284 (caseCount, subtotal, plateFees, freight, estimatedTotal, the 4-case minimum, canContinue) and 610-614 (tier cases and belowMinimum).
- **Form fields:** configurator lines 722-738 (name*, company, email*, phone, zip*; input types).
- **Submit and lead webhook:** configurator lines 350-385 (POST `/api/makeyourquote`), `app/api/makeyourquote/route.ts`, `lib/makeYourQuote/quoteWebhook.ts` (env `QUOTE_WEBHOOK_URL`).
- **Deep link `?item=`:** lines 286-297. Also leave alone the `trackQuoteEvent` calls, the `DISCLAIMER` text, the result rows (794-799), the trust item copy (65-70), and the `quote-web` class (globals.css hides it for print).
- **SEO:** the metadata block and JSON-LD in `app/makeyourquote/page.tsx`.

#### Current state compared with the homepage
The page already uses the shared green `page-hero` masthead with the serrated edge, `section-container`, `btn-primary`/`btn-secondary`, `rounded-xl` cards with `#E3E3DE` borders, and display-font headings. The overall look is close to the homepage. These are the differences:
- **Legacy tokens still in use** (44 one-off or legacy class hits):
  - `font-serif` at L520 (success h2) and L780 (big total). The homepage uses `font-display font-extrabold` with `fontStretch: 78%`.
  - `text-ink`, `text-muted`, `bg-cream` (L813 disclaimer box).
  - `border-kraft-300/40|60` and `border-kraft-400` at L172, 186, 219, 590, 679, 693, 708, 735, 754, 766, 806, 813, 916. The homepage uses `border-[#E3E3DE]`.
- **Old cream text on green:** `text-[#F4E8D8]` and `border-[#F4E8D880]` on selected product and tier cards (L596-600, 644, 652, 656). The homepage uses white or white/85 on green.
- **Heading inconsistencies:**
  - Step h2s are Title Case ("Select Bag Category", "Select Product", "Quote Results"). The homepage uses sentence case ("How ordering works").
  - The step h2 size is `text-3xl md:text-[2.5rem]`, while homepage section h2s are `text-4xl sm:text-5xl font-display font-extrabold` with `fontStretch 78%`. The step h2s rely on the base h2 style.
  - Mixed weights: `font-black` labels (L220, 351, 595, 651, 680, 686, 701) against the homepage's `font-semibold`/`font-bold` scale.
- **Color one-offs:**
  - Error red `#C0392B` with alpha backgrounds (L670, L820). There is no shared alert style.
  - Dim colors `#8A8A84`, `#D9D9D2`, `#F6F6F3`, `#C9C9C1`, `#FAFAF7`, `#5F5F5A`.
  - The product, quantity and print option buttons each use a different selected style: a solid green fill for product, tier, colors and sides, but a light `#EEF4EF` tint for category. Pick one selected-card pattern.
- **Shadows:** custom green-tinted shadows (`rgba(30,77,43,0.07/0.12/0.18)`) instead of the homepage `shadow-[0_14px_34px_rgba(26,26,26,0.10)]` / `--shadow-pop`.
- **Copy and walls of text:** very little. The Review step stacks a big total, five fact cards and the disclaimer. It is fine but dense on mobile. The "Plastic bags do not use custom print options, plate fees, or print configuration" line is jargon-heavy. The success state has no next-step links (back to catalog or text us). Consider adding a secondary "Text (704) 862-9256" link like the homepage CTAs.
- **CTAs:** the global footer CTA "See your price in about 2 minutes / Get a price" shows on the quote page itself and links back to `/makeyourquote`, which is redundant here. Note this only, since it is a chrome change and the restyle agent must not edit shared components.

#### Mobile (makeyourquote-mob.png)
- The fixed bottom Continue/Back bar (`z-[70]`, L916) overlaps the accessibility widget button at left. In the full-page capture it sits over the first category card.
- The flow panel's `min-h-[560px]` + `pb-28` plus the `pb-24` spacer div (L913) leave a large empty white block under the category cards and another gap before the footer CTA.
- The "Your quote" aside drops below the whole step panel on mobile, so the running price is far from the choices. `MiniSummary` is `hidden lg:grid xl:hidden`, so mobile gets no inline summary at all. Consider showing a compact summary on mobile.
- The hero trust list wraps to four stacked lines on mobile and pushes the tool below the fold.
- On desktop the disabled Continue button shows as a washed-out green (opacity-50), which is low contrast.

#### Accessibility
- **Heading order:** h1 > step h2 > aside h3 "Your quote". Acceptable, but the aside could be an h2.
- **Selected state not announced:**
  - Product (L584), quantity tier (L616), print color (L689) and print side (L704) buttons have no `aria-pressed`. Only category uses it.
  - Print color buttons read only "1"/"2"/"3", with no accessible name like "1 color".
- **Progress and live regions:**
  - The progress bar (L442) has no `role="progressbar"` or aria values.
  - The error `<p>` (L820) is not `role="alert"`/`aria-live`.
  - The "Preparing step" overlay (L471) has no `role="status"`.
- **Form:**
  - Inputs lack `autocomplete` (name, organization, email, tel, postal-code) and `required`/`aria-required`. The asterisk is visual only.
  - `outline-none` on inputs (L735) is overridden by the globals.css `#main-content input:focus` outline, so focus is still visible.
- **Images and SVG:**
  - The success checkmark SVG (L509) lacks `aria-hidden`.
  - Category images use `alt=""` (decorative, OK). The ProductVisual alt is "#25 SOS Grocery Bags" (OK).
- **Contrast:** `text-[#8A8A84]` upcoming step labels (L459) and the disabled tier text are about 3.4:1 on white, which fails AA for small text.

#### Data and copy inconsistencies (log for owner, do not change)
See "Hard-rule observations" below: lead time, the #25/#14 volume price inversion, the dead 9,000 tiers, the flat #15 price, the 3-color surcharge, freight wording and the #25 minimum wording.

### Info pages group

**Homepage standard (reference):** green `#1E4D2B` hero with `edge-serrated` bottom edge. Headings use `font-display` at 800 weight with `fontStretch 78%` (`heading-display` / `section-title`), in sentence case. Body text is `#3D3D39` and secondary text is `#5F5F5A`. Lines are `#E3E3DE`. Cards are `rounded-xl border border-[#E3E3DE] bg-white`, with a green border and `shadow-pop` on hover. Numbered steps use a `border-t-2 border-[#1A1A1A]` rule with a big green numeral. Buttons are `btn-primary`/`btn-secondary` with short labels like "Get a price" or "Text (704) 862-9256". Sections use `section-container py-16 md:py-24`, alternating cream and white bands. Links are green, underlined with `underline-offset-4`. The homepage uses no kicker in body sections, no `rounded-2xl` nested cards and no uppercase micro-labels except the hero kicker.

Every route in this group is wrapped by `app/layout.tsx` → `components/SiteChrome.tsx` (Navbar, Footer with the "See your price in about 2 minutes" CTA band, MobileCtaBar, AccessibilityControls). These files are shared and page agents must not edit them.

**Tiers:**
- **Already on standard:** `/about`, `/contact`, `/manufacturing`
- **Legacy panel layout:** `/shipping`, `/payments`, `/custom-printing`, `/request-sample`, `/gallery`
- **Missing hero:** `/samples`
- (`/returns` is owned by the legal group; see there.)

#### /about — `app/about/page.tsx`
- **Components:** siteConfig only (no local UI components).
- **Status:** Already matches the homepage: `page-hero`, facts strip, `section-title`, cards and numbered steps. It is the model for the other pages.
- **Minor issues:**
  - The fact `<dl>` puts the label in an sr-only `<dt>` and the value in a `<dd>`. That is fine, but the visible label is repeated inside the `dd`.
  - The "What we make" cards have no focus-visible outline. The homepage cards use `focus-visible:outline-[#1E4D2B]`.
  - The "Find us" card heading is `text-2xl` without `font-display`, which matches the homepage h3.
- **CTA:** Has `/makeyourquote`.
- **Mobile (screenshot):** Fine.

#### /contact — `app/contact/page.tsx` (+ `layout.tsx` metadata, `components/ContactForm.tsx`)
- **Page shell:** On standard (hero, aside card, "Get a price" link to `/makeyourquote`).
- **ContactForm is legacy styling:**
  - It uses `tonal-panel` (14px radius plus shadow) instead of the `rounded-xl` line card.
  - Inputs use `rounded-xl border-kraft-400/30` (legacy kraft name, very faint border) and have no explicit focus ring class. They rely on the global input focus in `globals.css`.
  - Labels are Title Case ("Full Name *", "Email Address *") and use `text-muted` at `text-sm`.
  - Success state uses `font-serif` (legacy alias), with Title Case "Back to Home".
  - "structured recommendation" is jargon.
  - The success `<section>` has no `role="status"`/`aria-live`.
  - The phone number is hard-coded instead of coming from siteConfig.
- The contact aside links use `text-brand-600`. That is the same hex as the standard, so it is fine.
- **Mobile (contact-mob.png):** The floating accessibility button overlaps the form's "Email Address" label at the left edge. The form is long, with 8 fields before the message, and has no grouping.
- **Heading order:** h1 → form h2 "Send a message" → aside h2. OK.

#### /manufacturing ("How we make bags") — `app/manufacturing/page.tsx`
- **Status:** Mostly on standard. The hero, the 2-column strengths with a dark top rule, and the photo cards all match the homepage.
- **Content problems:**
  - The page is thin and does not actually show "how we make bags" (no process steps, press, paper, proofing).
  - Each strength is an `h2` at `text-2xl`, making 4 h2s with no section title. They should be h3 under an h2.
  - `text-ink` is used instead of `#1A1A1A` (same value).
  - All 3 photos have the identical alt "Finished paper bag example". Alt text should describe each image: pharmacy GS-22 stock, 2-color custom, VB1 vet bag.
  - The photos are not linked and have no captions.
- **CTA:** There is no closing CTA in the body, only the hero CTA plus the footer band. `/makeyourquote` appears in the hero.
- **Mobile:** OK.

#### /shipping — `app/shipping/page.tsx`
- **Legacy look:**
  - Title Case headings ("Freight and FSC Rules", "Fuel Surcharge Groups").
  - The hero has two paragraphs that both define FSC (lines 32 and 35). The first is a `font-semibold` block crammed under the h1 with `mt-3`.
  - The three rules sit in `tonal-panel` cards in `text-sm font-semibold text-muted`, which is hard to scan and looks like fine print.
  - Zone cards are `surface-card rounded-2xl` nested inside a `tonal-panel` (card in card).
  - Zone labels use `text-accent-600` uppercase `font-black` micro-labels.
  - Values use `font-serif` (legacy alias).
  - `section-title text-2xl md:text-3xl` overrides the shared scale.
  - Section padding is `py-20` instead of `py-16 md:py-24`.
- **Buttons:** "Build a Quote" and "Contact Team" are Title Case and differ from the homepage's "Get a price".
- **Suggested restyle:**
  - Plain-language table or definition list, keeping the existing policy wording (do not rewrite policy).
  - Zones shown as a 3-row table.
  - The `/makeyourquote` CTA kept.
- **Mobile:** Stacked cards are fine. The text is small.

#### /payments — `app/payments/page.tsx`
- **Legacy look** (same pattern as Shipping):
  - Title Case h1 "Invoice Payment Guide".
  - Methods use `tonal-panel` with `font-serif` h2.
  - "3-Step Payment Flow" puts `surface-card rounded-2xl` inside a `tonal-panel`, with `text-accent-500` uppercase "STEP 1" micro-labels instead of the homepage's big green numerals with a `border-t-2` rule.
  - `btn-quiet` "Shipping Policy" is a third button style.
  - Copy is thin and generic ("Use this page for accepted methods, payment flow, and billing support.").
- **CTAs:**
  - The hero has a lone "Text Billing" button with no phone number shown.
  - "Contact Billing" goes to the general `/contact`.
  - There is no `/makeyourquote` link in the body.
- **Heading order:** h1 → h2 (Credit Card) → h2 (Check) → h2. OK but flat.

#### /custom-printing — `app/custom-printing/page.tsx`
- **Legacy look and jargon:**
  - Headings: "Print Programs That Scale With Your Brand", "Custom printing works best when the reorder lane is clear."
  - Phrases: "print depth", "reorder lane", "proofing path".
- **Too many panels:**
  - 5 capability chips as `tonal-panel` `text-sm` (three of them say "N-color custom printing").
  - Then 3 kicker-plus-`section-title` panels, then 2 more, then a "Next Step" panel, for 11 panels in total.
  - Every panel repeats a kicker, which is not the homepage pattern.
  - `section-title` is overridden to `text-2xl md:text-3xl`.
  - The "What to prepare" items are `surface-card rounded-2xl` inside a `tonal-panel`.
- **Content to add:** No product images. It should reuse the homepage print-options pattern: 1/2/3-color cards with real renders, each linking to `/makeyourquote?item=`.
- **CTAs:** The final panel says "Use the quote builder…" but its buttons are "Open Custom Catalog" plus a `btn-quiet` "Text Our Team". There is no quote button there; `/makeyourquote` is only in the hero ("Build a Quote").
- **Data conflict:** "3-4 week production schedule" conflicts with the homepage "2 to 3 weeks". Owner must decide.
- **Screenshot:** None.

#### /samples — `app/samples/page.tsx` (+ `components/SampleRequestForm.tsx`)
- **Layout:** No green `page-hero`. It uses a cream `section-container` header with `heading-display` (dark), so it is inconsistent with every other info page. That may be intentional because it is a noindex landing page reached from mailers (`?src=`).
- **Form styling** (better than ContactForm: `min-h-12` targets, `text-base`):
  - `tonal-panel` wrapper.
  - `border-kraft-400/30` inputs and checkbox rows.
  - The thank-you heading uses `font-serif`; labels are `text-muted` (homepage uses ink semibold labels).
- **Form content:**
  - Assumes dispensaries: "Dispensary *" field, state default "CO".
  - Only a `role="status"` success message. No CTA to `/makeyourquote` on the page or after success.
- **Page width:** The page is narrow, `max-w-2xl`, with an empty right column on desktop. A side panel could show the sizes.
- **Data:** The sample sizes and dimensions, fields and submit flow must not change.

#### /request-sample — `app/request-sample/page.tsx` (+ `layout.tsx` metadata)
- **Legacy look:**
  - Title Case "Request Samples", "Include These Details".
  - The h1 uses `mt-5` versus `mt-4` on the standard pages.
  - Four `surface-card rounded-2xl` `text-sm font-semibold text-muted` chips inside a `tonal-panel` (decorative cards for a plain list).
  - Buttons "Contact Form" and "Go to Contact Form".
- **Duplicates `/samples`:** This page has no form and just points to `/contact`. Recommend it link to `/samples` (owner content decision). Do not change URLs.
- **CTA:** No `/makeyourquote` link, even though the copy mentions the "quote builder".

#### /gallery — `app/gallery/page.tsx` (+ `layout.tsx` metadata; data from `app/api/gallery/route.ts`)
- **Legacy look:**
  - Title Case "Production Gallery", "Need Help Choosing a Program?".
  - "program imagery" is jargon.
  - Tiles are `surface-card rounded-2xl` with `border-kraft-400/40` and `text-accent-600` uppercase captions.
  - The lightbox backdrop is `bg-brand-600/85` (a green overlay; neutral black is the norm).
  - The "Loading gallery..." empty state is a heavy `tonal-panel`; the final section has no vertical padding.
- **Data issues:**
  - `public/gallery/{custom,pharmacy}` are empty, so every image comes from `/public/catalog`.
  - The API computes the folder relative to `public/gallery`, so captions will read like `../catalog/pharmacy/gs`. This is an ugly visible label.
  - Order is randomised on every request.
- **A11y:**
  - Alt text is the raw file name (e.g. "GS-22-FRONT").
  - The tile buttons have no `focus-visible` style.
  - The lightbox is a div with no `role="dialog"`/`aria-modal`, no focus move or trap, and focus is not returned to the trigger. Escape works.
  - "Loading gallery..." has no `aria-live`.
- **Performance:** The lightbox image is `unoptimized` with `sizes="100vw"`, and the tiles load every catalog image (potentially hundreds) with no pagination.
- **CTA:** The bottom CTA is "Browse Catalogs" only. Add `/makeyourquote`.
- **Rendering:** It is a client component, so metadata lives in `layout.tsx`.

#### Cross-page fixes for the info group (page files only, using existing shared classes)
1. **Headings:** Sentence case everywhere. Use plain `section-title` (no size overrides) and drop the per-panel kickers in the body.
2. **Cards:** Replace `tonal-panel` / `surface-card rounded-2xl` nesting with single `rounded-xl border border-[#E3E3DE] bg-white` cards or ruled lists.
3. **Legacy classes:** Remove `font-serif`, `text-accent-*`, `border-kraft-*`, `border-accent-*`, `text-[#2B2B28]` and `text-[#F4E8D8]`. Use `#1A1A1A`, `#3D3D39`, `#5F5F5A` and `#E3E3DE`.
4. **Spacing:** `py-20` → `py-16 md:py-24`. Body copy `text-sm font-semibold text-muted` → regular `text-[#3D3D39]` at base or lg size.
5. **Buttons:** Labels "Get a price" (`/makeyourquote`) and "Text (704) 862-9256". Drop `btn-quiet` and Title Case labels.
6. **Numbered steps:** Use the homepage pattern (big green numeral plus `border-t-2` rule) for payment steps and the custom-printing process.
7. **CTA:** Every info page should have a body CTA to `/makeyourquote` (payments, request-sample, samples and gallery lack one; custom-printing's closing panel lacks one).
8. **A11y:** Gallery dialog semantics and focus handling; manufacturing and gallery alt text; focus-visible on card links (About, Gallery).
9. **Shared-component change requests** (log only):
   - AccessibilityControls overlaps form labels and body text on mobile.
   - Gallery API folder label (`app/api/gallery/route.ts`, not UI; out of scope for page agents).
   - ContactForm and SampleRequestForm are used only by this group, so the info agent owns their **styling**, but their form logic must not change.

### Blog group

**Homepage standard (reference):** white or cream sections divided by `border-[#E3E3DE]`; headings are `font-display` extrabold, condensed (`fontStretch 78%`), `text-[#1A1A1A]`, `text-4xl sm:text-5xl` for section H2s; body is `text-lg text-[#3D3D39]`; links are `font-semibold text-[#1E4D2B] underline underline-offset-4`; buttons are `.btn-primary` (solid green, 8px radius, 48px min height) and `.btn-secondary` (outlined); `.section-container` is 1200px with `px-5 md:px-8`; inner pages use the green `.page-hero` masthead with a serrated edge. h1/h2/h3 get the display face globally (globals.css:73-89).

**Shared files:** all 8 posts are thin data files (metadata + `sections[]` + `internalLinks[]`) that render `components/BlogPostTemplate.tsx`, which in turn renders `NewsletterSignup` and `seo/StructuredData`. **Almost every visual fix for the posts is in BlogPostTemplate.tsx.** The post page files only hold copy, which must not change. Both BlogPostTemplate and NewsletterSignup are imported only by blog routes (checked with grep), so the blog agent owns them (see ownership map). The Article JSON-LD in BlogPostTemplate and the newsletter submit logic must not change.

#### /blog — `app/blog/page.tsx`
Sample URL: `/blog`. Components: none (inline list).

- **Close to the standard already:** green `page-hero` with `kicker` and `heading-display`, `.section-container`, `border-[#E3E3DE]` rules, `#3D3D39` body text, green "Read the guide →" links.
- **Differences:**
  - Post-title H2s are `text-2xl md:text-[1.75rem]`, plain `text-ink`. They work, but they're smaller than the homepage's card headings, and `group-hover:text-brand-600` is the only hover cue (no underline).
  - Dates are plain `text-sm text-[#5F5F5A]`.
  - The grid is just bordered rows. There are no cards, images or category tags, so the page looks like a text list next to the photo-rich homepage. A category label (Pharmacy / Dispensary / Vet / Ordering) would help scanning.
- **Missing CTA:** the body has no link to `/makeyourquote` and no "not sure what size?" prompt. Only the global footer CTA band offers one.
- **Mobile (blog-mob.png):** the floating accessibility button covers the first letters of the second post. That is a shared component; log it. There's a large empty band before the footer (the `pb-16` and the section padding stack up).
- **A11y:** the heading order h1 → h2 is fine. Each card's link wraps the h2 and the excerpt, so screen readers read the whole card as one long link name. Focus style relies on browser defaults (no `focus-visible` ring on `.group` links). The arrow is `aria-hidden`, which is correct.

#### Post template — 8 routes
Routes: `/blog/how-many-pharmacy-bags-per-case`, `/blog/rx-bag-sizes-chart`, `/blog/dispensary-exit-bag-requirements`, `/blog/child-resistant-vs-standard-pharmacy-bags`, `/blog/how-to-order-custom-printed-paper-bags`, `/blog/veterinary-bag-sizes-guide`, `/blog/buying-direct-vs-distributor-pharmacy-bags`, `/blog/custom-bag-lead-times`. Each is static, and the sample URL is the route itself.

**Hero (BlogPostTemplate.tsx:56-71)**
- The "Back to Blog" `btn-secondary` sits above the kicker. A small text link or breadcrumb would match better.
- Kicker "Bag Supply Co Blog" is generic. The post's topic would be more useful there.
- **Date contrast failure:** the date uses `text-[#5F5F5A]` on the green `page-hero` background (#1E4D2B), roughly 1.9:1. In blog_rx_bag_sizes_chart-desk.png, "MARCH 6, 2026" is nearly invisible. It should use `text-white/70` or `muted-text`.
- The `btn-primary` "Build a Quote" in the hero flips to white on green, which is good. Its label differs from the site-wide "Get a price".

**Article body (BlogPostTemplate.tsx:73-89)**
- **Walls of text:** every post puts 6–7 sections × 2 long paragraphs inside one giant white `tonal-panel` card. Line length is about 120+ characters on desktop (no `max-w-prose`), and the body is `text-sm md:text-base text-muted`, smaller and lighter than the homepage's `text-lg text-[#3D3D39]`.
- Section H2s use the legacy `font-serif` class with `text-2xl md:text-3xl`.
- `py-20` is heavier than the homepage's `py-16 md:py-24` rhythm. On mobile the card padding plus the gutter makes the column narrow (rx-bag-sizes mobile: about 6,500px tall).
- How to break it up (layout only, copy unchanged): drop the one big card and use a readable column (`max-w-3xl`); a sticky table of contents on desktop; render "Step 1…Step 7" headings in how-to-order as homepage-style steps; a mid-article CTA card to `/makeyourquote` after section 3.
- No images in any post. Product renders already used on the homepage could be reused, with alt text.

**"Helpful Internal Links" panel (BlogPostTemplate.tsx:92-103)**
- The `section-title` H2 (2.75rem) is bigger than the article's own H2s, which inverts the hierarchy. "Helpful Internal Links" is SEO-speak; "Keep reading" or "Related" would be better (template UI, not meta).
- The links render as a row of equal outlined `btn-secondary` buttons. When one of them is `/makeyourquote`, it should be the primary button, and the rest text links.

**Newsletter (NewsletterSignup.tsx)**
- H2 is `font-black text-[#1E4D2B]`, green and heavier than every other heading on the site. The question-style heading is long.
- The input uses `text-[#1E4D2B]`, `rounded-md` and `py-2` (about 38px tall), which doesn't match the 48px buttons.
- Microcopy is `text-xs`. The error colour `#A44A3F` is a one-off. No visible focus ring beyond browser default.
- It sits in a second card stacked right under the links card with only `pt-3` between them.

**A11y (posts)**
- The h1 → h2 order is fine, but the newsletter and links-panel H2s compete with the article's H2s; wrap them in an `<aside>`.
- The `<article>` element wraps only the body, not the H1.
- Low-contrast date, as noted above.

**Content / data notes:** flag only, see "Hard-rule observations".

### Legal and miscellaneous group

**Homepage standard (reference).** Cream `site-surface` background. White sections separated by `border-[#E3E3DE]`. Headings use `font-display` at weight 800 and 78% width, ink `#1A1A1A`, `text-4xl sm:text-5xl`. Body text is `#3D3D39`. Small text is `#5F5F5A`. Cards are `rounded-xl border-[#E3E3DE] bg-white`. Buttons are `.btn-primary` and `.btn-secondary`: 8px radius, 48px tall. Links are green `#1E4D2B` with an underline at offset 4. Sections use `section-container` with `py-16 md:py-24`. Inner pages use the green `.page-hero` with a serrated edge.

The legal audit also reviewed `/gallery`, `/samples`, `/request-sample` (owned by info), `/products` (owned by catalog), `/partners/dropship` and `/local/[city]` (owned by industry); its findings for those routes are merged into the owning groups above.

#### /terms — `app/terms/page.tsx` (no local component imports)
- **Effective date can't be seen:** `text-accent-500` (line 25) now maps to `#1e4d2b`, the same green as the `.page-hero` background. The "Effective Date: March 2026" line is invisible (desktop screenshot confirms). Use the hero's muted white or `muted-text`.
- **Legacy classes throughout:** `font-serif`, `text-ink`, `text-accent-500` on H3s (green H3s; homepage H3s are ink), `border-kraft-400/40` on the `<hr>`s, and `bg-cream border-2 border-accent-400/40 rounded-2xl` on the returns callout (line 143). Body text is a one-off `#2B2B28` with `leading-8`.
- **Wall of text:** 11 sections inside one giant `tonal-panel`, divided by `<hr>`s. On mobile the page is about 9,000px tall. No table of contents or jump links. Suggestions:
  - 2-column layout on desktop: sticky section nav on the left and plain prose on the right, with no card.
  - Homepage H2 sizing for section titles and ink H3s.
  - Fee bullets (3% surcharge, 2% finance charge, $75 setup) as a scannable list, without changing the wording.
- **Returns callout (section 6):** cream box with a heavy border and a `font-black` green lead line; use the homepage card style.
- **Links:** `text-brand-600 underline` instead of the homepage underline-link classes.
- **No CTA:** only the footer CTA; acceptable for a legal page. A small "Questions? Text us" block is optional.
- **A11y:** H1 → H2 → H3 is correct. Section 6.2's H3 is a full sentence ending in a colon; style it shorter without changing the words, or leave it.

#### /privacy-policy — `app/privacy-policy/page.tsx`
- **Thin page:** three one-line cards (`tonal-panel`, `font-serif text-2xl text-ink`), too much card for too little text. Use a single white prose section with the homepage H2 style and `#3D3D39` body text.
- It has no effective date and no contact line.
- **Content gap (owner decision; do not invent copy):** the site loads Microsoft Clarity (`app/layout.tsx`) and a visitor beacon, but the policy doesn't mention analytics or cookies.
- **Legacy classes:** `font-serif`, `text-ink`, `muted-text`.

#### /returns — `app/returns/page.tsx`
- **Invisible hero line:** `text-accent-500` "Defective product claims only" (line 52) is green on the green hero.
- **One-off card styles:**
  - First card: `rounded-[2.5rem]`, a 135° green gradient (`#1E4D2B,#225935,#173A21`), `border-kraft-400/60`, `text-[#FAF6F0]`, `text-[#F4E8D8]` and a custom shadow (lines 76-93).
  - Last card: `rounded-[2.5rem] bg-[#FAF6F0] border-accent-400/40` with a custom kicker `text-xs font-black … text-accent-500` ("Need Help?", line 102).
  - The other cards are `tonal-panel` with green `font-serif text-brand-600` H2s.
- **Other style issues:** body text `#2B2B28` with `leading-8`; kicker says "Legal"; "Contact Team" is Title Case; the secondary button contains the full email address and may wrap at 390px.
- **Structure:** five stacked full-width prose cards form a wall of text. Make it a `max-w-3xl` prose list or a qualifies / does-not-qualify definition list.
- **Missing from navigation:** the footer links only Terms and Privacy. No screenshot exists.
- **Metadata:** uses its own `generateMetadata`, which must not change.

#### 404 — **MISSING** `app/not-found.tsx` (also no `app/error.tsx` or `app/global-error.tsx`)
- The screenshot `this_page_does_not_exist-desk.png` shows the default Next.js "404 | This page could not be found." centered in an empty cream area.
- The global `h1, h2 { font-stretch:78%; letter-spacing:-0.015em }` rule squashes the default markup; the text renders with no visible word spacing.
- There is no navigation help, search, or CTA.
- **Needs a new `app/not-found.tsx`** (legal agent): a `page-hero` or plain section with an H1 such as "We can't find that page", links to `/catalog`, the industries and `/contact`, and a primary "Get a price" to `/makeyourquote`. Consider an `app/error.tsx` with the same pattern. Adding a 404 page does not change any existing URL or meta.
- Note: `/s/[slug]` 404s return plain text, not this page.

#### Cross-cutting (legal)
- Every page here still uses the legacy `font-serif`, `text-ink`, `text-accent-*`, `border-kraft-*` and `bg-cream`.
- `text-accent-500` inside `.page-hero` is green on green: terms:25, returns:52.
- Radii are inconsistent: `rounded-2xl`, `rounded-3xl` and `rounded-[2.5rem]` vs the homepage `rounded-xl`.
- The footer links only Terms and Privacy; `/returns`, `/gallery` and `/products` are not linked (Footer change request, log only).
- The accessibility widget button overlaps body text in the terms mobile screenshot.

## Hard-rule observations

Deduplicated across all six group audits. **None of these may be changed silently by a page agent**: prices, data, URLs and meta stay as they are. Each item is copied into `DECISIONS.md` for owner input.

### Clean checks (no violations found)
- **"Cardinal":** `grep -riIl cardinal` over `app components lib data public` (admin excluded): **0 matches**.
- **PMB / "6120 Old Monroe":** 0 matches. The address used everywhere is `components/siteConfig.ts:7` "912 Houston Drive, Monroe, NC 28110".
- **Cart / checkout / buy-now / add-to-cart:** no purchase flow anywhere. Every CTA goes to `/makeyourquote`, a size page, or `/contact`; `/makeyourquote` submits a quote request only. "checkout" appears only as copy (e.g. `app/catalog/retail-bags/page.tsx:28` "Wholesale Retail Checkout Bags", `app/blog/dispensary-exit-bag-requirements/page.tsx:23` "after checkout") and once in `app/terms/page.tsx:100` (see below).
- **Mylar / cigar pages or links:** none.
- **Fabricated reviews, ratings, testimonials, client logos, awards:** none found. Unverified claims are listed under social proof below.

### Removed-product references (labels, events)
- `components/CatalogExplorerClient.tsx:83` — "Exit bags, labels, and compliant packaging paths." (no labels product exists)
- `components/DropShipPartnerLanding.tsx:129` — "Event Companies" (industry chip); `:274-275` "…wineries, event companies, and retailers"; `:547` "event production companies, and boutique retailers"; `:634` "wineries, event companies, and retailers nationwide".
- FYI only: `components/DropShipPartnerLanding.tsx:319` — "Blind labels on every box" (shipping labels, not a labels product).

### Checkout wording
- `app/terms/page.tsx:100` — "standard shipping rates, which will be displayed at checkout or included in your quote" — implies a checkout flow the site does not have.

### Lead time (homepage `app/page.tsx:75`: "Most orders ship 2 to 3 weeks after you approve the proof")
- `components/CatalogExplorerClient.tsx:497` — "3-4 weeks after proof"
- `lib/catalogProducts.ts:235` — "Custom print lead time: 3-4 weeks after proof approval"; `:240` "Custom: 3-4 weeks" (shown on SKU page)
- `app/catalog/custom/page.tsx:16` — "Lead time is about 4 weeks after you approve the proof."
- `lib/customCatalogContent.ts:29` — "Standard lead time is about 4 weeks after proof approval"; `:78` "{ value: 'About 4 weeks', label: 'After you approve the proof' }"
- `lib/makeYourQuote/calculate.ts:43` — "Custom printed paper bags typically ship in 3-4 weeks after artwork approval." (quote Review step)
- `components/IndustryLandingPage.tsx:51-53` — "Generic Same Day (Before 1 PM ET)", "Custom 3-4 Weeks", "Net 30 Available"
- `components/seo/IndustryHubPage.tsx:48` — "Same-day or 3-4 weeks"
- `components/IndustrySolutionsSection.tsx:32,50,68,78,86` — "Custom print: 3–4 weeks after proof"
- `app/custom-pharmacy-paper-bags/page.tsx:21` — "3 to 4 week lead times for most custom runs"
- `app/custom-printing/page.tsx:57` — "Most custom orders move on a 3-4 week production schedule after artwork approval."
- `app/blog/custom-bag-lead-times/page.tsx:17` — "stock in roughly 3 to 5 days and custom in roughly 3 to 4 weeks after approvals" (stock is "Same day" elsewhere)
- `app/terms/page.tsx:94` — "Custom-printed orders ship within 3–4 weeks from artwork approval."
- `components/DropShipPartnerLanding.tsx:114,141,164,206` — "3–4 weeks from artwork approval" / stat "3–4 Weeks"

### Freight / shipping wording (homepage `app/page.tsx:85`: "Orders of 8 cases or more have no freight charge, only a fuel surcharge based on your zone. Smaller orders ship UPS Ground at cost.")
- `app/catalog/custom/page.tsx:15` — "Orders of 8 cases or more ship freight-free to commercial addresses. Smaller orders ship at standard UPS rates."
- `lib/customCatalogContent.ts:32` — "Free freight to commercial addresses on orders of 8 cases or more"; `:77` "{ value: '8+ cases', label: 'Free freight to commercial addresses' }"
- `app/catalog/retail-bags/page.tsx:38` — "Free shipping on 2+ cases"; `lib/retailCatalog.ts:54` "Order 2+ cases and get free shipping."; `app/industries/retail/page.tsx:62` "Free shipping on 2+ cases"
- `data/catalogProducts.json:289` — "Classic RX … is on sale for $110 with free shipping. #12-DS (7" x 10") pricing remains unchanged and is not free shipping."; `:293` "Classic RX (10" x 5" x 1") 1000 qty - FREE SHIPPING"
- `app/distributors/page.tsx:141` — "Free shipping on 8+ cases"
- `components/DropShipPartnerLanding.tsx:170` — "8 Cases or More? Shipping's on Us." (a 5–10% FSC still applies); FSC zones at `:192-194` (5% / 7.5% / 10%) to verify against `/shipping`
- `app/terms/page.tsx:97-100` — "4.2 Free Shipping … Free standard shipping is available on qualifying orders of 8 or more cases" (no mention of the fuel surcharge)
- `app/shipping/page.tsx:13-15` — "Orders under 8 cases ship UPS Ground and freight is added to invoice." / "Orders at 8+ cases use Fuel Surcharge (FSC) only based on zone group." / "Large LTL orders use pallet-based Fuel Surcharge…" — consistent in substance, different wording; `:32` and `:35` define FSC twice
- `lib/makeYourQuote/calculate.ts:85-90` — under 8 cases: "Shipping calculated after quote review" (vs homepage "UPS Ground at cost")
- `app/pharmacy-paper-bags-wholesale/page.tsx:19` — "Same-day shipping on select stock programs"
- `lib/seo/delivery.ts:10-11`, `components/seo/IndustryCityPage.tsx:117,188` — "Same-day pickup" / "Orders picked before the daily cutoff can be staged for same-day pickup in Monroe, NC" (verify)

### Minimums and fees
- `app/page.tsx:65` — "4 cases per size. For the #25 the minimum is 6,000 bags." vs the enforced 4-case rule (`components/MakeYourQuoteConfigurator.tsx:272`; #25 pack 1,000 = 4,000 bags; #26 offers a 4,000 tier)
- `app/catalog/custom/page.tsx:12` — "4-case minimum for each bag size." With custom #25 at 2,000 per case (`data/catalogProducts.json:642`) that is 8,000 bags
- `data/catalogProducts.json:642` (custom #25 2,000/case, $133.08) vs `:42` (stock #25 1,000/case, $65.91) — case quantity differs between programs
- `components/DropShipPartnerLanding.tsx:100` — "We don't lock you into rigid order minimums"; `:287` "No contracts. No minimums. No complexity."
- `app/distributors/page.tsx:19-20,25,247,293` — "no minimums" on stock white/kraft bags
- `app/custom-pharmacy-paper-bags/page.tsx:20`, `app/independent-pharmacy-packaging/page.tsx:20`, `app/made-in-usa-paper-bags/page.tsx:20` — "Low minimum…" (vague vs the stated minimum)
- `app/blog/dispensary-exit-bag-requirements/page.tsx:37-38` — recommends "mini-case" ordering; no mini-case product exists
- $75 fee described four ways: homepage `components/home/SizeLineup.tsx:175` "Add a one-time $75 plate per size"; `app/catalog/custom/page.tsx:13` "A one-time $75 art and plate fee covers your first order. It applies again only if the art changes."; `lib/customCatalogContent.ts:30` "$75 art and plate fee applies to initial orders and proof changes"; `app/terms/page.tsx:121` "…$75 applies to all new customer custom print orders"; `components/DropShipPartnerLanding.tsx:114` "Setup fee is a one-time $75 for new accounts."; `app/distributors/page.tsx:29,250` "one-time $75 setup fee"; calculator `lib/makeYourQuote/calculate.ts:38-40` charges $75 front / $110 front + back
- 3-color surcharge: `app/page.tsx:51` "Adds 25% on smaller runs" (and SizeLineup:175) but `lib/makeYourQuote/calculate.ts` never prices by color count
- `app/distributors/page.tsx:58,143,339` — "Up to 20% savings on pallet orders"

### Prices and product data
- `data/makeYourQuoteProducts.json` #25 — 6,000 @ $83.45/M = $500.70 vs 8,000 @ $62.28/M = $498.24: the larger run is cheaper in total (shown in homepage and `/dispensaries` SizeLineup)
- `data/makeYourQuoteProducts.json` #14 — 6,000 @ $63.06/M = $378.36 vs 8,000 @ $47.11/M = $376.88: same inversion
- `data/makeYourQuoteProducts.json` #21/#22/#23/#12 — 9,000-tier totals exceed 12,000-tier totals (#21 $363.24 vs $361.32; #22 $454.32 vs $453.24; #23 $446.22 vs $443.88; #12 $437.94 vs $435.96); the 9,000 tier is 3 cases and is disabled by the configurator (`MakeYourQuoteConfigurator.tsx:614`)
- `data/makeYourQuoteProducts.json` #15 — 4,000/6,000/8,000/9,000 all $90.51/M (no volume break)
- Homepage SizeLineup per-1,000 display: "#25 6,000 bags $83.45" vs "8,000 bags $91.84" (audit-reported from the screenshot; cross-check against the JSON, which says $62.28 at 8,000)
- `data/catalogProducts.json:38` — #23 3,000/case: GS 117.42, TY 117.41, FC1C 117.40, FC2C 117.39 (cent-level drift); also hard-coded in `components/catalog/PharmacyCatalogClient.tsx:14` "$117.41" and `:29` "$117.42"
- `data/catalogProducts.json` FC1C/FC2C — "#22 … 119.8" and "#14 … 99.68": custom priced at or below stock ($119.81, $99.69)
- `lib/customCatalogContent.ts:16` — "Two ink colors for the same price as one." (FC2C 117.39 vs FC1C 117.40)
- `components/catalog/PharmacyCatalogClient.tsx:7-47`, `components/catalog/VeterinaryCatalogClient.tsx:18-46` — hard-coded size/price data duplicating `data/catalogProducts.json`
- `app/industries/smoke-shops/page.tsx:95` — "From {money(43.4)} / case" (hard-coded; matches data today)
- `app/distributors/page.tsx:62-134` — hard-coded pallet table, e.g. "6lb Bag 6 x 3.5 x 11 $53 min 1,000", "Rx Bag 3.5 x 1.5 x 10 $78 min 3,000", inconsistent with homepage minimums and `makeYourQuoteProducts` #25 $83.45 @ 6,000
- `app/distributors/page.tsx:22-25`, `components/DistributorRequestForm.tsx:17` — "Stock Kraft Paper Bags" / "kraft paper bags"; no kraft products exist in `data/catalogProducts.json`
- `app/products/page.tsx:50` — "From {money(product.startingPrice)}/case" (per case) vs homepage per 1,000 bags; check the two agree
- `data/catalogProducts.json:26` — "…our most popular item for many years … Eight Quantity/Size options." (9 sizes listed); `components/IndustrySolutionsSection.tsx:40` "eight size options" (9 in data)
- `app/blog/rx-bag-sizes-chart/page.tsx:8,23-24,30,44,68` and `app/blog/page.tsx:25` — "#6, #8, #10, #12, and #14 pharmacy bag sizes"; #6 and #8 are not sold and #10 is not a pharmacy size
- `app/blog/how-many-pharmacy-bags-per-case/page.tsx:23` — "5x2x10, 6x3.5x11, 7x4x13, and 10x5x15" (#26 is 6.5x4x13.5; no 10x5x15 bag)
- `components/CatalogExplorerClient.tsx:340-353` — "USA-Made Collection" / "Seasonal Collection" filters match 0 of 25 products

### Social proof and unverified claims
- `components/DropShipPartnerLanding.tsx:281` — "Trusted by pharmacies, dispensaries, veterinary clinics, and retailers across 40+ states."
- `components/DropShipPartnerLanding.tsx:546-547` — "We've shipped for pharmacies across the Southeast, dispensaries from coast to coast, veterinary groups, event production companies…"
- `components/DropShipPartnerLanding.tsx:598` — "Most partners are up and running within 48 hours" (vs `:154`/`:220` "within one business day")
- `components/DropShipPartnerLanding.tsx:145` — "100% Blind" stat (FYI)
- `data/catalogProducts.json:691` — "FULL-CUSTOM, 2-COLOR, BAGS ARE OUR MOST POPULAR OPTION!"; `lib/customCatalogContent.ts:17` "Our most ordered print."; `data/catalogProducts.json:26` "our most popular item for many years"
- `components/catalog/VeterinaryCatalogClient.tsx:133` — gallery of **real client bags** with names, addresses and phone numbers (`public/catalog/veterinary/vb1/a50ecf2ed2_IMG_0477_aef43c55.JPG` "Carolina Veterinary Specialists"; `vb6/15b131caac_IMG_8482_7d1515c9.JPG` "Neffsville Veterinary Clinic", Lancaster PA, with AAHA logo). Not fabricated; needs owner permission confirmation.
- `components/seo/IndustryCityPage.tsx:122-126` — "Wholesale alternatives" competitor count card (CBP data; off-brand, not fabricated)
- `lib/customCatalogContent.ts:40` "We follow up within 24 hours" vs `data/catalogProducts.json:626` "less than 24 hours" (minor drift)
- Factual trust items that match the homepage (no action): `components/MakeYourQuoteConfigurator.tsx:65-70`, `app/about/page.tsx:14-17`.

### Contact, brand and placeholder copy
- `app/returns/page.tsx:26,62-63,106-107` — "support@bagsupplyco.com" vs `components/siteConfig.ts` "Marc.Castella@bagsupplyco.com" used elsewhere
- `app/terms/page.tsx:157` — "Notify BagSupplyCo within 5 business days of delivery … Marc.Castella@bagsupplyco.com" vs `app/returns/page.tsx:26` "within 7 days … support@bagsupplyco.com"; remedies differ (`terms:174-176` replacement/credit vs `returns:41` "replaced or refunded at our discretion")
- `app/returns/page.tsx:7,10,21,56` — "BagSupplyCo" (site-wide brand is "Bag Supply Co"; `:7` is the meta title, do not change)
- `app/distributors/page.tsx:507` — visible placeholder kicker "Footer CTA"
- `app/industries/pharmacies/page.tsx:272`, `app/industries/smoke-shops/page.tsx:227` — visible placeholder kicker "Contact CTA"
- `app/distributors/page.tsx:514-515` — public `<Link href="/admin">Log in to your account</Link>`
- `app/blog/custom-bag-lead-times/page.tsx:6,73`, `app/blog/page.tsx:63` — "What to Expect in 2025"; `app/blog/dispensary-exit-bag-requirements/page.tsx:6,66` "(2025 Guide)" (stale year; meta, do not change). The same title promises "by State" but has no state data.
- `app/blog/buying-direct-vs-distributor-pharmacy-bags/page.tsx` argues against distributors while `/distributors` runs a distributor program (messaging conflict)
- `app/privacy-policy/page.tsx` — no mention of the analytics loaded in `app/layout.tsx` (Clarity, visitor beacon)
- Meta noted only (do not change): `app/makeyourquote/page.tsx:7` "…in a premium quote builder."; `app/manufacturing/page.tsx:9` "predictable production and recurring supply support".
- Chrome (FYI): `components/CouponDropDown.tsx:167` "Get Employee Pricing" floating button overlaps hero content on mobile on `/catalog` and `/products` routes.

## Addendum (critic)

Completeness check: every `page.tsx` / `layout.tsx` / `not-found.tsx` / UI `.tsx` under `app/` and `components/` (admin and api excluded) was compared to the route inventory above and the group ownership list.

- **`app/components/VisitorBeacon.tsx`** (not in the inventory or ownership list) — client analytics beacon mounted in `app/layout.tsx:5,96`; it `return null` (line 92), so it has no visible UI. **Group: skip** (shared/root-layout dependency; do not touch tracking logic). Already referenced in DECISIONS.md under privacy (analytics not disclosed in `/privacy-policy`).
- **`app/sitemap.ts`** — already listed as out of scope (Project map, DECISIONS (c)); not in the ownership list. **Group: skip** (no UI; sitemap URLs must not change).
- **`app/not-found.tsx`** — still missing; already assigned to **legal** (inventory row, DECISIONS (i)). Not in the ownership list; the legal agent owns the new file.
- No `loading.tsx`, `error.tsx`, `global-error.tsx`, `template.tsx`, `opengraph-image` or `icon` files exist under `app/`.
- All other route and component files match the inventory/ownership list.
