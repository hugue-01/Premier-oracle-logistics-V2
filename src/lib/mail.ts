import "server-only";

const TIMEOUT_MS = 10_000;

/**
 * Sends an internal notification email through Resend's HTTP API.
 * Needs RESEND_API_KEY, MAIL_FROM and LEADS_TO in the environment (see .env.example).
 * Without them, development writes the message to the server log and production reports a failure.
 */
export async function sendLeadEmail({ subject, text, replyTo }: { subject: string; text: string; replyTo?: string }) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;
  const to = process.env.LEADS_TO;

  if (!key || !from || !to) {
    // Never tell a visitor "sent" when nobody will receive it.
    if (process.env.NODE_ENV === "production") {
      console.error("[lead email failed] mail is not configured");
      return { ok: false as const, delivered: false };
    }
    console.info(`[lead email, not sent: mail is not configured]\nSubject: ${subject}\n${text}`);
    return { ok: true as const, delivered: false };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: to.split(",").map((s) => s.trim()), subject, text, reply_to: replyTo }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  }).catch((e: unknown) => e);
  if (!(res instanceof Response) || !res.ok) {
    console.error("[lead email failed]", res instanceof Response ? res.status : res);
    return { ok: false as const, delivered: false };
  }
  return { ok: true as const, delivered: true };
}
