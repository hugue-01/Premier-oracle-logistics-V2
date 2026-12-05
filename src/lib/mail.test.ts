import { afterEach, describe, expect, test, vi } from "vitest";

vi.mock("server-only", () => ({}));
import { sendLeadEmail } from "./mail";

const lead = { subject: "Quote", text: "Hello" };

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("sendLeadEmail", () => {
  test("reports failure in production when email is not set up, so no request is lost silently", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("RESEND_API_KEY", "");
    expect((await sendLeadEmail(lead)).ok).toBe(false);
  });
  test("writes to the log during development", async () => {
    vi.spyOn(console, "info").mockImplementation(() => {});
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("RESEND_API_KEY", "");
    expect(await sendLeadEmail(lead)).toEqual({ ok: true, delivered: false });
  });
  test("reports failure when the mail service cannot be reached", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    for (const k of ["RESEND_API_KEY", "MAIL_FROM", "LEADS_TO"]) vi.stubEnv(k, "x");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    expect((await sendLeadEmail(lead)).ok).toBe(false);
  });
});
