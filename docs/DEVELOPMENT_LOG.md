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
