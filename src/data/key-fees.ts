import { tariffItem } from "@/data/tariffs/rwaffa-2026";
import { money } from "@/lib/format";
import type { PriceRow } from "@/components/ui/lists";

export const fee = (id: string) => {
  const { amount, currency } = tariffItem(id);
  return amount === null ? "To confirm" : money(amount, currency);
};

/** The three clearing fees people ask about most, always read from the tariff itself. */
export const KEY_FEES: PriceRow[] = [
  { label: "Food and fertilizers", value: fee("a-basic-goods"), note: "per declaration" },
  { label: "General cargo", value: fee("b-im4-wh7-t1"), note: "per declaration" },
  { label: "Motorcycles", value: `from ${fee("e-moto-container")}`, note: "each" },
];
