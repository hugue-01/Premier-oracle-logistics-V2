"use client";

import { useActionState, useState } from "react";
import { CircleCheck } from "lucide-react";
import { sendContact } from "@/app/contact/actions";
import { Button } from "@/components/ui/button";
import { Field, Textarea } from "@/components/ui/fields";
import { MAX_MESSAGE } from "@/lib/limits";
import type { LeadState } from "@/lib/leads";
import { ContactPerson } from "./contact-person";
import { Honeypot } from "./honeypot";
import { Turnstile } from "./turnstile";

export function ContactForm() {
  const [state, action, pending] = useActionState<LeadState, FormData>(sendContact, { status: "idle" });
  const [message, setMessage] = useState("");
  const errors = state.status === "error" ? state.fieldErrors : {};

  if (state.status === "sent") {
    return (
      <div role="status">
        <CircleCheck aria-hidden className="size-8 text-navy-800" />
        <h3 className="mt-3 text-[22px]">Message sent{state.name ? `, ${state.name}` : ""}</h3>
        <p className="mt-2 text-muted">We&apos;ll reply by phone or WhatsApp.</p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="grid gap-[18px]">
      <Honeypot />
      <ContactPerson errors={errors} />
      <Field label="Message" error={errors.message}>
        {({ id, describedBy, invalid }) => (
          <Textarea
            id={id}
            name="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="How can we help?"
            maxLength={MAX_MESSAGE}
            required
            aria-describedby={describedBy}
            aria-invalid={invalid}
          />
        )}
      </Field>
      <Turnstile resetOn={state} />
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </Button>
      {state.status === "error" && (
        <p role="alert" className="text-[15px] font-semibold text-red-700">
          {state.message}
        </p>
      )}
    </form>
  );
}
