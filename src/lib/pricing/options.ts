import type { CargoKind, Declaration } from "./types";

export const CARGO_OPTIONS: { value: CargoKind; label: string }[] = [
  { value: "general", label: "Most goods (general cargo)" },
  { value: "basic", label: "Food, fertilizer, cement or construction metals" },
  { value: "horticulture", label: "Horticulture export" },
  { value: "motor-vehicle", label: "Car or other motor vehicle" },
  { value: "public-vehicle", label: "Heavy truck or bus for public transport" },
  { value: "motorcycle-container", label: "Motorcycles in a container" },
  { value: "motorcycle-loose", label: "Loose motorcycles" },
  { value: "abnormal", label: "Abnormal or special cargo" },
  { value: "petroleum", label: "Petroleum products" },
];

export const DECLARATION_OPTIONS: { value: Declaration; label: string }[] = [
  { value: "import", label: "Import for use in Rwanda (IM4)" },
  { value: "warehousing", label: "Into a bonded warehouse (WH7)" },
  { value: "partial", label: "Partial release or simplified declaration" },
  { value: "groupage", label: "Groupage: whole container cleared by us" },
  { value: "transit", label: "Transit through Rwanda (T1)" },
  { value: "export", label: "Export" },
  { value: "re-export", label: "Re-export" },
  { value: "temporary", label: "Temporary import (IM5)" },
];
