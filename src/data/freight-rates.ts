/**
 * Premier Oracle freight rates, in USD.
 *
 * PLACEHOLDER: these are indicative market-level figures so the estimator works end to end.
 * Replace with Premier Oracle's own rate card before launch (PLAN.md §8). Every row is shown on
 * the site as "indicative" until `FREIGHT_META.indicative` is set to false.
 */

export const FREIGHT_META = {
  currency: "USD" as const,
  indicative: true,
  updated: "2026-12-01",
  /** Conversion used to show RWF equivalents. PLACEHOLDER: set from BNR's reference rate. */
  usdToRwf: 1450,
  usdToRwfDate: "2026-12-01",
  /** Air chargeable weight: 1 CBM = 167 kg (IATA 1:6000) */
  airVolumetricKgPerCbm: 167,
  /** Sea LCL "weight or measure": 1 tonne = 1 CBM */
  lclTonnePerCbm: 1,
  footnote:
    "Indicative rates. Final prices depend on carrier space, cargo details, insurance and the date you ship. Customs duties and taxes are not included.",
};

export type Port = { code: string; name: string; country: string };

export const PORTS: Record<string, Port> = {
  CNSHA: { code: "CNSHA", name: "Shanghai", country: "China" },
  CNNGB: { code: "CNNGB", name: "Ningbo", country: "China" },
  CNNSA: { code: "CNNSA", name: "Guangzhou (Nansha)", country: "China" },
  AEJEA: { code: "AEJEA", name: "Jebel Ali (Dubai)", country: "UAE" },
  INNSA: { code: "INNSA", name: "Nhava Sheva (Mumbai)", country: "India" },
  TRAMB: { code: "TRAMB", name: "Istanbul (Ambarlı)", country: "Turkey" },
  BEANR: { code: "BEANR", name: "Antwerp", country: "Belgium" },
  TZDAR: { code: "TZDAR", name: "Dar es Salaam", country: "Tanzania" },
  KEMBA: { code: "KEMBA", name: "Mombasa", country: "Kenya" },
};

export type Airport = { code: string; name: string; country: string };
export const AIRPORTS: Record<string, Airport> = {
  PVG: { code: "PVG", name: "Shanghai Pudong", country: "China" },
  CAN: { code: "CAN", name: "Guangzhou Baiyun", country: "China" },
  DXB: { code: "DXB", name: "Dubai", country: "UAE" },
  BOM: { code: "BOM", name: "Mumbai", country: "India" },
  IST: { code: "IST", name: "Istanbul", country: "Turkey" },
  BRU: { code: "BRU", name: "Brussels", country: "Belgium" },
  KGL: { code: "KGL", name: "Kigali International", country: "Rwanda" },
};

export type SeaFclRate = {
  id: string;
  pol: string;
  pod: string;
  gp20: number | null;
  hq40: number | null;
  transitDays: [number, number];
};

export const SEA_FCL: SeaFclRate[] = [
  { id: "fcl-sha-dar", pol: "CNSHA", pod: "TZDAR", gp20: 3200, hq40: 4600, transitDays: [26, 32] },
  { id: "fcl-ngb-dar", pol: "CNNGB", pod: "TZDAR", gp20: 3300, hq40: 4700, transitDays: [27, 33] },
  { id: "fcl-nsa-dar", pol: "CNNSA", pod: "TZDAR", gp20: 3100, hq40: 4450, transitDays: [22, 28] },
  { id: "fcl-nsa-mba", pol: "CNNSA", pod: "KEMBA", gp20: 3000, hq40: 4300, transitDays: [21, 26] },
  { id: "fcl-jea-dar", pol: "AEJEA", pod: "TZDAR", gp20: 1500, hq40: 2400, transitDays: [12, 16] },
  { id: "fcl-jea-mba", pol: "AEJEA", pod: "KEMBA", gp20: 1450, hq40: 2300, transitDays: [10, 14] },
  { id: "fcl-nsa-in-dar", pol: "INNSA", pod: "TZDAR", gp20: 1400, hq40: 2200, transitDays: [14, 18] },
  { id: "fcl-amb-dar", pol: "TRAMB", pod: "TZDAR", gp20: 2600, hq40: 3800, transitDays: [24, 30] },
  { id: "fcl-anr-dar", pol: "BEANR", pod: "TZDAR", gp20: 2800, hq40: 4100, transitDays: [28, 35] },
];

export type SeaLclRate = {
  id: string;
  pol: string;
  pod: string;
  perCbm: number;
  minCbm: number;
  transitDays: [number, number];
};

export const SEA_LCL: SeaLclRate[] = [
  { id: "lcl-nsa-dar", pol: "CNNSA", pod: "TZDAR", perCbm: 110, minCbm: 1, transitDays: [30, 38] },
  { id: "lcl-sha-dar", pol: "CNSHA", pod: "TZDAR", perCbm: 120, minCbm: 1, transitDays: [32, 40] },
  { id: "lcl-nsa-mba", pol: "CNNSA", pod: "KEMBA", perCbm: 105, minCbm: 1, transitDays: [28, 36] },
  { id: "lcl-jea-dar", pol: "AEJEA", pod: "TZDAR", perCbm: 75, minCbm: 1, transitDays: [16, 22] },
  { id: "lcl-nsa-in-dar", pol: "INNSA", pod: "TZDAR", perCbm: 80, minCbm: 1, transitDays: [18, 24] },
];

export type AirRate = {
  id: string;
  origin: string;
  destination: string;
  perKg: number;
  minCharge: number;
  transitDays: [number, number];
};

export const AIR: AirRate[] = [
  { id: "air-pvg-kgl", origin: "PVG", destination: "KGL", perKg: 7.8, minCharge: 180, transitDays: [4, 7] },
  { id: "air-can-kgl", origin: "CAN", destination: "KGL", perKg: 7.4, minCharge: 180, transitDays: [4, 7] },
  { id: "air-dxb-kgl", origin: "DXB", destination: "KGL", perKg: 3.9, minCharge: 120, transitDays: [2, 4] },
  { id: "air-bom-kgl", origin: "BOM", destination: "KGL", perKg: 4.6, minCharge: 140, transitDays: [3, 5] },
  { id: "air-ist-kgl", origin: "IST", destination: "KGL", perKg: 4.9, minCharge: 150, transitDays: [2, 4] },
  { id: "air-bru-kgl", origin: "BRU", destination: "KGL", perKg: 5.2, minCharge: 150, transitDays: [2, 4] },
];

export type RoadRate = {
  id: string;
  from: string;
  to: string;
  via: string;
  ft20: number | null;
  ft40: number | null;
  /** Shared truck (LTL), per CBM */
  perCbm: number | null;
  transitDays: [number, number];
};

export const ROAD: RoadRate[] = [
  { id: "road-dar-kgl", from: "Dar es Salaam", to: "Kigali", via: "Rusumo", ft20: 2100, ft40: 2900, perCbm: 85, transitDays: [3, 5] },
  { id: "road-mba-kgl", from: "Mombasa", to: "Kigali", via: "Malaba and Gatuna", ft20: 2300, ft40: 3100, perCbm: 90, transitDays: [4, 6] },
  { id: "road-kla-kgl", from: "Kampala", to: "Kigali", via: "Gatuna", ft20: 900, ft40: 1300, perCbm: 45, transitDays: [1, 2] },
  { id: "road-kgl-goma", from: "Kigali", to: "Goma", via: "Gisenyi", ft20: 650, ft40: 950, perCbm: 35, transitDays: [1, 1] },
  { id: "road-kgl-bjm", from: "Kigali", to: "Bujumbura", via: "Akanyaru", ft20: 800, ft40: 1150, perCbm: 40, transitDays: [1, 2] },
];

/** Onward trucking from each sea port to Kigali, used when a sea quote includes delivery to Kigali. */
export const ONWARD_TO_KIGALI: Record<string, string> = {
  TZDAR: "road-dar-kgl",
  KEMBA: "road-mba-kgl",
};

export const portLabel = (code: string) => PORTS[code]?.name ?? code;
export const airportLabel = (code: string) => (AIRPORTS[code] ? `${AIRPORTS[code].name} (${code})` : code);
export const days = ([a, b]: [number, number]) => (a === b ? `${a} day${a === 1 ? "" : "s"}` : `${a}–${b} days`);
