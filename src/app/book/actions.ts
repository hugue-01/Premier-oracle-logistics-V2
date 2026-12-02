"use server";

import { z } from "zod";
import { handleLead, leadFields, type LeadState } from "@/lib/leads";
import { BOOKING_SERVICES, LOADS, TIME_WINDOWS } from "@/lib/booking-options";

const optionalNumber = z
  .string()
  .trim()
  .regex(/^(\d+([.,]\d+)?)?$/, "Enter a number, for example 1200.")
  .optional();

const schema = z.object({
  service: z.enum(BOOKING_SERVICES, { message: "Choose a service." }),
  pickup: z.string().trim().min(2, "Enter where we collect the cargo.").max(160),
  delivery: z.string().trim().min(2, "Enter where the cargo goes.").max(160),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a pickup date.")
    .refine((d) => d >= new Date(Date.now() - 864e5).toISOString().slice(0, 10), "Choose today or a later date."),
  window: z.enum(TIME_WINDOWS, { message: "Choose a time window." }),
  load: z.enum(LOADS, { message: "Choose a load type." }),
  weight: optionalNumber,
  volume: optionalNumber,
  cargo: z.string().trim().min(3, "Describe your cargo, for example “40 bags of cement”.").max(500),
  customs: z.string().optional(),
  notes: z.string().trim().max(1000).optional(),
  name: leadFields.name,
  phone: leadFields.phone,
  email: z.union([z.literal(""), leadFields.email]).optional(),
  company: z.string().trim().max(160).optional(),
  website: leadFields.website,
});

export async function sendBooking(_prev: LeadState, form: FormData): Promise<LeadState> {
  return handleLead(form, schema, (d) => ({
    subject: `Booking request: ${d.service}, ${d.pickup} to ${d.delivery}, ${d.date}`,
    replyTo: d.email || undefined,
    name: d.name,
    lines: [
      ["Service", d.service],
      ["Pickup", d.pickup],
      ["Delivery", d.delivery],
      ["Date", d.date],
      ["Time window", d.window],
      ["Load", d.load],
      ["Weight (kg)", d.weight],
      ["Volume (CBM)", d.volume],
      ["Cargo", d.cargo],
      ["Customs clearing needed", d.customs ? "Yes" : "No"],
      ["Notes", d.notes],
      ["Name", d.name],
      ["Company", d.company],
      ["Phone", d.phone],
      ["Email", d.email],
    ],
  }));
}
