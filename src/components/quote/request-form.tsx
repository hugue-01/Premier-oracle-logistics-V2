"use client";

import { useActionState } from "react";
import { CircleCheck } from "lucide-react";
import { requestQuote, type QuoteRequestState } from "@/app/quote/actions";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/fields";
import { whatsappLink } from "@/lib/site";
import { Turnstile } from "@/components/forms/turnstile";

export function RequestForm({ summary }: { summary: string }) {
  const [state, action, pending] = useActionState<QuoteRequestState, FormData>(requestQuote, { status: "idle" });
  const err = state.status === "error" ? state.fieldErrors : {};
  const v = state.status === "error" ? state.values : {};

  if (state.status === "sent") {
    return (
      <div className="rounded-panel border border-line bg-mist p-8" role="status">
        <CircleCheck aria-hidden className="size-8 text-navy-800" />
        <h3 className="mt-4 text-h4">Quote request sent{state.name ? `, ${state.name}` : ""}</h3>
        <p className="mt-2 max-w-[52ch] text-muted">
          Our team will check carrier space and reply by email or WhatsApp with a confirmed price. Keep your estimate
          handy if you call us.
        </p>
        <ButtonLink href="/" variant="secondary" className="mt-6">
          Back to the home page
        </ButtonLink>
      </div>
    );
  }

  return (
    <form key={state.status === "error" ? JSON.stringify(v) : "idle"} action={action} noValidate className="grid gap-6 sm:grid-cols-2">
      <input type="hidden" name="summary" value={summary} />
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Field label="Full name" error={err.name}>
        {({ id, describedBy, invalid }) => (
          <Input id={id} name="name" defaultValue={v.name} autoComplete="name" required aria-describedby={describedBy} aria-invalid={invalid} />
        )}
      </Field>
      <Field label="Company (optional)">
        {({ id }) => <Input id={id} name="company" defaultValue={v.company} autoComplete="organization" />}
      </Field>
      <Field label="Email" error={err.email}>
        {({ id, describedBy, invalid }) => (
          <Input id={id} name="email" defaultValue={v.email} type="email" autoComplete="email" required aria-describedby={describedBy} aria-invalid={invalid} />
        )}
      </Field>
      <Field label="Phone or WhatsApp" hint="Format: +250 7XX XXX XXX" error={err.phone}>
        {({ id, describedBy, invalid }) => (
          <Input id={id} name="phone" defaultValue={v.phone} type="tel" autoComplete="tel" required aria-describedby={describedBy} aria-invalid={invalid} />
        )}
      </Field>
      <Field label="What are you shipping?" error={err.cargo} className="sm:col-span-2">
        {({ id, describedBy, invalid }) => (
          <Input id={id} name="cargo" defaultValue={v.cargo} required placeholder="For example: 1 × 40' of ceramic tiles, 18 tonnes" aria-describedby={describedBy} aria-invalid={invalid} />
        )}
      </Field>
      <Field label="Ready to ship (optional)">
        {({ id }) => <Input id={id} name="readyDate" defaultValue={v.readyDate} type="date" />}
      </Field>
      <Field label="Anything else we should know? (optional)" className="sm:col-span-2">
        {({ id }) => <Textarea id={id} name="message" defaultValue={v.message} maxLength={1000} />}
      </Field>

      <Turnstile className="sm:col-span-2" />
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Sending your request…" : "Send quote request"}
        </Button>
        <p className="text-small text-muted">Your estimate is attached to the request automatically.</p>
      </div>
      {state.status === "error" && (
        <p role="alert" className="text-[15px] font-semibold text-red-700 sm:col-span-2">
          {state.message}{" "}
          {!Object.keys(err).length && (
            <a href={whatsappLink(summary)} className="underline underline-offset-2">
              Send it on WhatsApp
            </a>
          )}
        </p>
      )}
    </form>
  );
}
