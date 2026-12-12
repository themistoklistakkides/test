-- 001_core.sql: provenance, reference data, DLS parcels/valuations, rental listings.
-- Forward-only. Back up with pg_dump before applying to any non-empty database.
-- Design: docs/DATA_MODEL.md

CREATE EXTENSION IF NOT EXISTS postgis;
CREATE SCHEMA IF NOT EXISTS ref;
CREATE SCHEMA IF NOT EXISTS raw;
CREATE SCHEMA IF NOT EXISTS core;
CREATE SCHEMA IF NOT EXISTS listings;
CREATE SCHEMA IF NOT EXISTS ops;

-- ---------- Reference & provenance ----------
CREATE TABLE ref.licences (
  id            TEXT PRIMARY KEY,                 -- e.g. 'CC-BY-4.0', 'ODbL-1.0'
  name          TEXT NOT NULL,
  url           TEXT,
  share_alike   BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE ref.data_sources (
  id                SERIAL PRIMARY KEY,
  code              TEXT UNIQUE NOT NULL,         -- 'dls_cadastral', 'dls_gv', 'osm', 'gtfs_osypa', ...
  name              TEXT NOT NULL,
  licence_id        TEXT REFERENCES ref.licences(id),
  attribution_text  TEXT,                         -- single source for UI/PDF/API attribution
  terms_url         TEXT,
  licence_evidence  TEXT,                         -- e.g. 'DLS email of YYYY-MM-DD, ref ...' (no secrets)
  commercial_ok     BOOLEAN,                      -- NULL = not yet confirmed
  storage_ok        BOOLEAN,
  notes             TEXT
);

CREATE TABLE ops.data_import_logs (
  id             BIGSERIAL PRIMARY KEY,
  source_id      INT NOT NULL REFERENCES ref.data_sources(id),
  started_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  finished_at    TIMESTAMPTZ,
  status         TEXT NOT NULL DEFAULT 'running' CHECK (status IN ('running','ok','partial','failed')),
  requests_made  INT NOT NULL DEFAULT 0,
  records_in     INT NOT NULL DEFAULT 0,
  records_out    INT NOT NULL DEFAULT 0,
  params         JSONB,
  error          TEXT
);

CREATE TABLE raw.responses (
  id            BIGSERIAL PRIMARY KEY,
  import_id     BIGINT NOT NULL REFERENCES ops.data_import_logs(id),
  request_url   TEXT NOT NULL,
  retrieved_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  payload       JSONB NOT NULL,
  payload_hash  TEXT NOT NULL
);
CREATE INDEX ON raw.responses (import_id);

-- ---------- Price kinds: never mixed ----------
CREATE TYPE price_kind AS ENUM ('asking_sale','asking_rent','dls_general_valuation','transaction','model_estimate');

-- ---------- DLS parcels ----------
CREATE TABLE core.parcels (
  id               BIGSERIAL PRIMARY KEY,
  sbpi_id_no       NUMERIC UNIQUE,                -- DLS SBPI_ID_NO (meaning to be confirmed with DLS)
  dist_code        SMALLINT NOT NULL,
  vil_code         SMALLINT NOT NULL,
  qrtr_code        SMALLINT,
  blck_code        SMALLINT,
  parcel_nbr       INT NOT NULL,
  sheet            TEXT,
  plan_nbr         TEXT,
  area_m2          NUMERIC,
  geom             geometry(MultiPolygon, 4326),
  source_id        INT NOT NULL REFERENCES ref.data_sources(id),
  import_id        BIGINT REFERENCES ops.data_import_logs(id),
  retrieved_at     TIMESTAMPTZ NOT NULL,
  first_seen_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_seen_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  retired_at       TIMESTAMPTZ                    -- set when a parcel disappears (subdivision etc.); row is kept
);
CREATE INDEX ON core.parcels USING GIST (geom);
CREATE INDEX ON core.parcels (dist_code, vil_code, sheet, plan_nbr, parcel_nbr);

CREATE TABLE core.parcel_history (               -- lineage: subdivisions, consolidations, renumbering
  id               BIGSERIAL PRIMARY KEY,
  parent_parcel_id BIGINT NOT NULL REFERENCES core.parcels(id),
  child_parcel_id  BIGINT NOT NULL REFERENCES core.parcels(id),
  event            TEXT NOT NULL CHECK (event IN ('subdivision','consolidation','renumbering','unknown')),
  effective_date   DATE,
  evidence         TEXT,
  source_id        INT REFERENCES ref.data_sources(id)
);

CREATE TABLE core.parcel_valuations (            -- DLS general valuations: tax valuations, NOT market prices
  id               BIGSERIAL PRIMARY KEY,
  parcel_id        BIGINT NOT NULL REFERENCES core.parcels(id),
  valuation_date   DATE NOT NULL,                 -- 2013-01-01, 2018-01-01, 2021-01-01, ...
  land_value_eur   NUMERIC,
  property_value_eur NUMERIC,                     -- land + buildings
  price_kind       price_kind NOT NULL DEFAULT 'dls_general_valuation' CHECK (price_kind = 'dls_general_valuation'),
  display_allowed  BOOLEAN NOT NULL DEFAULT FALSE, -- training/feature use only until DLS confirms display rights
  source_id        INT NOT NULL REFERENCES ref.data_sources(id),
  import_id        BIGINT REFERENCES ops.data_import_logs(id),
  retrieved_at     TIMESTAMPTZ NOT NULL,
  UNIQUE (parcel_id, valuation_date, source_id)
);

CREATE TABLE core.planning_zones (
  id               BIGSERIAL PRIMARY KEY,
  zone_code        TEXT,
  zone_name        TEXT,
  zone_desc        TEXT,
  geom             geometry(MultiPolygon, 4326),
  source_id        INT NOT NULL REFERENCES ref.data_sources(id),
  retrieved_at     TIMESTAMPTZ NOT NULL
);
CREATE INDEX ON core.planning_zones USING GIST (geom);

-- ---------- Rental listings (append-only snapshots) ----------
CREATE TYPE listing_category AS ENUM ('long_term','short_term','commercial','room','unknown');
CREATE TYPE listing_status   AS ENUM ('active','missing','removed_suspected','reappeared');

CREATE TABLE listings.rental_listings (
  id                 BIGSERIAL PRIMARY KEY,
  source_id          INT NOT NULL REFERENCES ref.data_sources(id),
  source_listing_id  TEXT NOT NULL,
  source_url         TEXT NOT NULL,
  category           listing_category NOT NULL DEFAULT 'unknown',
  property_type      TEXT,
  district           TEXT,
  municipality       TEXT,
  geom               geometry(Point, 4326),
  geom_precision     TEXT CHECK (geom_precision IN ('exact','approx','area')),
  bedrooms           SMALLINT,
  bathrooms          SMALLINT,
  covered_area_m2    NUMERIC,
  plot_area_m2       NUMERIC,
  furnishing         TEXT,
  construction_year  SMALLINT,
  condition          TEXT,
  energy_rating      TEXT,
  features           JSONB,                        -- parking, pool, garden, ac, pets ...
  first_seen_at      TIMESTAMPTZ NOT NULL,
  last_seen_at       TIMESTAMPTZ NOT NULL,
  status             listing_status NOT NULL DEFAULT 'active',
  cluster_id         BIGINT,                       -- duplicate group across portals
  quality            SMALLINT,
  UNIQUE (source_id, source_listing_id)
);
CREATE INDEX ON listings.rental_listings USING GIST (geom);
CREATE INDEX ON listings.rental_listings (category, municipality, bedrooms);

CREATE TABLE listings.rental_listing_snapshots (
  id            BIGSERIAL PRIMARY KEY,
  listing_id    BIGINT NOT NULL REFERENCES listings.rental_listings(id),
  observed_at   TIMESTAMPTZ NOT NULL,
  price_eur     NUMERIC,
  price_kind    price_kind NOT NULL DEFAULT 'asking_rent' CHECK (price_kind = 'asking_rent'),
  status        listing_status NOT NULL,
  content_hash  TEXT NOT NULL,
  import_id     BIGINT NOT NULL REFERENCES ops.data_import_logs(id)
);
CREATE INDEX ON listings.rental_listing_snapshots (listing_id, observed_at);

-- Snapshots are history: forbid UPDATE and DELETE.
CREATE FUNCTION listings.forbid_change() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'rental_listing_snapshots is append-only';
END $$;
CREATE TRIGGER snapshots_append_only
  BEFORE UPDATE OR DELETE ON listings.rental_listing_snapshots
  FOR EACH ROW EXECUTE FUNCTION listings.forbid_change();

CREATE TABLE listings.listing_cluster_members (
  cluster_id     BIGINT NOT NULL,
  listing_id     BIGINT NOT NULL REFERENCES listings.rental_listings(id),
  match_score    NUMERIC NOT NULL,
  review_status  TEXT NOT NULL DEFAULT 'auto' CHECK (review_status IN ('auto','needs_review','confirmed','rejected')),
  PRIMARY KEY (cluster_id, listing_id)
);

-- ---------- Seed: licences and known sources ----------
INSERT INTO ref.licences (id, name, url, share_alike) VALUES
  ('CC-BY-4.0', 'Creative Commons Attribution 4.0 International', 'https://creativecommons.org/licenses/by/4.0/', FALSE),
  ('ODbL-1.0',  'Open Database License 1.0', 'https://opendatacommons.org/licenses/odbl/1-0/', TRUE);

INSERT INTO ref.data_sources (code, name, licence_id, attribution_text, commercial_ok, storage_ok, notes) VALUES
  ('dls_cadastral', 'DLS Cadastral Map API', 'CC-BY-4.0',
   'Source: Department of Lands and Surveys, Republic of Cyprus. Licensed under CC BY 4.0.', TRUE, TRUE,
   'Per DLS written reply; prior authorisation and registered IP required.'),
  ('dls_gv', 'DLS General Valuation', NULL,
   'Source: Department of Lands and Surveys, Republic of Cyprus. Licensed under CC BY 4.0.', NULL, NULL,
   'Service not yet identified; use and display terms to confirm in writing. Tax valuation, not market value.'),
  ('osm', 'OpenStreetMap', 'ODbL-1.0', '© OpenStreetMap contributors', TRUE, TRUE, 'Import from extract; no public Overpass in production.');
