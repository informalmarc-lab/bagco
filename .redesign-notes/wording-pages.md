# Wording pass: pages/chrome/blog/legal (owner-approved lead time / freight / cutoff)

## Changes
- app/terms/page.tsx:103 (legal, 4.1 Processing Times)
  old: "Custom-printed orders ship within 3&ndash;4 weeks from artwork approval."
  new: "Custom-printed orders ship within 2&ndash;3 weeks after proof approval (the holiday season can run longer)."
- app/terms/page.tsx:106 (legal, subheading)
  old: "4.2 Free Shipping"
  new: "4.2 Freight Charges"
- app/terms/page.tsx:109-110 (legal, 4.2 body)
  old: "Free standard shipping is available on qualifying orders of 8 or more cases. Orders below this threshold are subject to standard shipping rates, which will be displayed at checkout or included in your quote."
  new: "Orders of 8 or more cases have no freight charge, fuel surcharge only. Orders under 8 cases ship UPS Ground at cost, which will be displayed at checkout or included in your quote."
  (kept the existing "at checkout or included in your quote" clause; existing hard-rule comment above it untouched)
- app/custom-printing/page.tsx:34 removed resolved comment
  old: "// TODO(owner): \"3-4 week\" conflicts with the homepage \"2 to 3 weeks\". Wording kept as-is until the owner decides."
  new: (removed; owner has decided)
- app/custom-printing/page.tsx:35 (was :36)
  old: "Most custom orders move on a 3-4 week production schedule after artwork approval."
  new: "Most custom orders ship 2–3 weeks after proof approval (the holiday season can run longer)."
- app/blog/custom-bag-lead-times/page.tsx:18
  old: "...custom in roughly 3 to 4 weeks after approvals."
  new: "...custom in roughly 2 to 3 weeks after proof approval (the holiday season can run longer)."

## Checked, already correct (no change)
- components/ui/trustFacts.ts:13-14 freight "No freight charge on 8+ cases (fuel surcharge only)", same-day "before 2pm ET".
- components/SiteChrome.tsx:25, components/home/AudienceHome.tsx:74, app/page.tsx:75 and :85 (homepage FAQ already 2 to 3 weeks / no freight charge 8+ / UPS Ground at cost).
- app/shipping/page.tsx rules ("under 8 cases ship UPS Ground and freight is added to invoice"; "8+ cases use FSC only") consistent; left.
- app/payments/page.tsx:80 freight/fuel invoice mention; left.
- No "1 PM"/"1pm"/"p.m." cutoff wording found in any assigned file. No meta description contained outdated wording.

## Uncertain / for owner
- app/terms/page.tsx:102 says in-stock ships same day "before our daily cutoff time" (no time given). Left as-is; could state "before 2pm ET".
- app/blog/custom-bag-lead-times/page.tsx:18 "stock in roughly 3 to 5 days" (stock delivery transit estimate) left untouched; title still says "What to Expect in 2025".
