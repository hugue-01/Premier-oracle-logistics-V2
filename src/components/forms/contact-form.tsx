"use client";

import { useActionState, useState } from "react";
import { CircleCheck } from "lucide-react";
import { sendContact } from "@/app/contact/actions";
import { SUBJECTS } from "@/lib/contact-subjects";
import type { LeadState } from "@/lib/leads";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/fields";
import { Honeypot } from "./honeypot";
import { Turnstile } from "./turnstile";

const MAX = 500;

/** Own component so the counter remounts with the form and starts from the echoed message length. */
function MessageField({ defaultValue, error }: { defaultValue?: string; error?: string }) {
  const [count, setCount] = useState(defaultValue?.length ?? 0);
  return (
    <Field label="Message" className="sm:col-span-2" error={error} hint={<span className="tnum">{count}/{MAX} characters</span>}>
      {({ id, describedBy, invalid }) => (
        <Textarea
          id={id}
          name="message"
          defaultValue={defaultValue}
          maxLength={MAX}
          required
          onChange={(e) => setCount(e.target.value.length)}
          aria-describedby={describedBy}
          aria-invalid={invalid}
        />
      )}
    </Field>
  );
}

export function ContactForm({ defaultSubject }: { defaultSubject?: string }) {
  const [state, action, pending] = useActionState<LeadState, FormData>(sendContact, { status: "idle" });
  const err = state.status === "error" ? state.fieldErrors : {};
  const v = state.status === "error" ? state.values : {};

  if (state.status === "sent") {
    return (
      <div className="rounded-panel border border-line bg-mist p-8" role="status">
        <CircleCheck aria-hidden className="size-8 text-navy-800" />
        <h3 className="mt-4 text-h4">Message sent{state.name ? `, ${state.name}` : ""}</h3>
        <p className="mt-2 max-w-[52ch] text-muted">We&apos;ll reply by email or phone. For anything urgent, call or message us on WhatsApp.</p>
      </div>
    );
  }

  return (
    <form key={state.status === "error" ? JSON.stringify(v) : "idle"} action={action} noValidate className="grid gap-6 sm:grid-cols-2">
      <Honeypot />
      <Field label="Full name" error={err.name}>
        {({ id, describedBy, invalid }) => (
          <Input id={id} name="name" defaultValue={v.name} autoComplete="name" required aria-describedby={describedBy} aria-invalid={invalid} />
        )}
      </Field>
      <Field label="Email" error={err.email}>
        {({ id, describedBy, invalid }) => (
          <Input id={id} name="email" type="email" defaultValue={v.email} autoComplete="email" required aria-describedby={describedBy} aria-invalid={invalid} />
        )}
      </Field>
      <Field label="Phone (optional)" hint="Format: +250 7XX XXX XXX" error={err.phone}>
        {({ id, describedBy, invalid }) => (
          <Input id={id} name="phone" type="tel" defaultValue={v.phone} autoComplete="tel" aria-describedby={describedBy} aria-invalid={invalid} />
        )}
      </Field>
      <Field label="What is it about?" error={err.subject}>
        {({ id, describedBy, invalid }) => (
          <Select id={id} name="subject" defaultValue={v.subject ?? defaultSubject ?? SUBJECTS[0]} aria-describedby={describedBy} aria-invalid={invalid}>
            {SUBJECTS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </Select>
        )}
      </Field>
      <MessageField defaultValue={v.message} error={err.message} />
      <Turnstile className="sm:col-span-2" />
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Sending your message…" : "Send message"}
        </Button>
      </div>
      {state.status === "error" && (
        <p role="alert" className="text-[15px] font-semibold text-red-700 sm:col-span-2">
          {state.message}
        </p>
      )}
    </form>
  );
}
