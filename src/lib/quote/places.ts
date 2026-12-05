import { AIR, ROAD, SEA_FCL, SEA_LCL } from "@/data/freight-rates";

export type FreightHow = "sea-fcl" | "sea-lcl" | "air" | "road";
export type How = FreightHow | "customs";

export type Place = { key: string; name: string; country: string; codes: string[] };

/** Where cargo comes from, in the order customers see it. `codes` match the ports, airports and cities in the rate tables. */
export const PLACES: Place[] = [
  { key: "shanghai", name: "Shanghai", country: "China", codes: ["CNSHA", "PVG"] },
  { key: "guangzhou", name: "Guangzhou", country: "China", codes: ["CNNSA", "CAN"] },
  { key: "ningbo", name: "Ningbo", country: "China", codes: ["CNNGB"] },
  { key: "dubai", name: "Dubai", country: "UAE", codes: ["AEJEA", "DXB"] },
  { key: "mumbai", name: "Mumbai", country: "India", codes: ["INNSA", "BOM"] },
  { key: "istanbul", name: "Istanbul", country: "Turkey", codes: ["TRAMB", "IST"] },
  { key: "antwerp", name: "Antwerp", country: "Belgium", codes: ["BEANR"] },
  { key: "brussels", name: "Brussels", country: "Belgium", codes: ["BRU"] },
  { key: "dar-es-salaam", name: "Dar es Salaam", country: "Tanzania", codes: ["Dar es Salaam", "TZDAR"] },
  { key: "mombasa", name: "Mombasa", country: "Kenya", codes: ["Mombasa", "KEMBA"] },
  { key: "kampala", name: "Kampala", country: "Uganda", codes: ["Kampala"] },
];

export type Lane = { id: string; place: string; from: string; to: string; label: string };

type RawLane = { id: string; from: string; to: string };

const RAW: Record<FreightHow, RawLane[]> = {
  "sea-fcl": SEA_FCL.map((l) => ({ id: l.id, from: l.pol, to: l.pod })),
  "sea-lcl": SEA_LCL.map((l) => ({ id: l.id, from: l.pol, to: l.pod })),
  air: AIR.map((l) => ({ id: l.id, from: l.origin, to: l.destination })),
  road: ROAD.map((l) => ({ id: l.id, from: l.from, to: l.to })),
};

export const placeByCode = (code: string) => PLACES.find((p) => p.codes.includes(code));

function toLane(raw: RawLane, all: RawLane[]): Lane {
  const place = placeByCode(raw.from);
  // Trucks leaving Kigali have no "coming from" place: name the whole route instead.
  if (!place) return { id: raw.id, place: "", from: raw.from, to: raw.to, label: `${raw.from} to ${raw.to}` };
  const shared = all.filter((r) => r.from === raw.from).length > 1;
  const via = shared ? `, via ${placeByCode(raw.to)?.name ?? raw.to}` : "";
  const to = raw.to === "Kigali" || all === RAW.road ? raw.to : "Kigali";
  return { id: raw.id, place: place.key, from: place.name, to, label: `${place.name}, ${place.country}${via}` };
}

const LANES = Object.fromEntries(
  Object.entries(RAW).map(([how, all]) => [how, all.map((r) => toLane(r, all))]),
) as Record<FreightHow, Lane[]>;

export const laneOptions = (how: How): Lane[] => (how === "customs" ? [] : LANES[how]);

/** Which kind of transport a lane belongs to. */
export function howOfLane(laneId: unknown): FreightHow | undefined {
  return (Object.keys(LANES) as FreightHow[]).find((how) => LANES[how].some((l) => l.id === laneId));
}
