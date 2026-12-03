"use client";

import { useState } from "react";
import { estimate, mainFeeItem, type CargoKind, type Declaration } from "@/lib/pricing";
import { CARGO_OPTIONS, DECLARATION_OPTIONS } from "@/lib/pricing/options";
import { money } from "@/lib/format";
import { Field, Select } from "@/components/ui/fields";
import { ButtonLink } from "@/components/ui/button";

/** Compact clearing-fee lookup: two choices on top, the official fee and next step underneath (Stitch layout). */
export function FeeChecker() {
  const [cargo, setCargo] = useState<CargoKind>("general");
  const [declaration, setDeclaration] = useState<Declaration>("import");

  const input = { cargo, declaration, mode: "sea" as const };
  const item = mainFeeItem(input);
  const e = estimate({ customs: input });

  return (
    <div className="rounded-panel border border-line bg-white p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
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

      <div className="mt-6 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-end sm:justify-between" aria-live="polite">
        <div>
          <p className="text-[14px] text-muted">Published clearing agency fee, category {item.category}</p>
          {item.amount === null ? (
            <p className="mt-1 font-display text-h3 text-navy-800">Set by the regulator</p>
          ) : (
            <p className="tnum mt-1 font-display text-h3 text-navy-800">
              {money(item.amount, item.currency)}
              <span className="ml-2 font-sans text-[15px] text-muted">
                {money(e.totalRwf, "RWF")} with 18% VAT, per {item.basis.replace("per ", "")}
              </span>
            </p>
          )}
          <p className="mt-2 max-w-[46ch] text-[14px] leading-relaxed text-muted">
            {item.plain}. Duties and taxes are paid separately to the Rwanda Revenue Authority.
          </p>
        </div>
        <ButtonLink href="/quote?mode=customs" className="shrink-0">
          Get an instant quote
        </ButtonLink>
      </div>
    </div>
  );
}
