"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { Search } from "lucide-react";
import {
  CATEGORIES,
  CATEGORY_A_NOTES,
  TARIFF_ITEMS,
  type CategoryId,
  type TariffItem,
} from "@/data/tariffs/rwaffa-2026";
import { money } from "@/lib/format";
import { cn } from "@/lib/cn";

const ORDER: CategoryId[] = ["A", "B", "C", "D", "E"];

/** Lowest fee in a category, in RWF where the category has any, for the "From" line on each category button. */
function fromLabel(cat: CategoryId) {
  const items = TARIFF_ITEMS.filter((i) => i.category === cat);
  const priced = items.filter((i) => i.amount !== null);
  if (priced.length === 0) return items[0]?.note ?? "On request";
  const rwf = priced.filter((i) => i.currency === "RWF");
  const pool = rwf.length ? rwf : priced;
  const min = pool.reduce((a, b) => (b.amount! < a.amount! ? b : a));
  return `From ${money(min.amount!, min.currency)}`;
}

function FeeTable({ items, official, caption }: { items: TariffItem[]; official: boolean; caption: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-line text-small text-muted">
            <th scope="col" className="px-5 py-3 font-semibold">Service</th>
            <th scope="col" className="px-5 py-3 font-semibold">Charged</th>
            <th scope="col" className="px-5 py-3 text-right font-semibold">Minimum fee</th>
          </tr>
        </thead>
        <tbody>
          {items.map((i) => (
            <tr key={i.id} className="border-b border-line last:border-b-0">
              <td className="px-5 py-4 align-top">
                <p className="font-semibold text-navy-800">{i.plain}</p>
                {official && <p className="mt-1 max-w-[60ch] text-small leading-snug text-muted">{i.label}</p>}
              </td>
              <td className="whitespace-nowrap px-5 py-4 align-top text-muted">{i.basis}</td>
              <td className="tnum whitespace-nowrap px-5 py-4 text-right align-top font-semibold text-navy-800">
                {i.amount === null ? (
                  <span className="text-muted">{i.note}</span>
                ) : (
                  <>
                    {money(i.amount, i.currency)}
                    <span className="block text-small font-normal text-muted">
                      {i.negotiable ? "negotiable, + VAT" : "+ VAT"}
                    </span>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function OfficialToggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => onChange(!on)}
      className="font-semibold text-navy-800 underline decoration-navy-200 underline-offset-4 hover:decoration-navy-800"
    >
      {on ? "Hide the official wording" : "Show the official wording for each fee"}
    </button>
  );
}

export function CustomsTariff() {
  const [cat, setCat] = useState<CategoryId>("A");
  const [q, setQ] = useState("");
  const [official, setOfficial] = useState(false);
  const query = q.trim().toLowerCase();

  const matches = useMemo(
    () =>
      query
        ? TARIFF_ITEMS.filter((i) =>
            `${i.plain} ${i.label} ${CATEGORIES[i.category].title} ${CATEGORIES[i.category].short}`
              .toLowerCase()
              .includes(query),
          )
        : [],
    [query],
  );

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <p className="text-[15px] text-muted">Pick the kind of cargo, or search all {TARIFF_ITEMS.length} fees.</p>
        <div className="w-full sm:w-80">
          <label htmlFor="tariff-search" className="sr-only">
            Search the clearing fees
          </label>
          <div className="relative">
            <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input
              id="tariff-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Try cement, transit, IM4"
              className="h-11 w-full rounded-control border border-line bg-mist pl-10 pr-3 text-[15px] text-ink placeholder:text-muted focus:border-navy-700 focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {query ? (
        <div className="mt-6" aria-live="polite">
          {matches.length === 0 ? (
            <div className="rounded-panel border border-line bg-mist p-6">
              <p className="font-semibold text-navy-800">No fee matches “{q}”.</p>
              <p className="mt-1 text-muted">
                Try a cargo type or a declaration code such as IM4, T1 or WH7, or{" "}
                <button type="button" onClick={() => setQ("")} className="font-semibold text-navy-800 underline underline-offset-2">
                  clear the search
                </button>
                .
              </p>
            </div>
          ) : (
            <div className="overflow-hidden rounded-panel border border-line">
              <p className="border-b border-line bg-mist px-5 py-4 font-semibold text-navy-800">
                {matches.length} matching {matches.length === 1 ? "fee" : "fees"}
              </p>
              <FeeTable items={matches} official={official} caption={`Clearing fees matching ${q}`} />
              <div className="border-t border-line bg-mist px-5 py-4 text-[15px]">
                <OfficialToggle on={official} onChange={setOfficial} />
              </div>
            </div>
          )}
        </div>
      ) : (
        <Tabs.Root value={cat} onValueChange={(v) => setCat(v as CategoryId)} className="mt-6">
          <Tabs.List aria-label="Customs categories" className="-mx-4 flex gap-3 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:py-0 lg:grid-cols-5">
            {ORDER.map((c) => (
              <Tabs.Trigger
                key={c}
                value={c}
                className={cn(
                  "group w-44 shrink-0 rounded-panel border border-line bg-white p-4 text-left sm:w-auto transition-colors hover:border-navy-800 sm:p-5",
                  "data-[state=active]:border-red-600 data-[state=active]:bg-red-50 data-[state=active]:ring-1 data-[state=active]:ring-red-600",
                )}
              >
                <span className="font-wide block text-h4 font-extrabold leading-none text-navy-800 group-data-[state=active]:text-red-600">
                  {c}
                </span>
                <span className="mt-2 block font-semibold text-navy-800">{CATEGORIES[c].short}</span>
                <span className="tnum mt-1 block text-small text-muted">{fromLabel(c)}</span>
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          {ORDER.map((c) => {
            const items = TARIFF_ITEMS.filter((i) => i.category === c);
            return (
              <Tabs.Content key={c} value={c} className="mt-5 focus-visible:outline-none">
                <div className="overflow-hidden rounded-panel border border-line">
                  <div className="border-b border-line bg-mist px-5 py-4">
                    <h3 className="font-semiwide text-[17px] font-bold text-navy-800">
                      Category {c}: {CATEGORIES[c].title.toLowerCase()}
                    </h3>
                    <p className="mt-0.5 text-[15px] text-muted">{CATEGORIES[c].plain}</p>
                  </div>
                  <FeeTable items={items} official={official} caption={`Category ${c}: ${CATEGORIES[c].title}`} />
                  <div className="space-y-3 border-t border-line bg-mist px-5 py-4 text-[15px]">
                    {c === "A" && (
                      <ul className="list-disc space-y-1 pl-5 text-ink">
                        {CATEGORY_A_NOTES.map((n) => (
                          <li key={n}>{n}</li>
                        ))}
                      </ul>
                    )}
                    <OfficialToggle on={official} onChange={setOfficial} />
                  </div>
                </div>
              </Tabs.Content>
            );
          })}
        </Tabs.Root>
      )}

      <p className="mt-6 max-w-[68ch] text-[15px] text-muted">
        These are the agent fees for clearing your goods. Customs duties and taxes are separate and set by the Rwanda
        Revenue Authority.{" "}
        <Link href="/quote?mode=customs" className="font-semibold text-navy-800 underline underline-offset-2">
          Work out your clearing fee
        </Link>
        .
      </p>
    </div>
  );
}
