import { money } from "@/lib/format";
import type { Estimate } from "./types";

/** Plain-text version of an estimate, for WhatsApp messages and emails. */
export function summarize(e: Estimate, title: string) {
  const rows = e.lines.map((l) => {
    const amount = l.amount === null ? "to confirm" : money(l.amount, l.currency);
    const qty = l.quantity !== 1 ? ` (${l.quantity} × ${l.unit})` : "";
    return `- ${l.label}${qty}: ${amount}`;
  });
  return [
    title,
    ...rows,
    e.vatRwf ? `- VAT 18% on clearing fees: ${money(e.vatRwf, "RWF")}` : null,
    `Estimated total: ${money(e.totalRwf, "RWF")} (about ${money(e.totalUsd, "USD", { whole: true })})`,
    e.transit ? `Transit: ${e.transit}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}
