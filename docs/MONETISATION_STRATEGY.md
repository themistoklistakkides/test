# Monetisation Strategy

All prices below are **hypotheses**; the spec's tiers (Free / €19 / €49 / €99 / €249+) are retained as configurable defaults, not validated.

## Critical view
- Cyprus is a small market; individual investors will pay little and cancel quickly. Agents/agencies, developers and banks have budgets but need accuracy and trust first.
- Free DLS portal already gives GV per parcel; paying customers need **rental data, comps and synthesis** — things not free.
- A subscription needs recurring value → monitoring/alerts and a data series that changes monthly. One-off reports validate demand fastest and need no subscription machinery.

## Sequence (validate before building billing)
1. **Pre-sell test (week 1–2 after first data):** publish sample rental reports for Paphos and Limassol, collect emails, measure reply/interest. Cost ≈ 0.
2. **Manual paid reports** (invoice/bank transfer, no Stripe) at €15–29: target 10 paid reports from agents/landlords. Learn what they ask for.
3. Only then implement Stripe, plans, credits (spec §14.3–14.5). Hard-code plans in a config table editable in admin.
4. API / white-label only after demand from ≥ 3 businesses.

## First three paid products (hypotheses to test)
| Product | Buyer | Price hypothesis | Data needed |
|---|---|---|---|
| Rental yield & rent-comps report | investor, landlord, agent | €15–29 | rental listings + sale asking comps |
| Parcel intelligence report | buyer, architect, lawyer | €5–15 | DLS parcels/planning zone + OSM/GTFS |
| Monthly rental market monitor | agencies, property managers | €49–99/mo | ≥ 3 months of snapshots |

## Credits
Configurable table `credit_costs(report_type, credits)`; transactional: reserve → generate → commit; **refund/rollback on failure** (spec rule).

## Leads
Qualified lead resale only with explicit consent per lead, logged; legal review (GDPR/ePrivacy) first. Treat as late-stage.

## Metrics (admin dashboard, post-validation)
Funnel: visitor → registration → first search → first report → first payment → subscription → renewal. MRR, churn, ARPU, reports sold, credits used, API usage, acquisition source.

## Cost model (needs your approval to incur)
Vercel free; PostGIS dev local; static-IP VPS ≈ €4–6/mo [Guessing]; Apify ≈ $ per 1,000 listings × daily frequency (e.g., 3,000 rental listings daily ≈ 90k results/mo ≈ $175–315/mo at the *listed* $1.95–3.50 per 1,000 [Reported]) — **this is not zero budget**. Mitigations: weekly full crawl + daily "new listings only" runs, self-written polite crawler if ToS allow, Apify free monthly credits (amount unverified).
