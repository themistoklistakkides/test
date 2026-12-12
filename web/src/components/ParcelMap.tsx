"use client";

import { useEffect, useRef, useState } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import { ATTRIBUTION } from "@/lib/attribution";

// Development basemap: OSM standard raster tiles. The OSM tile usage policy does not
// allow heavy or commercial production use; replace with self-hosted vector tiles
// (PMTiles from the Cyprus OSM extract) before launch. See docs/INFRASTRUCTURE.md.
const DEV_STYLE = {
  version: 8 as const,
  sources: {
    osm: {
      type: "raster" as const,
      tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
      tileSize: 256,
      attribution: ATTRIBUTION.osm,
    },
  },
  layers: [{ id: "osm", type: "raster" as const, source: "osm" }],
};

export function ParcelMap() {
  const container = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let map: import("maplibre-gl").Map | undefined;
    let cancelled = false;
    import("maplibre-gl")
      .then((maplibregl) => {
        if (cancelled || !container.current) return;
        maplibregl.setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");
        const m = new maplibregl.Map({
          container: container.current,
          style: DEV_STYLE,
          center: [32.95, 34.92], // Cyprus
          zoom: 8,
          maxBounds: [[31.9, 34.3], [34.9, 35.8]],
        });
        m.addControl(new maplibregl.NavigationControl(), "top-right");
        m.addControl(new maplibregl.ScaleControl({ unit: "metric" }), "bottom-left");
        map = m;
      })
      .catch((e: unknown) => setError(e instanceof Error ? e.message : "Map failed to load"));
    return () => {
      cancelled = true;
      map?.remove();
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <div ref={container} className="h-full w-full" />
      {error && (
        <div className="absolute inset-0 grid place-items-center bg-slate-950/80 text-sm text-red-300">{error}</div>
      )}
    </div>
  );
}
