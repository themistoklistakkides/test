# Development Log

## 2026-12-12 — Phase 1: audit & research
**Repo audit [Certain]:** 2 commits ("Add files via upload"); contents `streamlit1.py` (yfinance/TA-Lib stock chart demo, unrelated to this product, uses removed `yf.pdr_override`) and `requirements.txt`. No framework, DB, hosting or integrations to reuse. Left untouched; recommend moving to `legacy/` or deleting when scaffolding starts.

**Research performed**
- Read DLS portal: API catalogue, General Valuation general info + FAQ, valuation sub-system page, disclaimer, data-files page headings.
- Read DLS ArcGIS REST metadata (service/layer/field lists only; no feature queries; no authentication used — endpoints answered metadata requests without credentials; listing the `National` folder returned 403).
- Web searches: Google Places billing/EEA terms, Overpass/Geofabrik policy, traffic4cyprus GTFS, Apify Bazaraki actors, Cyprus price indices/transactions.
- Reachability from sandbox: DLS portal 200, Traffic4Cyprus 200, Google docs 200, Copernicus 200, CYSTAT 302, **Bazaraki 403**, public Overpass unreachable.
- Not done: CYSTAT, Copernicus product licences, INSPIRE, Eurostat review; portal ToS; competitor analysis; reading DLS 2018/2021 methodology PDFs.

**Deliverables:** research report + 9 docs under `/docs`.

**Open blockers:** DLS authorisation/IP; GV machine access + wording; portal ToS; budget approval (VPS, Apify).

**Decisions made:** wedge = rental intelligence first; valuation ML deferred; no scraping of DLS web UI; no actors run; no spend.

## 2026-12-12 — Scaffold
- Moved `streamlit1.py` and `requirements.txt` to `legacy/`.
- `web/`: Next.js 16.5 + TS + Tailwind 4 + MapLibre 6.22 + Lucide. Sidebar with the 13 spec sections plus Data Quality; dashboard and data-quality pages show honest "No data" states; module pages show priority, phase and blocker; Explore Map renders Cyprus on a development OSM raster basemap.
  - Verified: `tsc`, `eslint`, `next build` pass; headless Chromium loads `/`, `/rental`, `/map` with no console errors and one map canvas.
  - Fix: MapLibre's module worker failed under Turbopack; it is now served from `public/maplibre/` via `setWorkerUrl`.
- `db/migrations/001_core.sql`: schemas ref/raw/core/listings/ops; provenance tables; parcels, lineage, DLS valuations (with `display_allowed` default false), planning zones, rental listings and snapshots, duplicate clusters; seeded licences and sources.
  - Verified on a throwaway PostgreSQL 16.16 + PostGIS 3 instance: migration applies; UPDATE on snapshots is rejected (append-only trigger); inserting a non-`asking_rent` price kind into snapshots is rejected.
- `docker-compose.yml`: PostGIS bound to 127.0.0.1 only. Not run here (no Docker daemon in this sandbox).
- Known limits: OSM public tiles are dev-only; no tests yet beyond build and smoke checks.
