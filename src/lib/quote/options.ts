import type { How } from "./places";
import type { Delivery } from "./selection";

export const HOW_OPTIONS: { value: How; label: string }[] = [
  { value: "sea-fcl", label: "Full container" },
  { value: "sea-lcl", label: "Shared container" },
  { value: "air", label: "Air" },
  { value: "road", label: "Road" },
  { value: "customs", label: "Customs clearing only" },
];

export const DELIVERY_OPTIONS: { value: Delivery; label: string }[] = [
  { value: "none", label: "Not needed" },
  { value: "kigali", label: "In Kigali" },
  { value: "outside", label: "Outside Kigali" },
];
