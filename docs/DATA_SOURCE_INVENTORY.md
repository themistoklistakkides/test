# Data Source Inventory

Legend — Status: **Confirmed** (seen this session) · **Reported** (search evidence only) · **Unreviewed**. Licence/commercial columns marked "?" must be verified before ingestion.

| # | Source | What | Access | Cost | Licence / commercial reuse | Freshness | Coverage | Storage | Attribution | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | DLS Cadastral API | Parcels, planning zones, buildings, state land, coast zone | ArcGIS REST, authorised IP | Free now | CC BY 4.0 per DLS letter (per dataset) | Unknown (ask) | Government-controlled area | Permitted for stated purposes (per letter) | Mandatory fixed string | Confirmed (metadata) |
| 2 | DLS AdminBoundaries API | Districts, municipalities, quarters, blocks, sheet index | ArcGIS REST | Free | as above | ? | as above | as above | as above | Confirmed |
| 3 | DLS Topography API | Roads, hydrography, Natura 2000, POIs, contours | ArcGIS REST | Free | as above, **confirm for this dataset** | Contours are 1993 | | | | Confirmed |
| 4 | DLS General Valuations 2013/18/21(/26) | Land & property value per parcel | **Web UI only found** | Free to view | **Unclear** — "tax purpose only" statement | Per round | Whole territory | ? | ? | Confirmed existence; access Unverified |
| 5 | DLS Data Files | Shapefiles, Google Earth, code tables, old/new parcel numbers | Download | Free? | ? | ? | ? | ? | ? | Headings seen, contents unread |
| 6 | DLS BASEMAPS | Orthophotos 1963/1993/2014 (10 cm), satellite 2009-13 | ArcGIS REST | ? | ? | Historic | | | | Listed |
| 7 | Google Places API (New) | POIs, details, ratings | REST | Free caps per SKU then paid | EEA Service Specific Terms; limited caching | Live | Global | **place_id only** | Required by policy | Reported |
| 8 | OpenStreetMap | Buildings, roads, amenities | Extract (PBF) → osm2pgsql | Free | ODbL | Daily extracts | Cyprus | Allowed; share-alike on derived DBs | "© OpenStreetMap contributors" | Reported |
| 9 | Public Overpass | Same | HTTP | Free | **Not for commercial production** | Live | | – | | Reported |
| 10 | CYSTAT | Census 2021, population, housing, employment, tourism | Web/PC-Axis/downloads | Free? | ? | Annual/decennial | Municipality/community level likely | ? | ? | Unreviewed (site 302) |
| 11 | traffic4cyprus.org.cy | GTFS static per operator (EMEL, OSYPA, OSEA, NPT, LPT, Intercity, Pame) + GTFS-RT/SIRI | Download | Free | Intercity CC BY 4.0 [Reported]; others per resource | Updated up to quarterly | Island bus network | Allowed if licence OK | Per licence | Reported |
| 12 | Copernicus Data Space / Land Monitoring | Sentinel, CLC, DEM, vegetation | API/download | Free | Free, full and open [Likely] | 5-day (S2) | Global | Allowed | Per product | Unreviewed detail |
| 13 | Cyprus INSPIRE Geoportal | Harmonised themes (protected sites, hydrography…) | WMS/WFS | Free | ? | ? | | | | Unreviewed |
| 14 | Eurostat | HPI, tourism, regional stats | API | Free | CC BY 4.0 (Eurostat reuse policy) [Likely] | Quarterly | NUTS | Allowed | Yes | Unreviewed |
| 15 | Central Bank of Cyprus | Residential price index, sale-contract counts | Web | Free | ? | Quarterly | District | ? | ? | Reported |
| 16 | RICS/KPMG Cyprus index | Valuer-opinion price/rent index | PDF | Free | Copyright | Quarterly | 5 urban areas | Cite only | Yes | Reported |
| 17 | Bazaraki | Sale/rent listings | Apify actors (6 found); plain HTTP → **403** | Actors ~$2-3.5 / 1k results [Reported] | **ToS unreviewed**; EU database right + GDPR | Live | Island-wide | Store derived facts only (proposal) | n/a | Actors exist; legality unresolved |
| 18 | BuySell, INDEX.cy, DOM, Home.cy, Spitogatos CY | Listings | Unreviewed; one Spitogatos CY actor exists | | Unreviewed | | | | | Unreviewed |

## Apify actors found for Bazaraki (not run, not vetted)
`logiover/bazaraki-scraper`, `getascraper/bazaraki-scraper`, `crawlerbros/bazaraki-scraper`, `caring_scenario/bazaraki-scraper`, `sashkavasa/bazaraki-scrapper` (page 1 only), `apifydevops/bazaraki-real-estate-for-sale-scrapper`. All are community-maintained; reliability, output schema, rental-category support and current pricing **not verified**. Test plan: one run, ≤ 100 results, against rental category, after approval.
