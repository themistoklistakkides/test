# ML Methodology

No model ships without a measured evaluation stored in `ops.model_runs` and shown in the quality dashboard.

## Order of work (what is feasible)
| Order | Experiment | Feasible when | Honest label |
|---|---|---|---|
| 1 | **Rental asking-rent baseline + CatBoost** | ≥ ~2–3 k deduplicated long-term listings (threshold is a guess; test with learning curve) | "Estimated asking rent (±range), n comparables" |
| 2 | Yield estimate = predicted rent ÷ **asking sale price** | Sale listings matched by area/type | "Gross yield on asking price" |
| 3 | DLS-equivalent valuation model | DLS valuations + characteristics obtainable | "Estimated DLS-equivalent valuation" |
| 4 | Market valuation | **Only** if lawful transaction data obtained | – |
| 5 | Location growth | ≥ 4–5 time points of reliable data | "Characteristics historically associated with…" |

## Baselines (must be beaten, by a margin that survives CV)
1. Municipality × type × bedrooms median.
2. Median €/m² × area within segment.
3. kNN comparables (geo + attributes).
Then Ridge/GAM → CatBoost/LightGBM. XGBoost/RandomForest only as sanity checks. Keep the simplest model within ~1 SE of the best.

## Validation
- **Time-based split** (train on earlier observation windows, test on later); **grouped by cluster_id** so duplicates never straddle splits; **spatial block CV** by municipality for generalisation claims.
- Metrics: MAE, RMSE, **median absolute % error**, R² (secondary), plus error by district, type, bedrooms, price band; calibration of prediction intervals (quantile regression / conformal) — report empirical coverage.
- Leakage checks: no features derived from the same listing's later snapshots; no neighbourhood stats computed with the target listing included; market features lagged.
- Targets: the **first observed asking rent**, not the final (reduced) price, unless stated.
- Selection bias: listings ≠ market; asking ≠ achieved; document it in every output.
- Model versioning: `model_registry` (algorithm, features, data window, git SHA, metrics, approved_by). A model can be served only with `status='approved'`.
- Explainability: SHAP for tree models; show top 5 drivers and the list of comparable listings (as links) used.
- Confidence: from interval width, comparable count, feature missingness and distance to training distribution; below a threshold return "insufficient data" rather than a number.

## Location scores ("Location DNA")
No invented weights. Phase 1: **transparent indicators only** (counts/distances/travel-time within 500 m, 1 km, 2 km, 5 km; GTFS stop frequency). Phase 2: weights learned empirically (e.g., regress asking rent or GV on indicators with regularisation, report coefficients and CIs), published with the methodology page. Straight-line distance labelled as such until a routing engine exists.

## Opportunity scanner rules
"Undervalued" requires **≥ 2 independent evidence types** (e.g., asking €/m² below comparables' interquartile band **and** predicted-rent yield above area median), n ≥ threshold, data quality OK; never from DLS GV alone. Output includes evidence, risks, confidence.
