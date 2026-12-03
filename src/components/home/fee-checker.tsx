"use client";

import Link from "next/link";
import { useState } from "react";
import { estimate, mainFeeItem, type CargoKind, type Declaration } from "@/lib/pricing";
import { CARGO_OPTIONS, DECLARATION_OPTIONS } from "@/lib/pricing/options";
import { money } from "@/lib/format";
import { Field, Select } from "@/components/ui/fields";

/** Compact clearing-fee lookup: two choices, one answer straight from the RWAFFA tariff. */
export function FeeChecker() {
  const [cargo, setCargo] = useState<CargoKind>("general");
  const [declaration, setDeclaration] = useState<Declaration>("import");

  const input = { cargo, declaration, mode: "sea" as const };
  const item = mainFeeItem(input);
  const e = estimate({ customs: input });

  return (
    <div className="grid gap-8 rounded-panel border border-line bg-white p-6 sm:p-8 md:grid-cols-2 md:gap-10">
      <div className="space-y-6">
        <Field label="What are you clearing?">
          {({ id }) => (
            <Select id={id} value={cargo} onChange={(ev) => setCargo(ev.target.value as CargoKind)}>
              {CARGO_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
          )}
        </Field>
        <Field label="Declaration">
          {({ id }) => (
            <Select id={id} value={declaration} onChange={(ev) => setDeclaration(ev.target.value as Declaration)}>
              {DECLARATION_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
          )}
        </Field>
      </div>

      <div className="flex flex-col border-t border-line pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0" aria-live="polite">
        <p className="text-[15px] text-muted">Our clearing fee, category {item.category}</p>
        {item.amount === null ? (
          <p className="font-wide mt-2 text-h3 font-extrabold leading-tight text-navy-800">Set by the regulator</p>
        ) : (
          <>
            <p className="tnum font-wide mt-2 text-h2 font-extrabold leading-none text-navy-800">
              {money(item.amount, item.currency)}
            </p>
            <p className="tnum mt-2 text-[15px] text-muted">
              {money(e.totalRwf, "RWF")} with 18% VAT, per {item.basis.replace("per ", "")}
            </p>
          </>
        )}
        <p className="mt-4 text-small leading-relaxed text-muted">{item.plain}. Duties and taxes are paid separately to the Rwanda Revenue Authority.</p>
        <Link
          href="/quote?mode=customs"
          className="mt-auto pt-6 text-[15px] font-semibold text-navy-800 underline decoration-navy-200 underline-offset-4 hover:decoration-navy-800"
        >
          Add freight, delivery and other services
        </Link>
      </div>
    </div>
  );
}
