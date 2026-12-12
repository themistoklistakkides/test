import { ATTRIBUTION } from "@/lib/attribution";

const SOURCES = [
  { name: "DLS Cadastral API", licence: "CC BY 4.0 (per DLS letter)", status: "Blocked: IP authorisation", attribution: ATTRIBUTION.dls },
  { name: "DLS General Valuation", licence: "To confirm in writing", status: "Blocked: service unknown", attribution: ATTRIBUTION.dls },
  { name: "OpenStreetMap", licence: "ODbL 1.0", status: "Not imported", attribution: ATTRIBUTION.osm },
  { name: "Traffic4Cyprus GTFS", licence: "Per operator, to check", status: "Not imported", attribution: "—" },
  { name: "Listing portals", licence: "Terms not reviewed", status: "Not started", attribution: "—" },
];

export const metadata = { title: "Data Quality · Cyprus Property Intelligence" };

export default function DataQuality() {
  return (
    <div className="p-8">
      <h1 className="text-xl font-semibold text-slate-100">Data Quality</h1>
      <p className="mt-1 text-sm text-slate-400">Status of every source. Metrics appear once imports run.</p>
      <table className="mt-6 w-full text-left text-sm">
        <thead className="text-xs uppercase text-slate-500">
          <tr>
            <th className="py-2">Source</th><th>Licence</th><th>Status</th><th>Last update</th><th>Records</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {SOURCES.map((s) => (
            <tr key={s.name}>
              <td className="py-2 text-slate-200">{s.name}</td>
              <td className="text-slate-400">{s.licence}</td>
              <td className="text-amber-400/80">{s.status}</td>
              <td className="text-slate-600">—</td>
              <td className="text-slate-600">—</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
