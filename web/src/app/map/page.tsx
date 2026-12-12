import { ParcelMap } from "@/components/ParcelMap";

export const metadata = { title: "Explore Map · Cyprus Property Intelligence" };

export default function MapPage() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2">
        <h1 className="text-sm font-semibold text-slate-100">Explore Map</h1>
        <span className="text-xs text-slate-500">Layers: basemap only. Parcel layers load after DLS authorisation.</span>
      </div>
      <div className="min-h-0 flex-1">
        <ParcelMap />
      </div>
    </div>
  );
}
