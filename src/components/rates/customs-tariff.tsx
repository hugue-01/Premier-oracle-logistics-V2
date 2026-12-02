"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { CATEGORIES, CATEGORY_A_NOTES, TARIFF_ITEMS, type CategoryId } from "@/data/tariffs/rwaffa-2026";
import { Table, Td, Th } from "@/components/ui/table";
import { money } from "@/lib/format";

const ORDER: CategoryId[] = ["A", "B", "C", "D", "E"];

export function CustomsTariff() {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();

  const groups = useMemo(
    () =>
      ORDER.map((cat) => ({
        cat,
        items: TARIFF_ITEMS.filter(
          (i) =>
            i.category === cat &&
            (!query || `${i.plain} ${i.label} ${CATEGORIES[cat].title}`.toLowerCase().includes(query)),
        ),
      })).filter((g) => g.items.length > 0),
    [query],
  );
  const count = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
      <aside className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <label htmlFor="tariff-search" className="text-[15px] font-semibold text-navy-800">
            Find a fee
          </label>
          <div className="relative mt-2">
            <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input
              id="tariff-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Try cement, transit, IM4, motorcycle"
              className="h-12 w-full rounded-control border border-line bg-mist pl-10 pr-3 text-[15px] text-ink placeholder:text-muted focus:border-navy-700 focus:bg-white focus:outline-none"
            />
          </div>
          <p className="mt-2 text-small text-muted" aria-live="polite">
            {query ? `${count} matching ${count === 1 ? "fee" : "fees"}` : `${TARIFF_ITEMS.length} fees in 5 categories`}
          </p>

          <nav aria-label="Tariff categories" className="mt-8 hidden lg:block">
            <ul className="space-y-1 border-l border-line">
              {ORDER.map((cat) => (
                <li key={cat}>
                  <a
                    href={`#cat-${cat}`}
                    className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-[15px] text-muted hover:border-navy-800 hover:text-navy-800"
                  >
                    <span className="tnum mr-2 font-semibold text-navy-800">{cat}</span>
                    {CATEGORIES[cat].plain}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </aside>

      <div className="min-w-0 space-y-14 lg:col-span-8">
        {groups.length === 0 && (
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
        )}

        {groups.map(({ cat, items }) => (
          <section key={cat} id={`cat-${cat}`} aria-labelledby={`cat-${cat}-title`}>
            <div className="mb-5 flex items-baseline gap-4">
              <span className="font-wide text-h3 font-extrabold leading-none text-red-600">{cat}</span>
              <div>
                <h2 id={`cat-${cat}-title`} className="font-semiwide text-h4 font-bold">
                  {CATEGORIES[cat].title}
                </h2>
                <p className="text-[15px] text-muted">{CATEGORIES[cat].plain}</p>
              </div>
            </div>
            <Table caption={`Category ${cat}: ${CATEGORIES[cat].title}`}>
              <thead>
                <tr>
                  <Th>Service</Th>
                  <Th>Charged</Th>
                  <Th numeric>Minimum fee</Th>
                </tr>
              </thead>
              <tbody>
                {items.map((i) => (
                  <tr key={i.id}>
                    <Td>
                      <p className="font-semibold text-navy-800">{i.plain}</p>
                      <p className="mt-1 max-w-[52ch] text-small leading-snug text-muted">{i.label}</p>
                    </Td>
                    <Td className="whitespace-nowrap text-muted">{i.basis}</Td>
                    <Td numeric>
                      {i.amount === null ? (
                        <span className="font-semibold text-muted">{i.note}</span>
                      ) : (
                        <>
                          {money(i.amount, i.currency)}
                          <span className="block text-small font-normal text-muted">
                            {i.negotiable ? "negotiable, + VAT" : "+ VAT"}
                          </span>
                        </>
                      )}
                    </Td>
                  </tr>
                ))}
              </tbody>
            </Table>

            {cat === "A" && (
              <div className="mt-6 border-l-2 border-red-600 bg-mist px-5 py-4">
                <p className="font-semibold text-navy-800">Rules for category A</p>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] text-ink">
                  {CATEGORY_A_NOTES.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        ))}

        <p className="text-[15px] text-muted">
          These are the agent fees for clearing your goods. Customs duties and taxes are separate and set by the Rwanda
          Revenue Authority.{" "}
          <Link href="/quote?mode=customs" className="font-semibold text-navy-800 underline underline-offset-2">
            Work out your clearing fee
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
