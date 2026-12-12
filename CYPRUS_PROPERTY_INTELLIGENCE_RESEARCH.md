# Cyprus Property Intelligence — Research Report (v0.1, 2026-12-12)

Confidence tags: **[Certain]** observed first-hand in this research session · **[Likely]** strong inference or search-snippet evidence not independently confirmed · **[Guessing]** gap-filling, must be validated.

## 0. Read this first (uncomfortable findings)

1. **The headline asset — parcel-level historical DLS valuations via API — is NOT confirmed to exist.** [Certain] The DLS API catalogue lists four services (Administrative, Cadastral/Survey, Topographical, Hydrographic). The live Cadastral service (ArcGIS 10.91) exposes 38 layers; **none is a valuation layer**, and the `Parcels` layer has only ID/sheet/plan/parcel-number/area fields. General Valuation values are shown to humans in the DLS "Interactive Maps" identify tool. Whether a programmatic route exists is a question for DLS, in writing.
2. **DLS says the General Valuation "cannot be used for … purchase/sale, investment, borrowing…" and is "carried out only for the purpose of levying taxes".** [Certain] (DLS General Information + FAQ Q12). That is a statement about the legal purpose of the valuation, not about copyright, so it does not necessarily contradict the CC BY 4.0 reply you hold — but it is exactly the kind of sentence that gets a commercial investment product challenged. Get DLS to confirm in writing that republishing GV values inside an investment-analysis product is acceptable.
3. **Planning density, coverage, floors and height are not in the DLS API.** [Certain] The `Planning Zones` layer returns only zone name/code/description. The numeric rules (density %, coverage %, floors, height) live in the planning regulations per zone code and must be transcribed into our own reference table (manual work, legal-review needed). Section 13 (development feasibility) is therefore a **P2 manual-data project**, not an API feature.
4. **Historical comparability is weak by DLS's own statement.** [Certain] DLS says the "Parcel Characteristics" shown are the *current situation* of the parcel data used to derive the valuation. 2013/2018/2021 values cannot be assumed to be computed on the characteristics visible today. Also, a Cyprus Mail report (secondary) said 2021 land values were "largely unchanged from 2018" [Likely] — the signal in GV deltas may be small and administrative, not market-driven.
5. **There is no public parcel-level transaction price dataset that I could find.** [Likely] Only aggregates exist: CBC house price index, sales-contract counts, RICS/KPMG quarterly index (valuer-opinion based). DLS holds sales data internally (it values every sale), but that is not in the public API catalogue. **Model A cannot honestly be sold as a "market valuation".**
6. **Your rental history moat starts at zero and cannot be back-filled.** [Certain by construction] Listing portals show only current ads. The first meaningful annual change statistic exists ~12 months after collection starts. Start collecting before building anything else commercial.
7. **A DLS-whitelisted static IP and Vercel don't mix.** [Likely] Vercel serverless egress IPs are not static on free plans. DLS ingestion must run from a fixed-IP machine (cheap VPS or home/office connection). That is a (small) spend needing your approval.
8. **Supabase/Neon free tiers will not hold all of Cyprus's parcel geometry.** [Likely] (free tiers are ~0.5 GB; the DLS says it valued ~1.66 M properties). Plan for a small self-managed PostGIS or store only the parcels we need + serve geometry via vector tiles generated offline.
9. **Fourteen modules is a plan for a team of ten.** Recommended wedge is in §N.

## A. What information can we actually obtain?

| Area | Obtainable | Status |
|---|---|---|
| Parcel geometry + sheet/plan/parcel no. + district/village/quarter/block codes | DLS Cadastral API, layer 0 | **[Certain]** schema seen; **data access needs DLS authorisation + IP** |
| Admin boundaries (district, municipality/community, quarter, block), sheets/plans | DLS Cadastral + AdminBoundaries APIs | [Certain] layers exist |
| Planning zone polygons (name/code/description), Development Plans (name), White Zones (regulation, DP status) | DLS Cadastral layers 11, 12, 37 | [Certain] fields seen |
| Building footprints + category code | DLS layer 28 | [Certain] |
| State land, Coast Protection Zone (line), contours 1993 | DLS layers 32, 31, 30 | [Certain] |
| Hospitals/schools, roads, Natura 2000, spot heights, built-up areas | DLS Topography_EN service | [Certain] layers exist |
| General valuations 2013 / 2018 / 2021 (and a "2026" menu item) per parcel | DLS web UI only (identify tool) | **[Certain] exist; [Unverified] any API/bulk** |
| Aerial/satellite basemaps (1963, 1993, 2009-13, 2014 10 cm orthophoto…) | DLS BASEMAPS services (listed) | [Certain] listed; licence for derived use unknown |
| Bus stops/routes/timetables (GTFS) | traffic4cyprus.org.cy, per operator | [Certain] exist; licence per resource |
| OSM amenities/buildings/roads | OSM extract | [Likely] |
| Demographics | CYSTAT (Census 2021 etc.) | [Guessing] — site returned redirect; not yet reviewed |
| Elevation/land cover/Sentinel | Copernicus | [Likely] free & open; not reviewed in detail |
| Sale/rent listings | Bazaraki etc. via Apify actors | Actors exist [Certain]; legality **unreviewed** |
| Actual transaction prices | Aggregates only (CBC, RICS) | See I |

## B. What can we legally store and commercially use?
- **DLS:** per your written confirmation, CC BY 4.0 + attribution + storage for stated purposes, **per dataset** (do not extend to valuations without asking). Attribution string is fixed (see `docs/DATA_LICENSING.md`).
- **OSM:** ODbL — may store/use commercially; attribution; share-alike obligations on *derived databases* need a legal read before we publish derived POI tables. [Likely]
- **Google Places:** persistent copying is restricted. Place IDs can be stored indefinitely; other content has caching limits (30-day lat/lng limit appears in related Maps terms; Places-specific EEA clause not confirmed). **Design rule: never persist Google content except `place_id`.** [Likely]
- **Portal listings:** unresolved. Scraping terms, EU database rights and GDPR (phone numbers, names) apply. Store facts we derive (price, area, rooms, location bucket, timestamps), never photos/descriptions for republication, never contact details. **Read each portal's ToS before running any actor.** [Guessing → must verify]
- **GTFS:** Intercity resource is CC BY 4.0 [Likely, snippet]; other operators' resources show other access conditions [Likely]. Check each resource page.

## C. Free datasets
DLS APIs (currently free, rate-limited), OSM (Geofabrik extracts free [Likely]), GTFS (free), Copernicus (free [Likely]), CYSTAT (free to view; reuse licence unverified), CBC/Eurostat aggregates.

## D. Paid access
- Google Places: per-SKU free caps (Essentials 10 k, Pro 5 k, Enterprise 1 k calls/month [Likely, Google billing FAQ snippet]); above that, billed. Exact per-1,000 rates not confirmed.
- Apify actors: roughly $1.95–$3.50 per 1,000 results listed on actor pages [Likely, unconfirmed current]; plus platform compute. **No actor will be run without your approval.**
- Static-IP host (VPS ~€4-6/mo) [Guessing on price].
- Geofabrik's hosted Overpass is paid; we avoid it by importing an extract. [Likely]

## E. Can we obtain historical parcel valuations?
**Unknown. Probably "per-year, per-parcel, via web UI", not via API.** [Certain on existence of 2013/2018/2021 rounds; Unverified on any machine access]. Questions for DLS are in `docs/DLS_API_RESEARCH.md` §6. Scraping the web identify tool would be bypassing the API process you were told to follow — **do not do it.**

## F. Can we match parcels across years?
Mechanism exists: `SBPI_ID_NO` (unique property id?) plus district/village/quarter/block/sheet/plan/parcel number. [Likely] but unproven; DLS publishes "old & new parcel number" and "fractional/whole parcel number" tables in its Data Files section (shapefiles, Google Earth, misc.) [Certain that the headings exist; contents unread]. Subdivisions mean parcel→parcel is 1:N or N:1; we need a lineage table (`parcel_history`).

## G. Can we collect historical rental asking prices?
Only **going forward**. No back-history from portals (Wayback Machine snapshots of portal search pages might yield sparse history; [Guessing], low value, legal question too).

## H. Can we match rental listings to cadastral parcels?
- Houses/plots with accurate pins: **sometimes**.
- Apartments: a pin resolves to the building parcel, not the unit. Parcel match ≠ property match. [Likely]
- Many portals show intentionally approximated locations. [Likely]
So we match to **parcel with confidence score**, and treat apartment listings at **building/neighbourhood level**.

## I. Can we obtain actual transaction prices?
Not at parcel level from public sources found. Aggregate series: CBC index (sources disagree on transaction-vs-valuation basis — unresolved), sale-contract counts, RICS/KPMG (valuer opinion). A path: ask DLS whether anonymised sales (price, date, parcel) can be licensed — they're the single most valuable dataset for you. **Ask.**

## J. What is missing?
Transaction prices; numeric planning parameters; unit-level (apartment) records; DLS valuation machine access; confirmed listing-scraping rights; CYSTAT sub-municipal data (unreviewed); flood/wildfire layers (not located yet); competitor landscape (not researched).

## K. Minimum viable dataset
1. DLS parcels + admin boundaries + planning zones for Paphos district (needs approval).
2. One portal's long-term rental listings, daily snapshots, Paphos+Limassol (needs ToS clearance).
3. OSM extract (Cyprus) in PostGIS.
4. GTFS (all operators).
5. DLS GV for ≥1 year **if** DLS permits machine access; otherwise omitted from MVP.

## L. First ML experiment
**Rental asking-price baseline** (median by municipality × type × bedrooms → hierarchical shrinkage → CatBoost) with time-based validation, **once ≥ ~2,000–3,000 deduplicated long-term listings exist** [Guessing on threshold]. Nothing else is trainable honestly today. Parallel zero-model product: rental statistics with sample sizes.

## M. Cheapest architecture
- Frontend: Next.js + Tailwind + MapLibre on Vercel free tier.
- DB: PostGIS. Dev on local/containers; prod on a small static-IP VPS (needs approval) or Supabase free + offline-generated vector tiles (PMTiles) for parcels.
- Ingestion/ML: Python on the same VPS via cron (never in Vercel functions).
- LLM: OpenRouter only for text summaries of already-computed facts.
- Payments: deferred (your rule).

## N. First three products customers could pay for (hypotheses)
1. **Rental yield & rent-comps report** for a given address/area (investors, landlords) — depends only on rental data we control.
2. **Parcel/property intelligence report** (parcel facts + planning zone + location profile + DLS GV *if cleared*), €5–15.
3. **Rental market monitor** for agents/property managers (monthly stats by municipality, sample sizes, alerts).
Development feasibility and ML valuation are later.

## O. Biggest commercial risks (ranked)
1. Listing-scraping legality/ToS and blocking (Bazaraki already returns 403 to plain HTTP clients [Certain]).
2. DLS valuation use restriction + no machine access.
3. No transaction data → no "valuation" product.
4. Small market (Cyprus population ~0.9-1.0 M in the government-controlled area [Likely]) and low willingness to pay; the DLS portal already gives GV per parcel for free [Certain].
5. Scope: 14 modules, one founder.
6. Data moat is time-based; competitors can start collecting tomorrow.
7. Licence stacking (ODbL share-alike, CC BY attribution, Google caching).

## Decisions requested from you
1. Send DLS the questions in `docs/DLS_API_RESEARCH.md` §6 (draft email included) and give me the static IP once provisioned.
2. Approve a ~€5/mo static-IP VPS (or tell me you'll use an existing static IP).
3. Approve reading Bazaraki's ToS and a **small** (< $1) Apify test run on one actor — or tell me to skip scraping portals.
4. Confirm the wedge: **Rental Intelligence first**, parcel reports second.
