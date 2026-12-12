# Roadmap (revised)

Status key: ✅ done · 🟡 in progress · ⛔ blocked · ⬜ not started

| Phase | Scope | Status | Blocker / next step |
|---|---|---|---|
| 1 Audit & research | Repo audit, docs, research report, app scaffold, migration 001 | ✅ | Founder review |
| 0 (new) Unblockers | DLS email, static IP, Bazaraki ToS read, Apify test approval | ⛔ founder | See research report "Decisions requested" |
| 2 DLS connectivity | Connector with auth, pagination, rate limit, attribution, logging; Paphos sample | ⛔ | DLS authorisation + registered IP |
| 3 Valuation engine | GV import, lineage matching, change stats | ⛔ | DLS machine access + licence wording |
| 4 Rental engine | Apify/collector, snapshots, dedup, stats | ⬜ (can start after ToS + budget OK) | Highest commercial priority; starts data clock |
| 5 Location intelligence | OSM extract → PostGIS, GTFS, CYSTAT, environment | ⬜ (no blockers except CYSTAT licence check) | Can proceed in parallel now |
| 6 Market intelligence | Sale listings, comps, matching | ⬜ | Needs 2nd portal approval |
| 7 ML | Rent baseline → CatBoost; others per feasibility table | ⬜ | Data volume |
| 8 Commercial | Auth, plans, credits, reports, admin | ⬜ | Validation of demand first |
| 9 Expansion | Country abstraction | ⬜ | – |

## What I can build immediately without any permission or spend
1. Repo scaffold: Next.js + TypeScript + Tailwind + MapLibre shell with honest empty states.
2. DB migrations (schema above) + local PostGIS via Docker Compose.
3. OSM Cyprus extract import + amenity counts (if Geofabrik download reachable from the sandbox — unverified).
4. GTFS importer + stop-density metric (after licence check per operator).
5. Rental ingestion framework (storage, snapshots, dedup, stats) tested on synthetic fixtures clearly labelled as test data, ready to plug a lawful source.
6. Data quality dashboard fed by `ops.quality_metrics`.
7. DLS connector **code** with mocks; real calls only once authorised.

Definition of done per phase: tests pass, validation numbers recorded, docs updated, `DEVELOPMENT_LOG.md` entry, blockers listed.
