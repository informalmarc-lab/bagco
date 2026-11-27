# Wording updates (catalog scope)

- app/catalog/retail-bags/page.tsx:42 — "Free shipping on 2+ cases" → "No freight charge on 8+ cases"
- app/catalog/custom/page.tsx:15 — "Orders of 8 cases or more ship freight-free to commercial addresses. Smaller orders ship at standard UPS rates." → "8+ cases: no freight charge, fuel surcharge only. Under 8 cases ships UPS Ground at cost."
- app/catalog/custom/page.tsx:16 — "Lead time is about 4 weeks after you approve the proof." → "Lead time is 2–3 weeks after proof approval (the holiday season can run longer)."
- components/CatalogExplorerClient.tsx:521 — "3-4 weeks after proof" → "2–3 weeks after proof approval" (stock "Same day" unchanged)

## Not changed / flagged
- app/catalog/retail-bags/[slug]/page.tsx:181 — tier table shows "Free shipping" driven by `RETAIL_DISCOUNT_TIERS[].freeShipping` in lib/retailCatalog.ts (true for 2-4, 5-9, 10+ cases). Out of scope (lib file + logic); now contradicts the 8+ case policy. Needs owner/main-session decision.
- app/catalog/[folder]/[sku]/page.tsx:245-246 and [size]/page.tsx:249-250 — use TRUST_FACTS.freight from components/ui (out of scope); verify that constant separately.
- app/makeyourquote/page.tsx meta description mentions "freight policy" generically — no outdated wording, unchanged.
- components/MakeYourQuoteConfigurator.tsx — already "No freight charge on 8+ cases"; no changes.
- components/pages/catalog does not exist. No 1pm/cutoff hits in scope.
