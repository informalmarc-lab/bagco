# Blog group notes

Files edited: app/blog/page.tsx, components/BlogPostTemplate.tsx, components/NewsletterSignup.tsx, all 8 app/blog/*/page.tsx (one import + one `media` prop each; copy, metadata, sections and internalLinks untouched).
New files: components/pages/blog/postMedia.ts (topic label + photo per slug), components/pages/blog/BlogPhoto.tsx (next/image in a fixed-ratio box).

## Component change requests
- AccessibilityControls (shared): the floating button covers the first letters of the second post card on /blog at 375px (audit blog-mob.png). Request: give it a smaller footprint or an inset that clears the page gutter on mobile.
- Eyebrow / Card: no request. A "stretched link card" variant of Card (link on the title, `after:inset-0` overlay, focus-within ring on the card) would help other index pages; I built it inline in app/blog/page.tsx using CARD_BASE. Consider adding `Card` prop `linkMode="stretched"` later.

## Trimmed copy
- None of the article copy changed.
- Template UI labels (not post copy): "Back to Blog" button became the breadcrumb "Blog / <title>"; "Build a Quote" hero button became "Get a price" (README label rule), plus "Text (704) 862-9256" added; "Helpful Internal Links" heading became "Keep reading".
- The `internalLinks` entry with href /makeyourquote and label "Build a Quote" (in 6 posts) now renders as the "Get a price" button in the end-of-article Callout instead of a separate outlined button with that label. The href target is unchanged; the other links render as cards with their existing labels.

## Judgment calls
- Eyebrow above each post H1 now shows the post topic (Pharmacy / Dispensary / Vet clinics / Ordering) from postMedia.ts; fallback is the old "Bag Supply Co Blog".
- Date moved into the PageHero `note` slot as `<time>` (muted-text), fixing the 1.9:1 contrast failure.
- Article body: single readable column `max-w-[68ch]`, 18px body text, H2s at Heading size "band", hairline + generous spacing between sections, no wrapping card. Desktop (lg+) gets a sticky "In this guide" contents list linking to section anchors (ids generated from headings; no copy change). Hidden below lg to keep mobile short.
- New short UI copy: mid-article Callout after section 3 ("Know your sizes and quantities? Prices are online, no sales call needed.") on posts with more than 4 sections; end Callout "Every order starts with a price online and a proof you approve before anything prints." (proof approval is a verified trust fact). Blog index Callout: "Not sure which size you need? Text us and a person on our team will answer." (README FAQ intro wording).
- Hero aside photo per post: real customer bag photos already used in the homepage PhotoStrip (same alt text), and the custom 2/3-color studio renders for the ordering posts. Dispensary post uses the CBC-DMC11 dispensary render (alt written new: "White paper dispensary bag printed in black with a Medical Marijuana Natural Product design").
- Blog index: list rows became photo cards (2-up from md, image left from sm) with topic + date line; the link is only on the title (stretched overlay), so screen readers get a short link name; thumbnails are alt="" since the title says the same thing. First thumbnail priority, the rest lazy.
- `<article>` now wraps the hero (H1) and the body; related links + newsletter sit in an `<aside>` after it.
- NewsletterSignup: white hairline card, two columns on lg, Heading (size step when compact, band otherwise, ink not green), 48px input with token border and brand focus ring, text-error for errors, 14px microcopy. Handler, state, endpoint, field and messages unchanged.

## Hard-rule / data observations (flag only, nothing changed)
- No "Cardinal", PMB address, Mylar, labels, cigar or cart/buy-now text in blog files. "checkout" appears only as copy about store checkout counters.
- rx-bag-sizes-chart and blog index excerpt describe "#6, #8, #10, #12, and #14" pharmacy sizes; #6/#8 are not sold and #10 is not a pharmacy size (audit).
- how-many-pharmacy-bags-per-case line 24 lists "10x5x15" (no such bag) and other sizes that don't match the catalog.
- custom-bag-lead-times: "stock in roughly 3 to 5 days" conflicts with same-day stock shipping elsewhere; title "What to Expect in 2025" is stale (metadata, unchanged).
- dispensary-exit-bag-requirements: "(2025 Guide)" stale year and "by State" promise with no state data; recommends "mini-case" ordering (no such product).
- buying-direct-vs-distributor argues against distributors while /distributors runs a distributor program.
- The file public/catalog/dispensary/f2ad41db0e_Cardeinal-Bag-...jpg has a Cardinal-like filename; not used by the blog.

## Social proof TODOs
- None added. The blog has no testimonials; nothing invented.

## Guard findings (independent check against 04bcb1f)
Checked: diffs of all 11 group files plus the new components/pages/blog/postMedia.ts and BlogPhoto.tsx, the props of every components/ui part used (PageHero, Section, Heading, Callout, Card, Breadcrumbs, Eyebrow, Button, ArrowLabel/Arrow, CARD_BASE, cx), the siteConfig exports, the token classes in tailwind.config.js, and that all 8 photo files exist in /public. ESLint on the group files passes.
1. Metadata: none of the 8 post pages or app/blog/page.tsx changes metadata, titles, descriptions or canonicals. Each post diff is +2 lines: one import and one `media` prop.
2. JSON-LD: the Article `articleJsonLd` object and its `<StructuredData>` call are identical. There is no generateStaticParams, redirect or notFound logic in this group.
3. Numbers: no line containing a digit was removed from the post copy or data. The only removed lines with digits are classNames (old hex values and spacing). The posts list, dates, excerpts and sections are unchanged.
4. Hrefs: /blog/${slug}, /blog (now the breadcrumb link) and every internalLinks href still render. /makeyourquote renders as the "Get a price" buttons. The new text buttons use sms:+17048629256 from siteConfig. There is no cart or "buy now".
5. H1: one per page. The index keeps "Bag buying guides". Each post renders its `title` through the PageHero H1. Headings go in order: H1, then the section H2s, "Keep reading" H2 and the newsletter H2.
6. Copy: no article sentence was removed. The UI labels that changed ("Back to Blog", the "Bag Supply Co Blog" kicker, which is now the fallback, "Build a Quote", "Helpful Internal Links") are already logged under Trimmed copy, and I accept them. The 3 new sentences repeat existing homepage claims: "Prices online, no sales call needed", "Proof approval before anything prints" (trustFacts) and "Text us and a person on our team will answer".
7. Newsletter: the only change outside classNames and wrappers is the Heading import. State, submit handler, endpoint, `source`, input type, autoComplete, required and messages are unchanged.
8. None of these appear in the group files: Cardinal, the PMB address, invented social proof, hex colours, or the legacy aliases font-serif, kraft, accent, bg-cream and text-muted. `text-muted-text` is the token. `rounded-card` and `shadow-card-hover` are tokens.
9. Imports: every import resolves, and every prop used exists on its component. Card as="li" with href renders li > link.
10. Mobile: grids start at grid-cols-1, columns have min-w-0, long titles use break-words, and the card image box is set from sm up (sm:grid-cols-[minmax(0,10rem)_...]). The group has no tables and no fixed widths over 360px (hero photo is max-w-[260px] on mobile).
Fixes made: none were needed.
Remaining notes, not violations: (a) at 375px the hero photo (260px wide, 3:4) sits under the hero text and pushes the article down about 350px. It is marked `priority` though it is below the fold on mobile. I left it, because it is likely the LCP image on desktop. (b) The rendered pages have not been checked by eye, because no dev server is allowed.
