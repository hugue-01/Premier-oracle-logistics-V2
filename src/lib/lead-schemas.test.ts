import { describe, expect, test } from "vitest";
import { contactSchema, quoteRequestSchema } from "./lead-schemas";

const person = { name: "Aline Uwase", phone: "+250 788 123 456" };

describe("quoteRequestSchema", () => {
  test("needs only a name and a phone number next to the estimate", () => {
    expect(quoteRequestSchema.safeParse({ ...person, summary: "Estimate" }).success).toBe(true);
  });
  test.each(["", "12345", "call me", "+250788123456; DROP"])("rejects the phone number %j", (phone) => {
    expect(quoteRequestSchema.safeParse({ ...person, phone, summary: "x" }).success).toBe(false);
  });
  test("rejects an empty name and an oversized estimate", () => {
    expect(quoteRequestSchema.safeParse({ ...person, name: " ", summary: "x" }).success).toBe(false);
    expect(quoteRequestSchema.safeParse({ ...person, summary: "x".repeat(4001) }).success).toBe(false);
  });
  test("flags submissions that fill in the hidden spam field", () => {
    const r = quoteRequestSchema.safeParse({ ...person, summary: "x", website: "http://spam" });
    expect(r.error?.issues[0].path).toEqual(["website"]);
  });
});

describe("contactSchema", () => {
  test("accepts a short message without an email or subject", () => {
    expect(contactSchema.safeParse({ ...person, message: "Call me" }).success).toBe(true);
  });
  test("counts a line break as one character, like the visitor's browser does", () => {
    expect(contactSchema.safeParse({ ...person, message: "x\r\n".repeat(249) + "x" }).success).toBe(true);
  });
  test("rejects an empty or very long message", () => {
    expect(contactSchema.safeParse({ ...person, message: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...person, message: "x".repeat(501) }).success).toBe(false);
  });
});

describe("the optional note on a price request", () => {
  const request = { ...person, summary: "x" };
  test("may be left out or empty", () => {
    expect(quoteRequestSchema.safeParse(request).success).toBe(true);
    expect(quoteRequestSchema.safeParse({ ...request, note: "" }).success).toBe(true);
  });
  test("has the same limit as a contact message", () => {
    expect(quoteRequestSchema.safeParse({ ...request, note: "x\r\n".repeat(249) + "x" }).success).toBe(true);
    expect(quoteRequestSchema.safeParse({ ...request, note: "x".repeat(501) }).success).toBe(false);
  });
});
