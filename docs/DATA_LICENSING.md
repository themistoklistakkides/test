# Data Licensing Register

Not legal advice. Items marked ⚠ need a lawyer or written confirmation before commercial release.

## DLS (CC BY 4.0 per written reply)
- Mandatory attribution (exact string):
  **"Source: Department of Lands and Surveys, Republic of Cyprus. Licensed under CC BY 4.0."**
  Must appear on map UI, PDF reports, and API responses that contain DLS-derived data.
- Reuse permission is **per dataset**. Parcels/admin/topography: covered by your letter as described. ⚠ **Valuations: confirm in writing** (see DLS_API_RESEARCH §6, Q2).
- ⚠ DLS website statement: GV "cannot be used for … purchase/sale, investment…" — never label GV as market value; always show: *"DLS general valuation (tax valuation at 1 Jan YYYY). Not a market price."*
- Keep a copy of the DLS email/letter in the private repo/drive (not public). Record date and sender in `data_sources.licence_evidence`.
- Honour dynamic rate limits; only call from the registered IP.

## OpenStreetMap (ODbL 1.0)
- Attribution "© OpenStreetMap contributors" on maps and outputs.
- ⚠ Share-alike: a *Derivative Database* made by extending OSM data must be offered under ODbL; *Produced Works* (maps, scores, reports) generally need only attribution. Keep OSM-derived POI tables in a separate schema (`osm_*`) and expose only produced works (scores, counts) via API/UI; do not merge OSM and proprietary rows in one table.
- Don't use public Overpass for production; import a Cyprus extract.

## Google Places (EEA terms)
- Persist **only `place_id`** (cacheable indefinitely per Google policy). Fetch name/rating/hours on demand, display with required attribution, do not build a mirror.
- Don't use Google data as ML training features stored long-term. ⚠ Confirm current EEA Service Specific Terms before first use; billing address country affects which terms apply.
- Spend control: set a hard daily quota and billing alert in Cloud Console before enabling the key.

## Listings (Bazaraki, others)
- ⚠ Review ToS/robots for each portal before any collection. Factors: contractual prohibition of scraping, EU sui generis database right, GDPR (phone numbers, names, photos), copyright in descriptions/photos.
- Proposed data policy: store listing id, URL, timestamps, price history, structured attributes (type, area, rooms, year), coarse geometry; **do not store or display photos, free-text descriptions, seller names or phone numbers**. Publish aggregates (medians + n), not individual ads, except as a link out.
- Prefer partnerships (agent feeds, portal data licence) over scraping where the portal agrees.
- Apify is a processor/tool, not a licence.

## GTFS (traffic4cyprus)
- Per-resource licence. Intercity: CC BY 4.0 [Reported]. ⚠ Check EMEL/OSYPA/OSEA/NPT/LPT/Pame pages and record each licence id in `data_sources`.

## CYSTAT / Eurostat / CBC / RICS
- CYSTAT: ⚠ reuse terms not yet reviewed. Eurostat: CC BY 4.0 [Likely]. CBC: ⚠ unreviewed. RICS/KPMG: copyrighted PDFs — cite/link only.

## Copernicus
- Free, full and open [Likely]; record per-product licence and attribution text.

## Personal data (GDPR)
- No owner names or contact data from any source. Users' own data (accounts, saved properties) → privacy policy, DPA with processors (Supabase, Vercel, Apify), retention rules. Marketing leads (product §14.2-9) only with explicit, logged consent.

## Our outputs
- Predictions/scores are our own analytical works; labelled by basis (asking-rent estimate, DLS-equivalent estimate). Terms of Service must forbid bulk redistribution and state "not financial or valuation advice".
