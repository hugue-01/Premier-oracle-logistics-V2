import { TARIFF_ITEMS, tariffItem, type TariffItem } from "@/data/tariffs/rwaffa-2026";
import type { CustomsInput, Line, Note } from "./types";

const FREE_CONTINUATION_SHEETS = 10;
export const CATEGORY_A_DISCOUNT_MAX = 0.05;
export const CATEGORY_A_DISCOUNT_MIN_CONTAINERS = 20; // "above twenty (20) containers per month"
export const LOW_VALUE_USD = 2000;

function line(item: TariffItem, quantity = 1, overrides: Partial<Line> = {}): Line {
  return {
    id: item.id,
    group: "customs",
    label: item.plain,
    quantity,
    unit: item.basis,
    unitAmount: item.amount,
    currency: item.currency,
    amount: item.amount === null ? null : item.amount * quantity,
    vat: true,
    negotiable: item.negotiable,
    ...overrides,
  };
}

/** Picks the main clearing fee for the cargo and declaration type. */
export function mainFeeItem(input: CustomsInput): TariffItem {
  const { cargo, declaration, mode } = input;
  const lowValue = input.fobUsd !== undefined && input.fobUsd > 0 && input.fobUsd < LOW_VALUE_USD;

  switch (cargo) {
    case "petroleum":
      return tariffItem("d-petroleum");
    case "motorcycle-container":
      return tariffItem("e-moto-container");
    case "motorcycle-loose":
      return tariffItem("e-moto-loose");
    // Category A keeps its fee under every regime, including transit (brochure note 1).
    case "basic":
      return tariffItem("a-basic-goods");
    case "public-vehicle":
      return tariffItem("a-public-vehicles");
    case "horticulture":
      return tariffItem("a-small-air-horticulture");
    case "abnormal":
      return tariffItem("b-abnormal");
    case "motor-vehicle":
      if (declaration === "transit") return tariffItem(lowValue ? "b-transit-small" : "b-transit");
      return tariffItem("b-export-vehicle-im5");
    case "general":
      if (mode === "air" && lowValue && declaration !== "transit") return tariffItem("a-small-air-horticulture");
      switch (declaration) {
        case "transit":
          return tariffItem(lowValue ? "b-transit-small" : "b-transit");
        case "groupage":
          return tariffItem("c-groupage-bulk");
        case "partial":
          return tariffItem("c-partial-simplified");
        case "import":
        case "warehousing":
          return tariffItem("b-im4-wh7-t1");
        case "export":
        case "re-export":
        case "temporary":
          return tariffItem("b-export-vehicle-im5");
      }
  }
}

export function customsLines(input: CustomsInput): { lines: Line[]; notes: Note[] } {
  const lines: Line[] = [];
  const notes: Note[] = [];

  if (input.consultationOnly) {
    lines.push(line(tariffItem("a-consultation")));
    return { lines, notes };
  }

  const main = mainFeeItem(input);
  const isMoto = input.cargo === "motorcycle-container" || input.cargo === "motorcycle-loose";
  const qty = Math.max(1, Math.floor(isMoto ? input.motorcycles ?? 1 : input.declarations ?? 1));
  lines.push(line(main, qty, { label: `Customs clearing fee, category ${main.category}`, detail: main.plain }));

  if (main.amount === null) {
    notes.push({
      tone: "warning",
      text: "Petroleum clearing fees are set by the regulator. We will confirm the fee with your quote.",
    });
  }

  if (main.category === "A") {
    if (input.declaration === "transit") {
      notes.push({ tone: "info", text: "Category A goods keep the category A fee even when moving in transit." });
    }
    const containers = input.containersPerMonth ?? 0;
    if (containers > CATEGORY_A_DISCOUNT_MIN_CONTAINERS && main.amount !== null) {
      notes.push({
        tone: "info",
        text: `At more than ${CATEGORY_A_DISCOUNT_MIN_CONTAINERS} containers a month you qualify for a discount of up to 5% on category A fees, agreed in writing.`,
      });
    }
    if (input.declaration === "import" || input.declaration === "transit") {
      notes.push({ tone: "info", text: "With a written agreement, T1 and IM4 can be billed as one service for category A goods." });
    }
  }

  if (input.handover) {
    lines.push(line(tariffItem(input.mode === "air" ? "a-handover-air" : "a-handover-road")));
  }
  if (input.delivery === "kigali") lines.push(line(tariffItem("a-offload-kigali")));
  if (input.delivery === "outside") lines.push(line(tariffItem("a-offload-outside")));

  const sheets = Math.max(0, Math.floor(input.continuationSheets ?? 0));
  if (sheets > FREE_CONTINUATION_SHEETS) {
    const extra = sheets - FREE_CONTINUATION_SHEETS;
    lines.push(
      line(tariffItem("c-continuation-sheet"), extra, {
        label: "Continuation sheets above the first 10",
        detail: `${extra} of ${sheets} sheets`,
      }),
    );
    notes.push({ tone: "info", text: "Continuation sheets above 10 are negotiable. The estimate uses the listed rate." });
  }

  return { lines, notes };
}

export const ALL_TARIFF_ITEMS = TARIFF_ITEMS;
