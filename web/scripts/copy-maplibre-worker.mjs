// Copies MapLibre's module worker (and its shared chunk) into public/ so the
// browser can load it directly; bundlers don't resolve MapLibre's worker URL.
import { cpSync, mkdirSync } from "node:fs";
const src = "node_modules/maplibre-gl/dist";
mkdirSync("public/maplibre", { recursive: true });
for (const f of ["maplibre-gl-worker.mjs", "maplibre-gl-shared.mjs"]) cpSync(`${src}/${f}`, `public/maplibre/${f}`);
