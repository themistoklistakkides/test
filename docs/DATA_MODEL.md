# Data Model (PostgreSQL + PostGIS)

## Principles
1. **Append-only for time-varying facts.** Prices, valuations, listing state live in snapshot/observation tables; "current" views derive from them.
2. **Provenance on every row:** `source_id`, `source_record_id`, `retrieved_at`, `data_date`, `licence_id`, `quality` (0–3 or enum), `import_id`.
3. **Raw before clean.** `raw.*` schema stores unmodified payloads (JSONB) with hash; `core.*` stores typed, validated records.
4. **Separate typed price kinds:** `price_kind ENUM('asking_sale','asking_rent','dls_general_valuation','transaction','model_estimate')`. A CHECK constraint prevents mixing in analytic views.
5. **Licence separation:** OSM-derived data in schema `osm`; Google only `place_id`; listings contain no PII/photos.
6. **SRID:** store 4326 (WGS84) + keep source SRID/geometry in raw; spatial indexes GiST; Cyprus-local analysis in EPSG:3857 or 32636 (UTM 36N) for distances.
7. Migrations are forward-only SQL files in `/db/migrations`, applied after a `pg_dump` backup step.

## Schemas and tables (spec list → grouping)
- `ref`: `data_sources` (licence, attribution, terms_url, evidence_note), `licences`, `districts`, `municipalities`, `planning_zone_rules` (manual, versioned, with `verified_by`/`source_doc`).
- `raw`: `dls_responses`, `listing_payloads`, `gtfs_feeds`.
- `core`: `parcels` (current geometry), `parcel_history` (lineage edges: `parent_id, child_id, event, effective_date`), `parcel_valuations` (parcel_id, valuation_date, land_value, property_value, source/version), `planning_zones`, `buildings`.
- `listings`: `property_listings`, `rental_listings` (stable listing entity incl. `category ENUM(long_term, short_term, commercial, room)`), `rental_listing_snapshots` (one row per observation: `observed_at, price, status`), `listing_clusters` + `listing_cluster_members` (duplicate relationships with `match_score`, `review_status`), `listing_parcel_matches` (parcel_id, method, confidence).
- `analytics`: `rental_market_statistics` (period, geography, segment, median, mean, p25/p75, n, method_version), `rental_comparables`, `location_scores`, `model_predictions`, `investment_opportunities`, `development_scenarios`.
- `osm`: `amenities`, `roads`, `buildings` (ODbL material).
- `geo`: `transport_network` (stops, routes, stop_times summary), `environmental_features`, `demographic_statistics` (CYSTAT; geography code, year, indicator).
- `ops`: `data_import_logs`, `quality_metrics`, `model_registry`, `model_runs` (metrics, features, data hash, git sha).
- `app`: `users, companies, subscriptions, payments, credits, generated_reports, api_keys, api_usage` (created at Phase 8 only).
- `property_transactions`: created empty; populated only if a lawful source appears.

## Core DDL sketch (Phase 2/4 first migration)
```sql
CREATE TYPE price_kind AS ENUM ('asking_sale','asking_rent','dls_general_valuation','transaction','model_estimate');
CREATE TYPE listing_category AS ENUM ('long_term','short_term','commercial','room','unknown');
CREATE TYPE listing_status AS ENUM ('active','missing','removed_suspected','reappeared');

CREATE TABLE rental_listings (
  id BIGSERIAL PRIMARY KEY,
  source_id INT NOT NULL REFERENCES ref.data_sources(id),
  source_listing_id TEXT NOT NULL,
  source_url TEXT NOT NULL,
  category listing_category NOT NULL DEFAULT 'unknown',
  property_type TEXT, district TEXT, municipality TEXT,
  geom geometry(Point,4326), geom_precision TEXT,   -- 'exact' | 'approx' | 'area'
  bedrooms SMALLINT, bathrooms SMALLINT, covered_area_m2 NUMERIC, plot_area_m2 NUMERIC,
  furnishing TEXT, construction_year SMALLINT, condition TEXT, energy_rating TEXT,
  features JSONB,                                    -- parking, pool, ac, pets...
  first_seen_at TIMESTAMPTZ NOT NULL, last_seen_at TIMESTAMPTZ NOT NULL,
  status listing_status NOT NULL DEFAULT 'active',
  cluster_id BIGINT, quality SMALLINT,
  UNIQUE (source_id, source_listing_id)
);
CREATE TABLE rental_listing_snapshots (
  id BIGSERIAL PRIMARY KEY,
  listing_id BIGINT NOT NULL REFERENCES rental_listings(id),
  observed_at TIMESTAMPTZ NOT NULL, price_eur NUMERIC, price_kind price_kind NOT NULL DEFAULT 'asking_rent',
  status listing_status NOT NULL, content_hash TEXT NOT NULL, import_id BIGINT NOT NULL,
  CHECK (price_kind = 'asking_rent')
);
```
Rule: `rental_listing_snapshots` rows are never updated or deleted; a price change = a new row.

## Duplicate detection (design)
Blocking on (municipality, bedrooms, rounded area, price band) → score with address/geo distance, area/price/rooms similarity, description MinHash, image hash if lawful. Auto-merge ≥ high threshold, queue band between thresholds for review, record `match_score` and `review_status`. Thresholds tuned on a hand-labelled sample (target n≥300 pairs) — not guessed.

## Attribution automation
`ref.data_sources.attribution_text` is the only source for attribution; API/UI/PDF builders fetch it by source id.
