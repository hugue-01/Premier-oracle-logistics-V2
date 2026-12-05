"use client";

import { Choices, Field, Select } from "@/components/ui/fields";
import { PriceList } from "@/components/ui/lists";
import { FREIGHT_META } from "@/data/freight-rates";
import type { FreightHow } from "@/lib/quote/places";
import { freightRows } from "@/lib/quote/rate-rows";
import type { Size } from "@/lib/quote/selection";
import { useState } from "react";

const HOW: { value: FreightHow; label: string }[] = [
  { value: "sea-fcl", label: "Sea, full container" },
  { value: "sea-lcl", label: "Sea, shared container" },
  { value: "air", label: "Air" },
  { value: "road", label: "Road" },
];

const SIZES: { value: Size; label: string }[] = [
  { value: "20", label: "20 foot" },
  { value: "40", label: "40 foot" },
];
const TRUCK_SIZES: { value: Size; label: string }[] = [...SIZES, { value: "shared", label: "Shared" }];

/** How each price is worked out. */
const RULES: Record<FreightHow, string> = {
  "sea-fcl": "Port to port, per container. Your full price adds the truck to Kigali.",
  "sea-lcl": `Charged on volume or weight, whichever is greater. 1 tonne counts as ${FREIGHT_META.lclTonnePerCbm} CBM.`,
  air: `Charged on real or volume weight, whichever is greater. 1 CBM counts as ${FREIGHT_META.airVolumetricKgPerCbm} kg.`,
  road: "Whole trucks, or shared space charged per CBM.",
};

export function FreightPrices({ how, onHowChange }: { how: FreightHow; onHowChange: (how: FreightHow) => void }) {
  const [size, setSize] = useState<Size>("20");
  const shownSize = how !== "road" && size === "shared" ? "20" : size;
  const rows = freightRows(how, shownSize);
  const half = Math.ceil(rows.length / 2);
  const hasSize = how === "sea-fcl" || how === "road";
  return (
    <>
      <div className="grid gap-x-16 gap-y-[18px] lg:grid-cols-2">
        <Field label="How?">
          {({ id }) => (
            <Select id={id} value={how} onChange={(e) => onHowChange(e.target.value as FreightHow)}>
              {HOW.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
          )}
        </Field>
        {hasSize && (
          <Choices
            name="rate-size"
            legend={how === "road" ? "Truck size" : "Container size"}
            value={shownSize}
            onChange={setSize}
            options={how === "road" ? TRUCK_SIZES : SIZES}
            columns={how === "road" ? 3 : 2}
          />
        )}
      </div>
      <div className="mt-2 grid gap-x-16 lg:mt-6 lg:grid-cols-2" aria-live="polite">
        <PriceList rows={rows.slice(0, half)} />
        <PriceList rows={rows.slice(half)} />
      </div>
      <p className="mt-5 text-[15px] text-muted">{RULES[how]}</p>
    </>
  );
}
