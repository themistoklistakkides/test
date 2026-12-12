# Data Gaps

| Gap | Impact | Mitigation | Owner |
|---|---|---|---|
| Machine access to DLS valuations unknown | Historical valuation module (P1) blocked | Ask DLS (email in DLS_API_RESEARCH §6); until answered, build module on a Paphos sample only if DLS provides files | You → DLS |
| GV licence wording ("tax only") | Legal/commercial risk on valuation-based products | Written clarification; mandatory disclaimers | You → DLS |
| Planning parameters (density/coverage/floors/height) not in API | Development feasibility can't be automated | Request table from DLS/Planning Authority; else manual, legal-reviewed reference table per zone code, starting with Paphos zones | Me + legal check |
| Historical characteristics not retained | Cross-year comparison confounded | Compare only parcels whose area/use unchanged; flag lineage events; use zone-level medians not parcel deltas as primary stat | Me |
| Parcel lineage (subdivision/consolidation) | Matching errors | Use DLS old/new parcel tables; `parcel_history` with N:M edges | Me |
| Unit-level (apartment) data | Can't price apartments by parcel | Treat as building-level; ask DLS | You → DLS |
| Transaction prices | No market-valuation claim possible | Ask DLS for anonymised sales; else asking-price models labelled as such; use CBC aggregates for sanity | You → DLS |
| Rental history | No back-history | Start collection ASAP; snapshot daily | Me (after ToS/budget OK) |
| Listing location accuracy | Parcel matching unreliable for apartments | Match with confidence; building-level aggregation | Me |
| Rooms/shared/short-term vs long-term classification | Mixed categories corrupt stats | Use portal categories first, then rule+text classifier; hold uncertain out | Me |
| Actual achieved rents | Only asking rents | Always label "asking"; maybe survey landlords later | – |
| Demographics at fine scale | CYSTAT unreviewed | Review CYSTAT census tables and licence | Me |
| Flood / wildfire / protected-area layers | Environment panel incomplete | Review INSPIRE/EU sources; Natura 2000 already in DLS Topography | Me |
| Competitor landscape | Unknown differentiation | Desk review (to do) | Me |
| Street-network routing | "Travel time" requires routing engine | Self-host OSRM/Valhalla on VPS from OSM extract (free, needs RAM) or use straight-line labelled as such for MVP | Me |
| DLS update frequency | Staleness unknown | Ask DLS; record `retrieved_at` | You → DLS |
