import { AIR, ROAD, SEA_FCL, SEA_LCL, days } from "@/data/freight-rates";
import { money } from "@/lib/format";
import { placeByCode, type FreightHow } from "./places";
import type { Size } from "./selection";

type Row = { label: string; value: string; note: string };
type Range = [number, number];

const name = (code: string) => placeByCode(code)?.name ?? code;
const usd = (n: number | null, unit = "") => (n === null ? "On request" : `${money(n, "USD")}${unit}`);

/** Freight prices as simple rows: city, price, and where and when it arrives. */
export function freightRows(how: FreightHow, size: Size): Row[] {
  switch (how) {
    case "sea-fcl":
      return SEA_FCL.map((l) => ({
        label: name(l.pol),
        value: usd(size === "20" ? l.gp20 : l.hq40),
        note: `To ${name(l.pod)}, ${days(l.transitDays)}`,
      }));
    case "sea-lcl":
      return SEA_LCL.map((l) => ({
        label: name(l.pol),
        value: usd(l.perCbm, " per CBM"),
        note: `To ${name(l.pod)}, ${days(l.transitDays)}`,
      }));
    case "air":
      return AIR.map((l) => ({ label: name(l.origin), value: usd(l.perKg, " per kg"), note: `To Kigali, ${days(l.transitDays)}, minimum ${usd(l.minCharge)}` }));
    case "road":
      return ROAD.map((l) => ({
        label: `${l.from} to ${l.to}`,
        value: size === "shared" ? usd(l.perCbm, " per CBM") : usd(size === "20" ? l.ft20 : l.ft40),
        note: `Via ${l.via}, ${days(l.transitDays)}`,
      }));
  }
}

/** One transit time per city, covering every lane that starts there. */
export function transitTimes(lanes: { code: string; days: Range }[]): { label: string; value: string }[] {
  const ranges = lanes.reduce<Map<string, Range>>((acc, l) => {
    const seen = acc.get(name(l.code)) ?? l.days;
    return new Map(acc).set(name(l.code), [Math.min(seen[0], l.days[0]), Math.max(seen[1], l.days[1])]);
  }, new Map());
  return [...ranges].map(([label, range]) => ({ label, value: days(range) }));
}
