import { money } from "@/lib/format";
import type { Estimate } from "./types";

/** The total to show people. A fee that is still unknown never counts as zero. */
export function totalText(e: Estimate) {
  if (!e.incomplete) return money(e.totalRwf, "RWF");
  return e.totalRwf ? `from ${money(e.totalRwf, "RWF")}` : "To confirm";
}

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
    `Estimated total: ${totalText(e)}${e.incomplete ? "" : ` (about ${money(e.totalUsd, "USD", { whole: true })})`}`,
    e.transit ? `Transit: ${e.transit}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}
