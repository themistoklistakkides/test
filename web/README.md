# web

Next.js 16 app (App Router, Cache Components). `npm run dev`, `npm run build`, `npm run lint`.
MapLibre's worker is copied to `public/maplibre/` by `scripts/copy-maplibre-worker.mjs` (runs on install, dev and build).
The basemap uses OSM's public tile server for development only; replace it before launch (see `docs/INFRASTRUCTURE.md`).
