# Cyprus Property Intelligence

Independent property and location intelligence for Cyprus. Pre-release: no production data is loaded.

- Research: `CYPRUS_PROPERTY_INTELLIGENCE_RESEARCH.md`, `docs/`
- Web app: `web/` (Next.js 16, TypeScript, Tailwind 4, MapLibre)
- Database: `db/migrations/` (PostgreSQL 16 + PostGIS), `docker-compose.yml`
- Scripts: `scripts/dls_discover.py` (run only from the DLS-authorised IP)
- Old stock-chart demo: `legacy/` (unrelated, kept for reference)

## Run locally
```bash
docker compose up -d          # PostGIS on 127.0.0.1:5432, applies db/migrations on first start
cd web && npm install && npm run dev   # http://localhost:3000
```

## Rules
No fabricated data. Asking price, transaction price, DLS general valuation and model estimates are different things and are stored as different `price_kind` values. Every source keeps its licence and attribution in `ref.data_sources`.
