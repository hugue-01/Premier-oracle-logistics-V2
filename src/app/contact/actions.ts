"use server";

import { handleLead, type LeadState } from "@/lib/leads";
import { contactSchema } from "@/lib/lead-schemas";

export async function sendContact(_prev: LeadState, form: FormData): Promise<LeadState> {
  return handleLead(form, contactSchema, (d) => ({
    subject: `Website message: ${d.name}`,
    name: d.name,
    lines: [
      ["Name", d.name],
      ["Phone or WhatsApp", d.phone],
      ["Message", d.message],
    ],
  }));
}
