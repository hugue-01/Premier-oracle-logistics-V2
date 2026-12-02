import "server-only";
import { z as zod, type z } from "zod";
import { sendLeadEmail } from "@/lib/mail";
import { TURNSTILE_ERROR, TURNSTILE_FIELD, verifyTurnstile } from "@/lib/turnstile";

export type LeadState =
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors: Record<string, string>; values: Record<string, string> }
  | { status: "sent"; name: string };

/**
 * Validates a lead form, echoes values back on error (React resets forms after an action),
 * drops honeypot submissions silently and sends the notification email.
 * The schema should include `website: z.string().max(0).optional()` as the honeypot.
 */
export async function handleLead<S extends z.ZodType<Record<string, unknown>>>(
  form: FormData,
  schema: S,
  build: (data: z.infer<S>) => { subject: string; lines: [string, string | undefined][]; replyTo?: string; name: string },
): Promise<LeadState> {
  const raw = Object.fromEntries(form);
  const values = Object.fromEntries(
    Object.entries(raw)
      .filter(([k, v]) => typeof v === "string" && k !== "website" && k !== TURNSTILE_FIELD && !k.startsWith("$"))
      .map(([k, v]) => [k, String(v)]),
  );

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
    if (fieldErrors.website) return { status: "sent", name: "" };
    return { status: "error", message: "Check the highlighted fields.", fieldErrors, values };
  }

  if (!(await verifyTurnstile(form))) {
    return { status: "error", message: TURNSTILE_ERROR, fieldErrors: {}, values };
  }

  const { subject, lines, replyTo, name } = build(parsed.data);
  const text = lines.map(([label, value]) => `${label}: ${value?.trim() ? value : "-"}`).join("\n");
  const result = await sendLeadEmail({ subject, text, replyTo });
  if (!result.ok) {
    return {
      status: "error",
      message: "We couldn't send your message. Try again, or contact us on WhatsApp.",
      fieldErrors: {},
      values,
    };
  }
  return { status: "sent", name: name.split(" ")[0] };
}

/** Field rules shared by every lead form. */
export const leadFields = {
  name: zod.string().trim().min(2, "Enter your full name.").max(120),
  email: zod.string().trim().email("Enter an email address like name@company.com."),
  phone: zod.string().trim().regex(/^\+?[\d\s()-]{9,20}$/, "Enter a phone number like +250 788 123 456."),
  optionalPhone: zod
    .string()
    .trim()
    .regex(/^(\+?[\d\s()-]{9,20})?$/, "Enter a phone number like +250 788 123 456.")
    .optional(),
  website: zod.string().max(0).optional(), // honeypot
};
