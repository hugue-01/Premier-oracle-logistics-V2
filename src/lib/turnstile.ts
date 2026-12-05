import "server-only";

const TIMEOUT_MS = 10_000;
export const TURNSTILE_FIELD = "cf-turnstile-response";

/**
 * Verifies a Cloudflare Turnstile token on the server.
 * When TURNSTILE_SECRET_KEY is not set (local development), verification is skipped.
 */
export async function verifyTurnstile(form: FormData): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  const token = form.get(TURNSTILE_FIELD);
  if (typeof token !== "string" || !token) return false;
  try {
    const body = new FormData();
    body.append("secret", secret);
    body.append("response", token);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (e) {
    console.error("[turnstile] verification request failed", e);
    return false;
  }
}

export const TURNSTILE_ERROR = "We couldn't confirm you're not a bot. Tick the check box and send again.";
