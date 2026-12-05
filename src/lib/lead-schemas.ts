import { z } from "zod";
import { MAX_MESSAGE } from "@/lib/limits";

const PHONE = /^\+?[\d\s()-]{9,20}$/;
const PHONE_ERROR = "Enter a phone number like +250 788 123 456.";
const MAX_SUMMARY = 4000;

/** Field rules shared by every lead form. */
export const leadFields = {
  name: z.string().trim().min(2, "Enter your name.").max(120),
  email: z.string().trim().email("Enter an email address like name@company.com."),
  phone: z.string().trim().regex(PHONE, PHONE_ERROR),
  optionalPhone: z.string().trim().regex(new RegExp(`${PHONE.source}|^$`), PHONE_ERROR).optional(),
  website: z.string().max(0).optional(), // honeypot
};

/** A typed text whose line breaks count as one character, as in the visitor's browser. */
const typedText = (min: number) =>
  z
    .string()
    .trim()
    .transform((s) => s.replace(/\r\n/g, "\n"))
    .pipe(
      z
        .string()
        .min(min, "Write a few words about what you need.")
        .max(MAX_MESSAGE, `Keep your message under ${MAX_MESSAGE} characters.`),
    );

export const quoteRequestSchema = z.object({
  name: leadFields.name,
  phone: leadFields.phone,
  note: typedText(0).optional(),
  summary: z.string().max(MAX_SUMMARY),
  website: leadFields.website,
});

export const contactSchema = z.object({
  name: leadFields.name,
  phone: leadFields.phone,
  message: typedText(2),
  website: leadFields.website,
});
