"use client";

import { Check, Choices, Field, NumberInput, Select } from "@/components/ui/fields";
import type { CargoKind, Declaration } from "@/lib/pricing";
import { DECLARATION_OPTIONS } from "@/lib/pricing/options";
import { DELIVERY_OPTIONS, HOW_OPTIONS } from "@/lib/quote/options";
import { count, goodsOptions, hasClearing, isMotorcycle, laneOptions, switchHow, type Delivery, type Shipment, type Size } from "@/lib/quote/selection";

type Props = { value: Shipment; onChange: (s: Shipment) => void };

const CONTAINER_SIZES: { value: Size; label: string }[] = [
  { value: "20", label: "20 foot" },
  { value: "40", label: "40 foot" },
];
const TRUCK_SIZES: { value: Size; label: string }[] = [...CONTAINER_SIZES, { value: "shared", label: "Shared" }];

/** Size and number of containers or trucks, or the volume and weight of smaller loads. */
function LoadFields({ value: s, onChange }: Props) {
  const set = (patch: Partial<Shipment>) => onChange({ ...s, ...patch });
  if (s.how === "customs") return null;
  const byVolume = s.how === "sea-lcl" || s.how === "air";
  const isRoad = s.how === "road";
  return (
    <>
      {!byVolume && (
        <div className={s.size === "shared" ? undefined : "grid grid-cols-[1fr_88px] items-end gap-3"}>
          <Choices
            name="size"
            legend={isRoad ? "Truck size" : "Container size"}
            value={s.size}
            options={isRoad ? TRUCK_SIZES : CONTAINER_SIZES}
            columns={isRoad ? 3 : 2}
            onChange={(size) => set({ size })}
          />
          {s.size !== "shared" && (
            <Field label="How many?">
              {({ id }) => <NumberInput id={id} min={1} value={s.quantity} onChange={(n) => set({ quantity: count(n) })} />}
            </Field>
          )}
        </div>
      )}
      {(byVolume || s.size === "shared") && (
        <div className={byVolume ? "grid grid-cols-2 gap-3" : undefined}>
          {byVolume && (
            <Field label="Total weight">
              {({ id }) => <NumberInput id={id} value={s.weightKg} suffix="kg" onChange={(weightKg) => set({ weightKg })} />}
            </Field>
          )}
          <Field label="Volume">
            {({ id }) => <NumberInput id={id} value={s.cbm} step={0.1} suffix="CBM" onChange={(cbm) => set({ cbm })} />}
          </Field>
        </div>
      )}
      {s.how === "air" && s.cargo === "general" && (
        <Check
          checked={s.lowValue}
          onChange={(lowValue) => set({ lowValue })}
          label="Worth less than USD 2,000"
          hint="Small air cargo has a lower clearing fee."
        />
      )}
    </>
  );
}

export function ShipmentFields({ value: s, onChange }: Props) {
  const set = (patch: Partial<Shipment>) => onChange({ ...s, ...patch });
  const isCustoms = s.how === "customs";
  return (
    <>
      {!isCustoms && (
        <Field label="Coming from">
          {({ id }) => (
            <Select id={id} value={s.laneId} onChange={(e) => set({ laneId: e.target.value })}>
              {laneOptions(s.how).map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label}
                </option>
              ))}
            </Select>
          )}
        </Field>
      )}
      <Field label="What is it?">
        {({ id }) => (
          <Select id={id} value={s.cargo} onChange={(e) => set({ cargo: e.target.value as CargoKind })}>
            {goodsOptions(s.how).map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </Select>
        )}
      </Field>
      {isMotorcycle(s.cargo) && (
        <Field label="How many motorcycles?">
          {({ id }) => <NumberInput id={id} min={1} value={s.motorcycles} onChange={(n) => set({ motorcycles: count(n) })} />}
        </Field>
      )}
      <Choices name="how" legend="How?" value={s.how} options={HOW_OPTIONS} onChange={(how) => onChange(switchHow(s, how))} />
      {isCustoms && (
        <Field label="Declaration">
          {({ id }) => (
            <Select id={id} value={s.declaration} onChange={(e) => set({ declaration: e.target.value as Declaration })}>
              {DECLARATION_OPTIONS.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label}
                </option>
              ))}
            </Select>
          )}
        </Field>
      )}
      <LoadFields value={s} onChange={onChange} />
    </>
  );
}

/** Services on top of freight and clearing. Phones show them with the price, desktop with the shipment. */
export function ExtraFields({ value: s, onChange, className }: Props & { className?: string }) {
  const set = (patch: Partial<Shipment>) => onChange({ ...s, ...patch });
  if (!hasClearing(s)) return null;
  return (
    <div className={className}>
      <Field label="Delivery or off-loading">
        {({ id }) => (
          <Select id={id} value={s.delivery} onChange={(e) => set({ delivery: e.target.value as Delivery })}>
            {DELIVERY_OPTIONS.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </Select>
        )}
      </Field>
      <Check
        checked={s.handover}
        onChange={(handover) => set({ handover })}
        label="Document handover (laisser-suivre)"
        hint="When documents are handed over to move the cargo on."
      />
    </div>
  );
}
