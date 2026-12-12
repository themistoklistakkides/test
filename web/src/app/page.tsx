import Link from "next/link";

// Dashboard. Every tile shows "No data" until a real pipeline writes a measured value.
// Never replace these with sample numbers (product rule: no fabricated statistics).
const TILES = [
  { label: "Parcels indexed", source: "DLS Cadastral API", status: "Awaiting DLS authorisation" },
  { label: "Historical valuation coverage", source: "DLS General Valuation", status: "Service not yet identified" },
  { label: "Rental listings monitored", source: "Listing portals", status: "Collection not started" },
  { label: "Median asking rent", source: "Rental snapshots", status: "Needs ≥ 1 month of data" },
  { label: "Amenities indexed", source: "OpenStreetMap extract", status: "Import not run" },
  { label: "Bus stops indexed", source: "Traffic4Cyprus GTFS", status: "Import not run" },
];

export default function Dashboard() {
  return (
    <div className="p-8">
      <h1 className="text-xl font-semibold text-slate-100">Dashboard</h1>
      <p className="mt-1 text-sm text-slate-400">
        Live figures appear only after a data source is connected and validated.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {TILES.map((t) => (
          <div key={t.label} className="rounded-lg border border-slate-800 bg-slate-900/50 p-4">
            <div className="text-xs uppercase tracking-wide text-slate-500">{t.label}</div>
            <div className="mt-2 text-2xl font-semibold text-slate-600">No data</div>
            <div className="mt-2 text-xs text-slate-500">{t.source}</div>
            <div className="mt-1 text-xs text-amber-400/80">{t.status}</div>
          </div>
        ))}
      </div>
      <p className="mt-8 text-xs text-slate-500">
        See <Link href="/data-quality" className="underline">Data Quality</Link> for source status.
      </p>
    </div>
  );
}
