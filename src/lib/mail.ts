import "server-only";

/**
 * Sends an internal notification email through Resend's HTTP API.
 * Needs RESEND_API_KEY, MAIL_FROM and LEADS_TO in the environment (see .env.example).
 * Without them (local development) the message is written to the server log instead.
 */
export async function sendLeadEmail({ subject, text, replyTo }: { subject: string; text: string; replyTo?: string }) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;
  const to = process.env.LEADS_TO;

  if (!key || !from || !to) {
    console.info(`[lead email, not sent: mail is not configured]\nSubject: ${subject}\n${text}`);
    return { ok: true as const, delivered: false };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: to.split(",").map((s) => s.trim()), subject, text, reply_to: replyTo }),
  });
  if (!res.ok) {
    console.error(`[lead email failed] ${res.status} ${await res.text().catch(() => "")}`);
    return { ok: false as const, delivered: false };
  }
  return { ok: true as const, delivered: true };
}
