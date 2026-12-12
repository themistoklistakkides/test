// Single source of truth for attribution strings (docs/DATA_LICENSING.md).
// Every map, report and API response that uses a source must render its string.
export const ATTRIBUTION = {
  dls: "Source: Department of Lands and Surveys, Republic of Cyprus. Licensed under CC BY 4.0.",
  osm: "© OpenStreetMap contributors",
} as const;

export type SourceKey = keyof typeof ATTRIBUTION;
