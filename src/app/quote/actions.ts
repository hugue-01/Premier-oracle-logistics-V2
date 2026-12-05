"use server";

import { handleLead, type LeadState } from "@/lib/leads";
import { quoteRequestSchema } from "@/lib/lead-schemas";

export async function requestQuote(_prev: LeadState, form: FormData): Promise<LeadState> {
  return handleLead(form, quoteRequestSchema, (d) => ({
    subject: `Quote request: ${d.name}`,
    name: d.name,
    lines: [
      ["Name", d.name],
      ["Phone or WhatsApp", d.phone],
      ["Note", d.note],
      ["Estimate sent by the visitor (check the price before confirming)", `\n${d.summary}`],
    ],
  }));
}
