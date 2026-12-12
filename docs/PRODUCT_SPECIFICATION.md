# Product Specification (v0.1 — founder-critical edition)

## Positioning
Independent property & location intelligence for Cyprus. Not a listing portal. Moat = connected data + time-series we accumulate + explainable analytics.

## Recommended wedge (changes the master spec's order)
1. **Rental Intelligence (Paphos + Limassol first):** asking-rent statistics with sample sizes, rent-per-m², yield calculator, comparables. Depends only on data we collect ourselves.
2. **Parcel Report:** parcel facts + planning zone + location profile (+ DLS GV only if cleared).
3. Everything else waits for evidence of payment.

## Module triage
| Module (master spec) | Verdict | Reason |
|---|---|---|
| Rental intelligence | **Build first (P0)** | Unique time-series; no dependency on DLS permission |
| Explore map + parcel panel | P0 | Needs DLS parcels; use OSM base until authorised |
| Data quality dashboard | P0 | Cheap, builds trust, internal first |
| Location intelligence (OSM+GTFS) | P1 | Free data, differentiating, no legal blockers |
| Historical valuations | **Blocked/uncertain** | Machine access + licence wording unknown; weak signal |
| Rental yield calculator | P1 | Needs sale asking prices (second portal) |
| Opportunity scanner | P2 | Needs reliable comps; risk of false "undervalued" claims |
| ML valuation (Model A) | **Cut for now** | No transaction target; only DLS-equivalent or asking-price models |
| ML rent (Model B) | P2 after data | Needs thousands of clean listings |
| Location growth (Model C) | P3 | Too few time points (3 GV rounds, administrative) |
| Commercial site selection | P2 | Can pivot into B2B product; OSM/Google gaps ≠ absence |
| Development feasibility | P2 | Planning parameters not in API; manual table; legal exposure |
| API / white-label / enterprise | P3 | After 3 paying customers |

## Hard product rules (from master spec, enforced in code)
- Every figure carries: source, data date, n (sample size) where statistical.
- Asking ≠ transaction ≠ DLS GV ≠ model estimate — four distinct typed fields, different UI chips, never summed/averaged together.
- Predictions need `model_version`, validation metrics reference, and a label ("Estimated asking rent").
- Empty states instead of placeholders. No fabricated dashboard numbers.
- Attribution strings injected by a single utility so they cannot be forgotten.

## Non-goals (MVP)
Payments, multi-user companies, white-label, mobile app, alerts, ML valuations, international expansion.
