"use client";

import { useActionState } from "react";
import { CircleCheck } from "lucide-react";
import { sendBooking } from "@/app/book/actions";
import type { LeadState } from "@/lib/leads";
import { BOOKING_SERVICES, LOADS, TIME_WINDOWS } from "@/lib/booking-options";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/fields";
import { whatsappLink } from "@/lib/site";
import { Honeypot } from "./honeypot";
import { Turnstile } from "./turnstile";

/** A numbered form step in a white panel (Stitch layout). */
function Group({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-panel border border-line bg-white p-6 sm:p-7">
      <legend className="sr-only">{title}</legend>
      <p aria-hidden className="mb-5 font-display text-h3 text-navy-800">
        <span className="tnum text-red-600">{n}.</span> {title}
      </p>
      <div className="grid gap-6 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export function BookingForm({ today }: { today: string }) {
  const [state, action, pending] = useActionState<LeadState, FormData>(sendBooking, { status: "idle" });
  const err = state.status === "error" ? state.fieldErrors : {};
  const v = state.status === "error" ? state.values : {};

  if (state.status === "sent") {
    return (
      <div className="rounded-panel border border-line bg-mist p-8" role="status">
        <CircleCheck aria-hidden className="size-8 text-navy-800" />
        <h2 className="mt-4 text-h4">Booking request sent{state.name ? `, ${state.name}` : ""}</h2>
        <p className="mt-2 max-w-[52ch] text-muted">
          We&apos;ll call you to confirm the price, truck or carrier, and pickup time. Your booking is confirmed only
          once we&apos;ve spoken.
        </p>
        <ButtonLink href={whatsappLink("Hello Premier Oracle, I just sent a booking request on your website.")} variant="whatsapp" className="mt-6">
          Follow up on WhatsApp
        </ButtonLink>
      </div>
    );
  }

  return (
    <form key={state.status === "error" ? JSON.stringify(v) : "idle"} action={action} noValidate className="space-y-6">
      <Honeypot />

      <Group n={1} title="Shipment">
        <Field label="Service" className="sm:col-span-2" error={err.service}>
          {({ id, describedBy, invalid }) => (
            <Select id={id} name="service" defaultValue={v.service ?? BOOKING_SERVICES[0]} aria-describedby={describedBy} aria-invalid={invalid}>
              {BOOKING_SERVICES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </Select>
          )}
        </Field>
        <Field label="Pickup from" hint="Town, port, warehouse or supplier" error={err.pickup}>
          {({ id, describedBy, invalid }) => (
            <Input id={id} name="pickup" defaultValue={v.pickup} required placeholder="For example: Dar es Salaam port" aria-describedby={describedBy} aria-invalid={invalid} />
          )}
        </Field>
        <Field label="Deliver to" hint="Address or area" error={err.delivery}>
          {({ id, describedBy, invalid }) => (
            <Input id={id} name="delivery" defaultValue={v.delivery} required placeholder="For example: Kigali, Gikondo" aria-describedby={describedBy} aria-invalid={invalid} />
          )}
        </Field>
        <Field label="Pickup date" error={err.date}>
          {({ id, describedBy, invalid }) => (
            <Input id={id} name="date" type="date" min={today} defaultValue={v.date} required aria-describedby={describedBy} aria-invalid={invalid} />
          )}
        </Field>
        <Field label="Pickup time" error={err.window}>
          {({ id, describedBy, invalid }) => (
            <Select id={id} name="window" defaultValue={v.window ?? "Flexible"} aria-describedby={describedBy} aria-invalid={invalid}>
              {TIME_WINDOWS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </Select>
          )}
        </Field>
      </Group>

      <Group n={2} title="Cargo">
        <Field label="Load" className="sm:col-span-2" error={err.load}>
          {({ id, describedBy, invalid }) => (
            <Select id={id} name="load" defaultValue={v.load ?? "Not sure yet"} aria-describedby={describedBy} aria-invalid={invalid}>
              {LOADS.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </Select>
          )}
        </Field>
        <Field label="Weight in kg (optional)" error={err.weight}>
          {({ id, describedBy, invalid }) => (
            <Input id={id} name="weight" inputMode="decimal" defaultValue={v.weight} aria-describedby={describedBy} aria-invalid={invalid} />
          )}
        </Field>
        <Field label="Volume in CBM (optional)" error={err.volume}>
          {({ id, describedBy, invalid }) => (
            <Input id={id} name="volume" inputMode="decimal" defaultValue={v.volume} aria-describedby={describedBy} aria-invalid={invalid} />
          )}
        </Field>
        <Field label="What are you moving?" className="sm:col-span-2" error={err.cargo}>
          {({ id, describedBy, invalid }) => (
            <Input id={id} name="cargo" defaultValue={v.cargo} required placeholder="For example: 600 cartons of cooking oil" aria-describedby={describedBy} aria-invalid={invalid} />
          )}
        </Field>
        <label className="flex cursor-pointer gap-3 sm:col-span-2">
          <input type="checkbox" name="customs" value="yes" defaultChecked={!!v.customs} className="mt-1 size-[18px] shrink-0 accent-navy-800" />
          <span>
            <span className="block text-[15px] font-semibold text-navy-800">I also need customs clearing</span>
            <span className="block text-small text-muted">Charged at RWAFFA 2026 agent fees.</span>
          </span>
        </label>
        <Field label="Notes (optional)" className="sm:col-span-2">
          {({ id }) => <Textarea id={id} name="notes" defaultValue={v.notes} maxLength={1000} placeholder="Access, loading help, special handling…" />}
        </Field>
      </Group>

      <Group n={3} title="Your details">
        <Field label="Full name" error={err.name}>
          {({ id, describedBy, invalid }) => (
            <Input id={id} name="name" defaultValue={v.name} autoComplete="name" required aria-describedby={describedBy} aria-invalid={invalid} />
          )}
        </Field>
        <Field label="Phone or WhatsApp" hint="Format: +250 7XX XXX XXX" error={err.phone}>
          {({ id, describedBy, invalid }) => (
            <Input id={id} name="phone" type="tel" defaultValue={v.phone} autoComplete="tel" required aria-describedby={describedBy} aria-invalid={invalid} />
          )}
        </Field>
        <Field label="Email (optional)" error={err.email}>
          {({ id, describedBy, invalid }) => (
            <Input id={id} name="email" type="email" defaultValue={v.email} autoComplete="email" aria-describedby={describedBy} aria-invalid={invalid} />
          )}
        </Field>
        <Field label="Company (optional)">
          {({ id }) => <Input id={id} name="company" defaultValue={v.company} autoComplete="organization" />}
        </Field>
      </Group>

      <Turnstile />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Sending your booking…" : "Send booking request"}
        </Button>
        <p className="text-small text-muted">We call to confirm before anything is booked.</p>
      </div>
      {state.status === "error" && (
        <p role="alert" className="text-[15px] font-semibold text-red-700">
          {state.message}
        </p>
      )}
    </form>
  );
}
