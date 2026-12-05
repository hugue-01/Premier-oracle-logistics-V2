"use client";

import { useState } from "react";
import { Field, Input } from "@/components/ui/fields";

/** Name and phone, side by side on desktop. Controlled, so React keeps what was typed when the server returns an error. */
export function ContactPerson({ errors }: { errors: Record<string, string> }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  return (
    <div className="grid gap-[18px] lg:grid-cols-2 lg:gap-3.5">
      <Field label="Your name" error={errors.name}>
        {({ id, describedBy, invalid }) => (
          <Input
            id={id}
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            autoComplete="name"
            required
            aria-describedby={describedBy}
            aria-invalid={invalid}
          />
        )}
      </Field>
      <Field label="Phone or WhatsApp" error={errors.phone}>
        {({ id, describedBy, invalid }) => (
          <Input
            id={id}
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+250 7XX XXX XXX"
            autoComplete="tel"
            required
            aria-describedby={describedBy}
            aria-invalid={invalid}
          />
        )}
      </Field>
    </div>
  );
}
