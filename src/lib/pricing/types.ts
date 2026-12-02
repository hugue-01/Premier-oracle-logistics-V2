import type { Currency } from "@/data/tariffs/rwaffa-2026";

export type Mode = "sea" | "air" | "road";

export type CargoKind =
  | "basic" // Cat A: food, fertilizers, cement, construction metals, bitumen…
  | "public-vehicle" // Cat A: heavy trucks, public buses
  | "horticulture" // Cat A: horticulture export
  | "general" // Cat B: most goods
  | "motor-vehicle" // Cat B
  | "abnormal" // Cat B: abnormal / special cargo
  | "motorcycle-container" // Cat E
  | "motorcycle-loose" // Cat E
  | "petroleum"; // Cat D

export type Declaration =
  | "import" // IM4 from port
  | "export"
  | "re-export"
  | "transit" // T1 international transit
  | "warehousing" // WH7
  | "temporary" // IM5
  | "groupage" // Cat C
  | "partial"; // Cat C: partial / simplified / bulk

export type CustomsInput = {
  cargo: CargoKind;
  declaration: Declaration;
  mode: Mode;
  /** Declared FOB value in USD, used for the USD 2,000 thresholds */
  fobUsd?: number;
  /** Number of declarations / entries (default 1) */
  declarations?: number;
  /** Number of motorcycles for category E */
  motorcycles?: number;
  continuationSheets?: number;
  handover?: boolean;
  delivery?: "none" | "kigali" | "outside";
  /** Containers imported per month, for the category A volume discount */
  containersPerMonth?: number;
  /** Clearance done by another agent: consultation fee only */
  consultationOnly?: boolean;
};

export type FreightInput =
  | { mode: "sea-fcl"; laneId: string; containers20: number; containers40: number; onwardToKigali: boolean }
  | { mode: "sea-lcl"; laneId: string; cbm: number; weightKg: number; onwardToKigali: boolean }
  | { mode: "air"; laneId: string; weightKg: number; cbm: number }
  | { mode: "road"; laneId: string; load: "ft20" | "ft40" | "ltl"; trucks: number; cbm: number };

export type Line = {
  id: string;
  group: "freight" | "customs";
  label: string;
  detail?: string;
  quantity: number;
  unit: string;
  unitAmount: number | null;
  currency: Currency;
  amount: number | null;
  vat: boolean;
  negotiable?: boolean;
};

export type Note = { tone: "info" | "warning"; text: string };

export type Estimate = {
  lines: Line[];
  notes: Note[];
  transit?: string;
  /** Customs fees before VAT, all converted to RWF */
  customsRwf: number;
  vatRwf: number;
  /** Freight, USD */
  freightUsd: number;
  totalRwf: number;
  totalUsd: number;
  /** True when a line has no price (e.g. petroleum "as per regulator") */
  incomplete: boolean;
  usdToRwf: number;
};
