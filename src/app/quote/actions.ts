"use server";

import { z } from "zod";
import { sendLeadEmail } from "@/lib/mail";
import { TURNSTILE_ERROR, verifyTurnstile } from "@/lib/turnstile";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(120),
  email: z.string().trim().email("Enter an email address like name@company.com."),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{9,20}$/, "Enter a phone number like +250 788 123 456."),
  company: z.string().trim().max(160).optional(),
  cargo: z.string().trim().min(3, "Describe your cargo, for example “2 pallets of tiles”.").max(500),
  readyDate: z.string().trim().max(20).optional(),
  message: z.string().trim().max(1000).optional(),
  summary: z.string().max(4000),
  website: z.string().max(0).optional(), // honeypot: must stay empty
});

export type QuoteRequestState =
  | { status: "idle" }
  | {
      status: "error";
      message: string;
      fieldErrors: Partial<Record<keyof z.infer<typeof schema>, string>>;
      /** Echoed back so the form keeps what the visitor typed (React resets forms after an action). */
      values: Record<string, string>;
    }
  | { status: "sent"; name: string };

export async function requestQuote(_prev: QuoteRequestState, form: FormData): Promise<QuoteRequestState> {
  const raw = Object.fromEntries(form);
  const values = Object.fromEntries(
    ["name", "company", "email", "phone", "cargo", "readyDate", "message"].map((k) => [k, String(raw[k] ?? "")]),
  );
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      fieldErrors[key] ??= issue.message;
    }
    if (fieldErrors.website) return { status: "sent", name: "" }; // silently drop bots
    return { status: "error", message: "Check the highlighted fields.", fieldErrors, values };
  }

  if (!(await verifyTurnstile(form))) {
    return { status: "error", message: TURNSTILE_ERROR, fieldErrors: {}, values };
  }

  const d = parsed.data;
  const text = [
    `New quote request from the website`,
    ``,
    `Name: ${d.name}`,
    `Company: ${d.company || "-"}`,
    `Email: ${d.email}`,
    `Phone: ${d.phone}`,
    `Cargo: ${d.cargo}`,
    `Ready to ship: ${d.readyDate || "-"}`,
    `Message: ${d.message || "-"}`,
    ``,
    d.summary,
  ].join("\n");

  const result = await sendLeadEmail({ subject: `Quote request: ${d.name}${d.company ? `, ${d.company}` : ""}`, text, replyTo: d.email });
  if (!result.ok) {
    return {
      status: "error",
      message: "We couldn't send your request. Try again, or send it to us on WhatsApp.",
      fieldErrors: {},
      values,
    };
  }
  return { status: "sent", name: d.name.split(" ")[0] };
}
