"use client";

import { useState } from "react";
import { Check, Field, Select } from "@/components/ui/fields";
import { PriceList } from "@/components/ui/lists";
import { CATEGORIES, CATEGORY_A_NOTES, TARIFF_ITEMS, type CategoryId, type TariffItem } from "@/data/tariffs/rwaffa-2026";
import { cn } from "@/lib/cn";
import { money } from "@/lib/format";

const ORDER = Object.keys(CATEGORIES) as CategoryId[];
const itemsIn = (c: CategoryId) => TARIFF_ITEMS.filter((i) => i.category === c);
const price = (i: TariffItem) => (i.amount === null ? "To confirm" : money(i.amount, i.currency));

/** Lowest fee in a category, in RWF where the category has any. */
function fromPrice(c: CategoryId) {
  const priced = itemsIn(c).filter((i) => i.amount !== null);
  if (!priced.length) return "set by regulator";
  const rwf = priced.filter((i) => i.currency === "RWF");
  const pool = rwf.length ? rwf : priced;
  return `from ${price(pool.reduce((a, b) => (b.amount! < a.amount! ? b : a)))}`;
}

export function CustomsFees() {
  const [category, setCategory] = useState<CategoryId>("A");
  const [official, setOfficial] = useState(false);
  const rows = itemsIn(category).map((i) => ({
    label: official ? i.label : i.plain,
    value: price(i),
    note: i.negotiable ? `${i.basis}, negotiable` : i.basis,
  }));
  const half = Math.ceil(rows.length / 2);

  return (
    <>
      <Field label="Kind of cargo" className="lg:hidden">
        {({ id }) => (
          <Select id={id} value={category} onChange={(e) => setCategory(e.target.value as CategoryId)}>
            {ORDER.map((c) => (
              <option key={c} value={c}>
                {CATEGORIES[c].short}
              </option>
            ))}
          </Select>
        )}
      </Field>
      <div role="group" aria-label="Kind of cargo" className="hidden grid-cols-5 gap-3 lg:grid">
        {ORDER.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={c === category}
            onClick={() => setCategory(c)}
            className={cn(
              "min-h-[84px] rounded-panel border px-4 py-3 text-left transition-colors",
              c === category ? "border-navy-800 bg-navy-800 text-white" : "border-edge text-navy-800 hover:border-navy-800",
            )}
          >
            <strong className="block">{CATEGORIES[c].short}</strong>
            <span className={cn("text-[15px]", c === category ? "text-[#c9d4ec]" : "text-muted")}>{fromPrice(c)}</span>
          </button>
        ))}
      </div>
      <p className="mt-4 text-muted lg:mt-6">{CATEGORIES[category].plain}.</p>
      <div className="mt-2 grid gap-x-16 lg:grid-cols-2" aria-live="polite">
        <PriceList rows={rows.slice(0, half)} />
        <PriceList rows={rows.slice(half)} />
      </div>
      {category === "A" && (
        <ul className="mt-5 grid list-disc gap-1.5 pl-5 text-[15px] text-muted">
          {CATEGORY_A_NOTES.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      )}
      <div className="mt-4">
        <Check checked={official} onChange={setOfficial} label="Show the official RWAFFA wording" />
      </div>
    </>
  );
}
