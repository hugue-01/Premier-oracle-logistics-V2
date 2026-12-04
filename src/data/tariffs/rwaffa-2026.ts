/**
 * RWAFFA (Rwanda Freight Forwarders Association) customs-clearing agent tariff.
 * Source: assets/tariffs-rwaffa-2026.pdf, transcribed line by line.
 * All amounts are MINIMUM fees, exclusive of VAT.
 */

export const TARIFF_META = {
  source: "RWAFFA tariff brochure 2026",
  validFrom: "2026-04-01",
  validUntil: "2029-03-31",
  vatRate: 0.18,
} as const;

export type CategoryId = "A" | "B" | "C" | "D" | "E";
export type Currency = "RWF" | "USD";

export type TariffItem = {
  id: string;
  category: CategoryId;
  /** Wording as printed in the brochure */
  label: string;
  /** Plain-language explanation for the website */
  plain: string;
  amount: number | null; // null = "as per regulator"
  currency: Currency;
  basis: "per entry" | "per declaration" | "per sheet" | "per truck" | "per service";
  negotiable?: boolean;
  note?: string;
};

/** `title` is the brochure heading; `short` and `plain` are website wording. */
export const CATEGORIES: Record<CategoryId, { title: string; short: string; plain: string }> = {
  A: {
    title: "Basic necessities, all food products and fertilizers",
    short: "Food and basics",
    plain: "Food, construction staples, fertilizers, public transport vehicles, small air cargo and related services",
  },
  B: {
    title: "High risk goods",
    short: "General cargo",
    plain: "General cargo: imports, exports, transit, vehicles and special cargo",
  },
  C: { title: "Import entry", short: "Groupage and bulk", plain: "Groupage, bulk and simplified declarations" },
  D: { title: "Petroleum products", short: "Petroleum", plain: "Fuel warehousing and consumption declarations" },
  E: { title: "Motorcycles", short: "Motorcycles", plain: "Motorcycle declarations, in containers or loose" },
};

export const TARIFF_ITEMS: TariffItem[] = [
  // A: Basic necessities, all food products & fertilizers
  {
    id: "a-basic-goods",
    category: "A",
    label: "Sugar, salt, rice, flour and all food products, bitumen, cement & metals for construction, whiting and similar goods",
    plain: "Food products, fertilizers and construction staples",
    amount: 50_000,
    currency: "RWF",
    basis: "per declaration",
  },
  {
    id: "a-public-vehicles",
    category: "A",
    label: "Vehicles imported for public usage (heavy trucks, buses for public transport)",
    plain: "Heavy trucks and public transport buses",
    amount: 50_000,
    currency: "RWF",
    basis: "per declaration",
  },
  {
    id: "a-small-air-horticulture",
    category: "A",
    label: "Horticulture export & air cargo (less than USD 2,000 FOB), exemption procedure, renewal of temporary importation",
    plain: "Horticulture exports, air cargo under USD 2,000 FOB, exemptions and temporary-import renewals",
    amount: 50_000,
    currency: "RWF",
    basis: "per declaration",
  },
  {
    id: "a-handover-road",
    category: "A",
    label: "Document handover fees / Laisser-suivre / Road cargo when there is work done",
    plain: "Document handover (laisser-suivre), road cargo",
    amount: 18_000,
    currency: "RWF",
    basis: "per service",
  },
  {
    id: "a-handover-air",
    category: "A",
    label: "Document handover fees / Laisser-suivre / Air cargo",
    plain: "Document handover (laisser-suivre), air cargo",
    amount: 36_000,
    currency: "RWF",
    basis: "per service",
  },
  {
    id: "a-offload-kigali",
    category: "A",
    label: "Off-loading assistance when requested by a client / Home direct delivery / around Kigali City",
    plain: "Off-loading or direct home delivery in Kigali",
    amount: 36_000,
    currency: "RWF",
    basis: "per service",
  },
  {
    id: "a-offload-outside",
    category: "A",
    label: "Off-loading assistance when requested by a client / Home direct delivery / outside Kigali City",
    plain: "Off-loading or direct home delivery outside Kigali",
    amount: 50_000,
    currency: "RWF",
    basis: "per service",
  },
  {
    id: "a-consultation",
    category: "A",
    label: "Consultation fees / when clearance shall be performed by another agent",
    plain: "Consultation when another agent does the clearance",
    amount: 50_000,
    currency: "RWF",
    basis: "per service",
  },

  // B: High risk goods
  {
    id: "b-im4-wh7-t1",
    category: "B",
    label: "Import declaration from ports (IM4) / Exit Note, Warehousing declaration (WH7) / T1",
    plain: "Import from port (IM4), exit note, warehousing (WH7) or transit document (T1)",
    amount: 150_000,
    currency: "RWF",
    basis: "per declaration",
  },
  {
    id: "b-export-vehicle-im5",
    category: "B",
    label: "Export, Re-export, Import & Intra-region/entry, Motor vehicle/entry, local WH7/T1, Temporary importation (IM5)",
    plain: "Export, re-export, regional import, motor vehicles, local WH7/T1 and temporary import (IM5)",
    amount: 150_000,
    currency: "RWF",
    basis: "per entry",
  },
  {
    id: "b-transit",
    category: "B",
    label: "International transit cargo/entry",
    plain: "International transit through Rwanda",
    amount: 240,
    currency: "USD",
    basis: "per entry",
  },
  {
    id: "b-transit-small",
    category: "B",
    label: "International transit less than 2000 USD",
    plain: "International transit, cargo value under USD 2,000",
    amount: 100,
    currency: "USD",
    basis: "per entry",
  },
  {
    id: "b-abnormal",
    category: "B",
    label: "Abnormal cargo & special cargo",
    plain: "Abnormal or special cargo",
    amount: 240,
    currency: "USD",
    basis: "per entry",
  },

  // C: Import entry
  {
    id: "c-groupage-bulk",
    category: "C",
    label: "Groupage – all container done by one agency, Bulk cargo over 20 trucks (IM4 & T1)",
    plain: "Groupage (whole container by one agency) or bulk cargo over 20 trucks",
    amount: 100_000,
    currency: "RWF",
    basis: "per declaration",
  },
  {
    id: "c-partial-simplified",
    category: "C",
    label: "Warehouse partial declaration, simplified declaration & Bulk cargo declaration",
    plain: "Partial warehouse release, simplified or bulk declaration",
    amount: 60_000,
    currency: "RWF",
    basis: "per declaration",
  },
  {
    id: "c-continuation-sheet",
    category: "C",
    label: "Continuation sheet (Intercalaire) less than 10 sheets is free, above 10 sheets is negotiable",
    plain: "Continuation sheets: first 10 free, above 10 negotiable",
    amount: 12_000,
    currency: "RWF",
    basis: "per sheet",
    negotiable: true,
  },

  // D: Petroleum products
  {
    id: "d-petroleum",
    category: "D",
    label: "Warehouse declaration & consumption declaration / truck",
    plain: "Fuel warehouse or consumption declaration",
    amount: null,
    currency: "RWF",
    basis: "per truck",
    note: "As per regulator",
  },

  // E: Motorcycles
  {
    id: "e-moto-container",
    category: "E",
    label: "Declaration/entry (each in the container)",
    plain: "Each motorcycle in a container",
    amount: 12_000,
    currency: "RWF",
    basis: "per entry",
  },
  {
    id: "e-moto-loose",
    category: "E",
    label: "Motorcycle (loose cargo)",
    plain: "Loose motorcycle",
    amount: 60_000,
    currency: "RWF",
    basis: "per entry",
  },
];

export const CATEGORY_A_NOTES = [
  "Items in category A keep the category A fee even when declared under another regime, such as transit.",
  "A discount of at most 5% applies only to clients importing more than 20 containers a month in category A.",
  "By written agreement, T1 and IM4 can be counted as one service for category A.",
];

export function tariffItem(id: string): TariffItem {
  const item = TARIFF_ITEMS.find((i) => i.id === id);
  if (!item) throw new Error(`Unknown tariff item: ${id}`);
  return item;
}
