# READY TO DEPLOY

Branch `redesign/sitewide-match-home`. All checks below passed on 2026-11-27. The owner said "ship it" on 2026-11-27.

## Final checks
- `next build`: passed (worktree build, one at a time, memory checked first).
- TypeScript (`tsc --noEmit`): no errors.
- Hard-rule and number check over the whole diff against live (2d8c0da): no "Cardinal", no PMB address, no cart or buy-now wording, no price or number removed. The only hits were the rule text in the docs and one price caption that moved into the shared PriceTable.
- Product data (`data/catalogProducts.json`): structure, keys, IDs, prices and case counts are identical. Only 3 description strings changed (approved lead-time and freight wording).
- Merchant feed (`public/feed.xml`): 91 items, identical IDs. Only `description` changed, on 27 items, and only the approved wording ("2–3 Week Lead Time After Proof Approval", "8+ cases: no freight charge, fuel surcharge only. Under 8 cases ships UPS Ground at cost."). Note: the feed has 91 items, not 205.
- Live-versus-build HTML comparison of all 1,149 sitemap URLs (plus redirects and 404): no changes to status, title, meta description, canonical or robots on any indexable page. 35 differences, all expected:
  - 30 custom product pages (/catalog/custom/fc1c|fc2c|fc3c and their sizes): the Product JSON-LD description has the approved wording (the same text as the feed).
  - /partners/dropship (noindex): gained an H1 it did not have.
  - 404 page: new on-brand H1. Its `<title>` is now the site default instead of Next's built-in 404 title (not indexed).
  - 3 redirect URLs: same redirect status as live (no H1, as expected).
- Final screenshots were skipped at the owner's request. Screenshots from the first final build are in `redesign-screenshots/final1/`.

## Deploy (run in /var/www/bagco)
```
git -C /root/bagco-redesign checkout --detach      # frees the branch from the worktree
cd /var/www/bagco
git status --short                                  # must be clean
git checkout redesign/sitewide-match-home
free -h
rm -rf .next/cache
NODE_OPTIONS=--max-old-space-size=1536 npm run build
pm2 reload bagco                                    # only if the build passed
for p in / /makeyourquote "/?for=pharmacy" /catalog /dispensaries; do curl -s -o /dev/null -w "$p %{http_code}\n" "https://bagsupplyco.com$p"; done
```

## Roll back
```
cd /var/www/bagco
git checkout site-redesign                          # previous live code (2d8c0da)
rm -rf .next/cache
NODE_OPTIONS=--max-old-space-size=1536 npm run build
pm2 reload bagco
```

## Not done (needs the owner)
- Merging into `main` and pushing to GitHub: not done. The repo is public and nobody asked for it.
- Vet catalog clinic logos: keep or replace? Kept for now.
- Other items for the owner are in DECISIONS.md and `.redesign-notes/` (copy conflicts in blog articles and legal pages, new 404 and legal microcopy to approve, the gallery image whose filename contains "Cardeinal").

# Sitewide redesign: history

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

