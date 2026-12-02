"use server";

import { z } from "zod";
import { handleLead, leadFields, type LeadState } from "@/lib/leads";
import { SUBJECTS } from "@/lib/contact-subjects";

const schema = z.object({
  name: leadFields.name,
  email: leadFields.email,
  phone: leadFields.optionalPhone,
  subject: z.enum(SUBJECTS, { message: "Choose what your message is about." }),
  message: z.string().trim().min(10, "Write a few words about what you need.").max(500, "Keep your message under 500 characters."),
  website: leadFields.website,
});

export async function sendContact(_prev: LeadState, form: FormData): Promise<LeadState> {
  return handleLead(form, schema, (d) => ({
    subject: `Website message about ${d.subject.toLowerCase()}: ${d.name}`,
    replyTo: d.email,
    name: d.name,
    lines: [
      ["Name", d.name],
      ["Email", d.email],
      ["Phone", d.phone],
      ["About", d.subject],
      ["Message", d.message],
    ],
  }));
}
