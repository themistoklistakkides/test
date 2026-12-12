# DLS API Research

Researched 2026-12-12. Tags: [Certain] observed, [Likely] inferred, [Guessing] unverified.

## 1. Catalogue (portal.dls.moi.gov.cy/en/alles-ypiresies/katalogos-apis/)
[Certain] Four services, each "contact dls_portal_badmin@dls.moi.gov.cy for access":

| Service | URL (ArcGIS REST MapServer) | Notes |
|---|---|---|
| Administrative Map | `.../National/AdminBoundaries_Indexes_EN/MapServer` | districts, municipalities/communities, parishes, sections, sheet/plan index |
| Cadastral/Survey Map | `.../National/CadastralMap_EN/MapServer` | plots, sheets, urban zones, postal codes, admin units, topographic data, buildings, contours 1993, beach protection zone, state land, "Building Factor Values / S.M." |
| Topographical Map | `.../National/Topography_EN/MapServer` | contours, rivers, roads, POIs, Natura 2000 |
| Hydrographic | catalogue link is the *same URL as Administrative Map* (likely catalogue typo) | marine data; irrelevant to MVP |

Base: `https://eservices.dls.moi.gov.cy/arcgis/rest/services/`.

## 2. Observed service behaviour
- ArcGIS Server **10.91**; capabilities `Data,Map,Query`; query formats `JSON, geoJSON`; **maxRecordCount 1000**; native SR 3857 with CGRS93→WGS84 transform supported. [Certain]
- Root `services?f=json` lists folders BASEMAPS, DTPH, GP, National, Utilities. Listing `National` folder returned **403**; individual service metadata is readable. [Certain]
- Only metadata (layers/fields) was read in this research. **No feature queries were run**; DLS requires prior authorisation and a registered IP. Don't query features until authorised.
- Parcels layer is scale-dependent (minScale 1:10,000) — bulk harvest must query by envelope/attribute rather than rely on map rendering.

## 3. Layer inventory — CadastralMap_EN
Parcels(0) · Sheet_Plans(1: Cassini 1:5000/2500/1000/1250/500, LTM 1:5000/2000/1000) · Planning Zones(10: Development Plans(11), Planning Zones(12)) · Postal Code Areas(13) · Administrative Boundaries(14: Districts 15, Municipalities_Clusters 50, Municipalities_Communities 16, Quarters 17, Blocks 18) · Localities(19) · Topographic Features(20: points 21, lines 22, areas 23) · Buildings(28) · Contour Lines 1993(30) · Coast Protection Zone(31) · State Land(32) · Sporadic parcels(34-36) · White Zones(37).

## 4. Fields (the whole truth about what's attached to parcels)
- **Parcels (0):** `SBPI_ID_NO, DIST_CODE, VIL_CODE, QRTR_CODE, BLCK_CODE, PARCEL_NBR (smallint!), SHEET, PLAN_NBR, SRC_SL_CODE, SHAPE.STArea()`. **No valuation, owner, use, or zone field.**
- **Planning Zones (12):** `PLNZNT_NAME, PLNZNT_CODE, PLNZNT_DESC, area, length`. **No density/coverage/floors/height.**
- Development Plans (11): `DEVP_NM_G`. White Zones (37): `REGULATION, DP_STATUS, NOTES, STUDY_STATUS_ID`.
- Buildings (28): geometry + `BLDG_CODE, BLDG_DESC` (category).
- State Land (32): area + `SubPropertyTypeEn`. Coast Protection Zone (31): line, audit fields only.
- Catalogue mentions "Building Factor Values / S.M." under Cadastral map but **no matching layer was found** in the service layer list → unresolved; ask DLS.

Implications: `PARCEL_NBR` as smallint implies fractional/old-new parcel numbers are carried elsewhere (DLS Data Files lists "fractional & whole parcel numbers" and "old & new parcel numbers" tables — [Certain] headings exist, contents unread).

## 5. General valuation facts (from DLS pages)
- Rounds ordered: **01.01.2013, 01.01.2018, 01.01.2021**. A "Γενική Εκτίμηση 2026" section appears in the menu — status unread. [Certain]
- Cycle every 3 years under s.69 Cap.224 (FAQ) [Certain].
- Two parameters: value of **land** and value of **property (land+buildings)** [Certain] (Valuation Sub-system page).
- Value is for the **whole property, not a share**; ignores leases/encumbrances [Certain] (FAQ Q8, Q15).
- Citizens see values via "Interactive Maps → Search → i-recognition" [Certain] (FAQ Q16).
- DLS: GV "forms the basis for tax purposes and cannot be used for … purchase/sale, investment, borrowing" [Certain].
- Parcel Characteristics = *current* situation; owner responsible for updating [Certain] (Disclaimer).
- Methodology PDFs for 2018 and 2021 exist on the portal [Certain from search results]; unread. Read them before designing comparability.
- 2021 round covered ~1,660,048 properties [Likely, Cyprus Mail].

## 5b. Update 2026-12-12 (later)
- The founder says they have previously retrieved General Valuation values through a DLS API. That is not reflected in the public catalogue services checked above, so the values likely live in a service outside the public catalogue (the `National` folder listing is 403). **Action:** record the exact service/layer/field names the founder used, and make sure the DLS authorisation names that service explicitly.
- The DLS e-services app contains a **"Comparative Sales" application** (`ComparativeSalesCtrl`, with fields for sales year/month range and data-export dates) [Certain that the code exists; terms, eligibility and fees unread]. This may be a formal, legitimate channel to **transaction comparables**, which is the biggest data gap. Ask DLS about eligibility, cost and reuse terms (add as Q9).

## 6. Questions to send DLS (draft email, send under your name)
1. Is the General Valuation (land value, property value, valuation characteristics) for 2013/2018/2021 (and 2026 when available) accessible programmatically? Via which service/layer? Is a bulk download available?
2. Are valuation datasets covered by the same CC BY 4.0 reuse permission you confirmed? May we display GV values inside a commercial investment-analysis product, given the statement that GV cannot be used for investment purposes? Please state any required wording/disclaimer.
3. What is the identifier that links a parcel across valuation years and across subdivisions/consolidations (SBPI_ID_NO?). Is there a lineage/"old-new parcel" table in machine-readable form?
4. Can planning zone parameters (density, coverage, floors, height) be provided as a table keyed by `PLNZNT_CODE`?
5. What does "Building Factor Values / S.M." correspond to in the services?
6. Can anonymised sales data (price, date, parcel/unit type, no personal data) be licensed? Under what conditions?
7. Rate limits (requests/min, per-IP), preferred harvesting window, and caching/storage conditions. We'll supply the static IP.
8. Is unit-level (apartment/horizontal property) data available, or only parcel-level?
9. The e-services "Comparative Sales" application: who may apply, what does it return (price, date, parcel, property type?), what does it cost, and may the results be stored and used to train statistical models for a commercial product?
10. May GV values be used solely as internal training data/features for statistical models, without being displayed?

## 7. Engineering rules for the connector (Phase 2)
Authenticate per DLS instructions; env-var credentials; token bucket rate limiter with adaptive back-off on 429/5xx; resumable pagination by `OBJECTID`/envelope tiles (≤1000/page); store `retrieved_at`, `source`, `licence_id`, request hash in `data_import_logs`; store raw JSON before transforming; attribution string attached to every derived UI/API/PDF output; run only from the registered IP.
