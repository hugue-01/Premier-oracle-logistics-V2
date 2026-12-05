"use client";

import Form from "next/form";
import { Button } from "@/components/ui/button";
import { Field, Select } from "@/components/ui/fields";
import { PLACES, goodsOptions } from "@/lib/quote/selection";
import { HOW_OPTIONS } from "@/lib/quote/options";

/** Two or three choices that open the price page with everything already filled in. */
export function PriceCard({ className }: { className?: string }) {
  return (
    <Form action="/quote" className={className}>
      <div className="grid gap-3.5 rounded-panel bg-white p-4 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end lg:gap-4 lg:p-5">
        <Field label="Coming from">
          {({ id }) => (
            <Select id={id} name="from">
              {PLACES.map((p) => (
                <option key={p.key} value={p.key}>
                  {p.name}, {p.country}
                </option>
              ))}
            </Select>
          )}
        </Field>
        <Field label="What is it?">
          {({ id }) => (
            <Select id={id} name="goods">
              {goodsOptions("sea-fcl").map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </Select>
          )}
        </Field>
        <Field label="How?" className="hidden lg:block">
          {({ id }) => (
            <Select id={id} name="mode">
              {HOW_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
          )}
        </Field>
        <Button type="submit" size="lg">
          See my price
        </Button>
      </div>
    </Form>
  );
}
