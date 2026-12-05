import { money } from "@/lib/format";
import { CARGO_OPTIONS } from "@/lib/pricing/options";
import type { CargoKind, CustomsInput, Declaration, Estimate, FreightInput, Line, Mode } from "@/lib/pricing";
import { PLACES, howOfLane, laneOptions, type FreightHow, type How } from "./places";

export { PLACES, laneOptions };
export type { How };

export type Size = "20" | "40" | "shared";
export type Delivery = NonNullable<CustomsInput["delivery"]>;

/** Everything a visitor picks to get a price. */
export type Shipment = {
  how: How;
  /** Empty for customs clearing only */
  laneId: string;
  cargo: CargoKind;
  declaration: Declaration;
  size: Size;
  /** Containers or trucks */
  quantity: number;
  weightKg: number;
  cbm: number;
  /** Goods worth less than USD 2,000: air cargo then has a lower clearing fee */
  lowValue: boolean;
  motorcycles: number;
  /** Off-loading or delivery to the door */
  delivery: Delivery;
  /** Document handover (laisser-suivre) */
  handover: boolean;
};

/** Highest number of containers, trucks or motorcycles in one estimate */
const MAX_QUANTITY = 999;
const UNDER_LOW_VALUE_USD = 1999;
const HOW_ORDER: FreightHow[] = ["sea-fcl", "air", "road", "sea-lcl"];
const SERVICE_HOW = new Map<unknown, How>([
  ["freight-forwarding", "sea-fcl"],
  ["air-sea-logistics", "air"],
  ["ground-transport", "road"],
  ["warehousing-distribution", "road"],
  ["customs-clearing", "customs"],
]);

/** Cargo types that can be shipped to Kigali with us. Horticulture is an export, so it only appears for customs clearing. */
export const goodsOptions = (how: How) =>
  how === "customs" ? CARGO_OPTIONS : CARGO_OPTIONS.filter((c) => c.value !== "horticulture");

export const isMotorcycle = (cargo: CargoKind) => cargo === "motorcycle-container" || cargo === "motorcycle-loose";

const validCargo = (how: How, cargo: unknown): CargoKind =>
  goodsOptions(how).find((c) => c.value === cargo)?.value ?? "general";

function laneFrom(how: How, place: unknown) {
  return place ? laneOptions(how).find((l) => l.place === place)?.id : undefined;
}

function parseHow(params: { mode?: unknown; service?: unknown }): How | undefined {
  if (params.mode === "customs") return "customs";
  return HOW_ORDER.find((h) => h === params.mode) ?? SERVICE_HOW.get(params.service);
}

/** Reads a link such as /quote?from=dubai&mode=air&goods=basic. Unknown values fall back to the defaults. */
export function initialShipment(params: {
  mode?: unknown;
  service?: unknown;
  lane?: unknown;
  from?: unknown;
  goods?: unknown;
}): Shipment {
  const wanted = parseHow(params) ?? "sea-fcl";
  const laneHow = howOfLane(params.lane);
  const placeHow =
    wanted === "customs" || laneFrom(wanted, params.from) ? wanted : HOW_ORDER.find((h) => laneFrom(h, params.from));
  const how = laneHow ?? placeHow ?? wanted;
  const laneId = laneHow ? String(params.lane) : laneFrom(how, params.from) ?? laneOptions(how)[0]?.id ?? "";
  return {
    how,
    laneId,
    cargo: validCargo(how, params.goods),
    declaration: "import",
    size: "20",
    quantity: 1,
    weightKg: how === "air" ? 100 : 500,
    cbm: how === "air" ? 0.4 : 3,
    lowValue: false,
    motorcycles: 1,
    delivery: "none",
    handover: false,
  };
}

/** Changes the transport and keeps every choice that still makes sense. */
export function switchHow(s: Shipment, how: How): Shipment {
  const place = laneOptions(s.how).find((l) => l.id === s.laneId)?.place;
  const fresh = initialShipment({ mode: how });
  return {
    ...s,
    how,
    laneId: laneFrom(how, place) ?? fresh.laneId,
    cargo: validCargo(how, s.cargo),
    declaration: "import",
    size: how === "road" || s.size !== "shared" ? s.size : "20",
    weightKg: fresh.weightKg,
    cbm: fresh.cbm,
  };
}

/** A whole number the estimate can price. The inputs use it too, so what you see is what is priced. */
export const count = (n: number) => Math.min(MAX_QUANTITY, Math.max(1, Math.floor(n) || 1));
const modeOf = (how: How): Mode => (how === "air" || how === "road" ? how : "sea");
const leavesRwanda = (s: Shipment) => s.how === "road" && laneOptions("road").find((l) => l.id === s.laneId)?.place === "";

/** Cargo leaving Rwanda by truck is not cleared by us, so clearing extras do not apply. */
export const hasClearing = (s: Shipment) => !leavesRwanda(s);

function freightInput(s: Shipment): FreightInput | undefined {
  const { how, laneId, cbm, weightKg } = s;
  switch (how) {
    case "sea-fcl": {
      const n = count(s.quantity);
      const is40 = s.size === "40";
      return { mode: how, laneId, containers20: is40 ? 0 : n, containers40: is40 ? n : 0, onwardToKigali: true };
    }
    case "sea-lcl":
      return { mode: how, laneId, cbm, weightKg, onwardToKigali: true };
    case "air":
      return { mode: how, laneId, weightKg, cbm };
    case "road":
      return { mode: how, laneId, load: s.size === "shared" ? "ltl" : `ft${s.size}`, trucks: count(s.quantity), cbm };
    default:
      return undefined;
  }
}

export function toEstimateInput(s: Shipment): { freight?: FreightInput; customs?: CustomsInput } {
  const customs: CustomsInput | undefined = leavesRwanda(s)
    ? undefined
    : {
        delivery: s.delivery,
        handover: s.handover,
        cargo: s.cargo,
        declaration: s.declaration,
        mode: modeOf(s.how),
        fobUsd: s.how === "air" && s.lowValue ? UNDER_LOW_VALUE_USD : undefined,
        motorcycles: count(s.motorcycles),
      };
  return { freight: freightInput(s), customs };
}

function shortLabel(l: Line) {
  if (l.id.startsWith("a-offload")) return "Delivery or off-loading";
  if (l.id.startsWith("a-handover")) return "Document handover";
  if (l.group === "customs") return "Customs clearing";
  if (l.id.startsWith("onward")) return "Truck to Kigali";
  if (l.id.startsWith("air")) return "Air freight";
  return l.id.startsWith("road") ? "Road freight" : "Sea freight";
}

/** The estimate as a few short rows that anyone can read. */
export function breakdown(e: Estimate): { label: string; value: string }[] {
  const rows = e.lines.map((l) => ({
    label: shortLabel(l),
    value: l.amount === null ? "To confirm" : money(l.amount, l.currency),
  }));
  return e.vatRwf ? [...rows, { label: "VAT on clearing", value: money(e.vatRwf, "RWF") }] : rows;
}

function load(s: Shipment) {
  if (s.how === "air") return `${s.weightKg} kg by air`;
  if (s.how === "sea-lcl") return `${s.cbm} CBM in a shared container`;
  if (s.size === "shared") return `${s.cbm} CBM in a shared truck`;
  const unit = s.how === "road" ? "truck" : "container";
  const n = count(s.quantity);
  return n === 1 ? `one ${s.size} foot ${unit}` : `${n} × ${s.size} foot ${unit}s`;
}

export function describeShipment(s: Shipment) {
  const lane = laneOptions(s.how).find((l) => l.id === s.laneId);
  return lane ? `${lane.from} to ${lane.to}, ${load(s)}` : "Customs clearing in Rwanda";
}
