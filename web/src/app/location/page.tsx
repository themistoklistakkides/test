import { ModuleStatus } from "@/components/ModuleStatus";

export default function Page() {
  return <ModuleStatus href="/location" description={"Amenity counts and distances at 500 m, 1 km, 2 km and 5 km from OSM and GTFS. Straight-line distance is labelled as such."} />;
}
