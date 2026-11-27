# Sitewide redesign: progress

Branch: `redesign/sitewide-match-home` (off the live branch `site-redesign` @ 2d8c0da)
Worktree: `/root/bagco-redesign`. The live folder `/var/www/bagco` and pm2 `bagco` have not been touched.

## Done
- Step 1 audit: DESIGN_AUDIT.md (project map, 59-route inventory, homepage design system, page audits, hard-rule findings) and DECISIONS.md. Commit 49f5e4e.
- Baseline screenshots: `redesign-screenshots/before/` (live site) and `redesign-screenshots/baseline-local/` (unchanged branch built locally).

- Step 2 shared design system (commit 4c6a0e4): tokens as `--bsc-*` CSS variables in `app/globals.css`, exposed as Tailwind tokens in `tailwind.config.js`; 23 shared components in `components/ui/` (documented in `components/ui/README.md`). Homepage refactored onto them; a build plus screenshot comparison against the baseline showed no visual change. The only differences are screenshot timing (sticky header position, fade-in), the intended 375px fix, and the mobile sticky bar's border going from gold to grey.
- Step 3 homepage reviews (commit 294ca45): `components/home/GoogleReviews.tsx` reads `data/reviews.json` (the two reviews you supplied, word for word), placed before the FAQ. No schema markup. Renders nothing if no 4-5 star reviews with text.
- 375px homepage horizontal-scroll bug fixed (commit 04bcb1f).

- Step 4 page groups, each restyled by its own agent and then checked by a separate guard agent:
  - Catalog and product pages: 47e6a1d, guard fixes 09af0e5
  - Industry pages: bf5df6b, guard fixes c7cf04d
  - SEO hub, city and landing templates: 2458a07
  - Quote tool (styling only; checked mechanically that pricing, fields and submit code are unchanged): 2b33bb7
  - About, contact, how we make bags, shipping, payments, samples, gallery, custom printing: 99300d3
  - Blog index, article template and posts: 56eb63a
  - Terms, privacy, returns and the 404 page: 2d2e530
  - Shared-component additions the page agents asked for: a93aab4
- Owner answers recorded: 023125b

## In progress (started 2026-11-27 ~00:10 UTC)
- Wording pass: lead time "2–3 weeks after proof approval", 8+ case freight rule, 2pm ET cutoff, university photos on pharmacy pages.
- Feed regeneration check: 91 items, same IDs, only the wording should change.
- Final build, the 1,149-URL live-vs-build SEO comparison, and screenshots at 375/768/1280.
- Independent verification, fixes, rebuild and re-check (up to 2 rounds).

## Next
- Final build, screenshots of every route, and an independent verification pass.
