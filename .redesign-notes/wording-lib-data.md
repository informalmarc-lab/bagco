# Wording pass: lib/ + data/ (lead time, freight, cutoff)

Wording only. No logic, prices, SKUs, IDs, case counts or keys changed.

## Changes
- lib/makeYourQuote/calculate.ts:43 (getLeadTime): "Custom printed paper bags typically ship in 3-4 weeks after artwork approval." → "Custom printed paper bags typically ship 2–3 weeks after proof approval (the holiday season can run longer)."
- lib/catalogProducts.ts:234: "Same day shipping for stock orders placed before 1 PM ET" → "Same day shipping for stock orders placed before 2pm ET"
- lib/catalogProducts.ts:235: "Custom print lead time: 3-4 weeks after proof approval" → "Custom print lead time: 2–3 weeks after proof approval"
- lib/catalogProducts.ts:239: "Same day before 1 PM ET" → "Same day if ordered before 2pm ET"
- lib/catalogProducts.ts:240: "Custom: 3-4 weeks" → "Custom: 2–3 weeks after proof approval"
- lib/customCatalogContent.ts:29: "Standard lead time is about 4 weeks after proof approval" → "Standard lead time is 2–3 weeks after proof approval (the holiday season can run longer)"
- lib/customCatalogContent.ts:32: "Free freight to commercial addresses on orders of 8 cases or more" → "8+ cases: no freight charge, fuel surcharge only"
- lib/customCatalogContent.ts:33: "Orders under 8 total cases ship at standard UPS rates" → "Under 8 cases ships UPS Ground at cost"
- lib/customCatalogContent.ts:77: label "Free freight to commercial addresses" → "No freight charge, fuel surcharge only" (value "8+ cases" kept)
- lib/customCatalogContent.ts:78: value "About 4 weeks" → "2–3 weeks" (label "After you approve the proof" kept)
- lib/retailCatalog.ts:54 (shippingNote): "Order 2+ cases and get free shipping. Single case orders ship at calculated rate." → "8+ cases: no freight charge, fuel surcharge only. Under 8 cases ships UPS Ground at cost."
- components/admin/AdminQuoteBuilder.tsx:66 (default shippingNote): "Stock bags ship same day. Custom printed bags ship in 3-4 weeks." → "Stock bags ship same day. Custom printed bags ship 2–3 weeks after proof approval."
- data/catalogProducts.json:626, 691, 756 (items [22],[23],[24] .description, FC1C/FC2C/FC3C):
  - "4 Week Lead Time" → "2–3 Week Lead Time After Proof Approval"
  - "FREE FREIGHT to Commercial Address for Orders of 8 Cases or More Orders Under 8 Total Cases Billed Standard UPS Shipping Rates" → "8+ cases: no freight charge, fuel surcharge only. Under 8 cases ships UPS Ground at cost."
  - Verified with node: structure, keys, non-string values identical to HEAD; only those 3 strings differ, and only by these phrases.

## Not changed / needs decision
- data/catalogProducts.json item [6] (Classic RX 1000-pack): description "...on sale for $110 with free shipping..." and sizePricing[0].label "... 1000 qty - FREE SHIPPING". This is a product-specific sale offer tied to a price, not the general freight policy. Left as is. Owner needs to say whether this promo still runs.
- lib/retailCatalog.ts:60-82 RETAIL_DISCOUNT_TIERS `freeShipping: true` for 2-4 / 5-9 / 10+ cases. app/catalog/retail-bags/[slug]/page.tsx:181 renders it as "Free shipping". Fixing it means changing booleans or app code (logic/data, and the tiers don't line up with the 8-case cutoff), which is outside this pass.
- lib/seo/delivery.ts and lib/seo/meta.js: only transit times ("1-2 business day freight") and same-day pickup. These are correct, so no change. No meta description contained the outdated wording.
- lib/admin/pdf.ts, lib/admin/*, quoteWebhook.ts: freightCost field names / "Freight Prepaid" labels only. No change.
- "to commercial addresses" was dropped from the freight lines because the approved wording leaves it out.
