# Wording updates (industry / seo-landing scope)

Line numbers are post-edit.

## Lead time (custom): "2–3 weeks after proof approval"
- components/IndustrySolutionsSection.tsx:32, :50, :68 — "Custom print: 3–4 weeks after proof" → "Custom print: 2–3 weeks after proof approval"
- components/IndustrySolutionsSection.tsx:78 — "Lead time is 3–4 weeks after proof approval." → "Lead time is 2–3 weeks after proof approval (the holiday season can run longer)."
- components/IndustrySolutionsSection.tsx:86 — "Custom print: 3–4 weeks after proof approval" → "Custom print: 2–3 weeks after proof approval"
- components/DropShipPartnerLanding.tsx:149 — "production-ready in 3–4 weeks from artwork approval" → "production-ready in 2–3 weeks after proof approval"
- components/DropShipPartnerLanding.tsx:176 — stat "3–4 Weeks" → "2–3 Weeks"
- components/DropShipPartnerLanding.tsx:177 — stat label "Custom printed orders, from artwork approval to your customer's door" → "Custom printed orders, after proof approval" (old label implied delivery inside the window)
- components/DropShipPartnerLanding.tsx:199 — "same day for stock items, 3–4 weeks for custom" → "same day for stock items, 2–3 weeks after proof approval for custom"
- components/DropShipPartnerLanding.tsx:241 (FAQ answer) — "Custom printed orders are ready in 3–4 weeks from artwork approval." → "Custom printed orders are ready in 2–3 weeks after proof approval (the holiday season can run longer)." (faqs array is visible FAQ only; no FAQ JSON-LD in this component)
- components/seo/IndustryHubPage.tsx:76 — StatCard "Same-day or 3-4 weeks" → "Same-day or 2–3 weeks"; removed the "lead-time wording kept as is" comment
- components/IndustryLandingPage.tsx:51 — badge "Custom 3-4 Weeks" → "Custom 2–3 Weeks"
- app/custom-pharmacy-paper-bags/page.tsx:21 — "3 to 4 week lead times for most custom runs" → "2–3 weeks after proof approval for most custom runs"

## Freight
- app/industries/retail/page.tsx:70 — hero note "Free shipping on 2+ cases" → "No freight charge on 8+ cases"; removed the comment that flagged it
- app/distributors/page.tsx:153 — "Free shipping on 8+ cases" → "8+ cases: no freight charge, fuel surcharge only. Under 8 cases ships UPS Ground at cost."

## Same-day cutoff: 2pm ET
- app/distributors/page.tsx:154 — "...placed before 1PM ET" → "...placed before 2pm ET"
- app/distributors/page.tsx:264 — "...in-stock orders before 1PM ET" → "...before 2pm ET"
- components/IndustrySolutionsSection.tsx:24, :32, :50, :68 — "same day before 1 PM ET" → "same day if ordered before 2pm ET"
- components/IndustrySolutionsSection.tsx:59 — "Same-day stock shipping before 1 PM ET" → "Same-day stock shipping before 2pm ET"
- components/seo/IndustryHubPage.tsx:77 — "Stock before 1 PM ET, custom after proof." → "Stock if ordered before 2pm ET, custom after proof approval."
- components/IndustryLandingPage.tsx:50 — badge "Generic Same Day (Before 1 PM ET)" → "Generic Same Day (Before 2pm ET)"
- components/DropShipPartnerLanding.tsx:124 — "placed before cutoff" → "placed before the 2pm ET cutoff"

## Reviewed, unchanged
- No meta descriptions in scope contained outdated wording (none changed).
- DropShipPartnerLanding.tsx:207/217 freight cards already match policy (8+ fuel surcharge only; under 8 UPS Ground at actual cost).
- app/distributors/page.tsx:183 "No 6-8 week lead times" — about import container lead times, not our custom lead time.
- components/seo/IndustryCityPage.tsx:95 "daily cutoff" for same-day local pickup (no time stated) — pickup, not stock-ship cutoff.
- 'freight' TrustFactKey usages (components/ui/trustFacts.ts, out of scope) — grep of lib/ and trustFacts.ts found no outdated wording.

## Photos
- New components/pages/industry/PharmacyPhotoGrid.tsx — static dark band, "Printed for pharmacies", 10 GalleryPhotos (2 cols / 5 cols lg, lazy, sizes "(min-width: 1024px) 20vw, 45vw"); paths + alts copied from components/home/PhotoStrip.tsx (list not exported).
- app/industries/pharmacies/page.tsx — inserted between stocked-families and custom-print sections.
- components/seo/IndustryHubPage.tsx — rendered only when industry.key === 'pharmacy' (/pharmacy-bags), between SKU highlights and top markets. City pages untouched.
