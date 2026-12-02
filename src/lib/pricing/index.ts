import { TARIFF_META } from "@/data/tariffs/rwaffa-2026";
import { FREIGHT_META } from "@/data/freight-rates";
import { customsLines } from "./customs";
import { freightLines } from "./freight";
import type { CustomsInput, Estimate, FreightInput, Line, Note } from "./types";

export * from "./types";
export { customsLines, mainFeeItem } from "./customs";
export { freightLines, airChargeableKg, lclChargeableCbm } from "./freight";

const toRwf = (l: Line, rate: number) => (l.amount === null ? 0 : l.currency === "USD" ? l.amount * rate : l.amount);

export function estimate({
  freight,
  customs,
  usdToRwf = FREIGHT_META.usdToRwf,
}: {
  freight?: FreightInput;
  customs?: CustomsInput;
  usdToRwf?: number;
}): Estimate {
  const lines: Line[] = [];
  const notes: Note[] = [];
  let transit: string | undefined;

  if (freight) {
    const f = freightLines(freight);
    lines.push(...f.lines);
    notes.push(...f.notes);
    transit = f.transit;
    if (FREIGHT_META.indicative) {
      notes.push({ tone: "info", text: "Freight prices are indicative until we confirm space with the carrier." });
    }
  }
  if (customs) {
    const c = customsLines(customs);
    lines.push(...c.lines);
    notes.push(...c.notes);
  }

  const customsLinesOnly = lines.filter((l) => l.group === "customs");
  const customsRwf = Math.round(customsLinesOnly.reduce((s, l) => s + toRwf(l, usdToRwf), 0));
  const vatRwf = Math.round(
    customsLinesOnly.filter((l) => l.vat).reduce((s, l) => s + toRwf(l, usdToRwf), 0) * TARIFF_META.vatRate,
  );
  const freightUsd = Math.round(lines.filter((l) => l.group === "freight").reduce((s, l) => s + (l.amount ?? 0), 0) * 100) / 100;
  const totalRwf = Math.round(customsRwf + vatRwf + freightUsd * usdToRwf);
  const totalUsd = Math.round((totalRwf / usdToRwf) * 100) / 100;

  return {
    lines,
    notes,
    transit,
    customsRwf,
    vatRwf,
    freightUsd,
    totalRwf,
    totalUsd,
    incomplete: lines.some((l) => l.amount === null),
    usdToRwf,
  };
}
