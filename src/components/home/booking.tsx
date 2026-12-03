import { Calculator, MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section, SectionHeading } from "@/components/ui/layout";
import { CorridorLine } from "@/components/corridor-line";
import { site, whatsappLink } from "@/lib/site";

const ways = [
  {
    icon: Calculator,
    title: "Price it yourself",
    body: "An estimate in under a minute.",
    action: { href: "/quote", label: "Get an instant quote", variant: "primary" as const },
  },
  {
    icon: Phone,
    title: "Talk it through",
    body: `Routes, documents or unusual cargo. ${site.hours}.`,
    action: { href: site.phoneHref, label: `Call ${site.phone}`, variant: "secondary" as const },
  },
  {
    icon: MessageCircle,
    title: "Send us the documents",
    body: "Send your invoice or B/L. Get a price back.",
    action: {
      href: whatsappLink("Hello Premier Oracle, I'd like to book a shipment. I'll send my documents here."),
      label: "Chat on WhatsApp",
      variant: "whatsapp" as const,
    },
  },
];

const steps = [
  { name: "Confirm", detail: "Price, route and space agreed" },
  { name: "Documents", detail: "Invoice, packing list and B/L checked" },
  { name: "Ship and track", detail: "Carrier booked, milestones shared" },
  { name: "Clear customs", detail: "Declaration lodged, duties paid to RRA" },
  { name: "Deliver", detail: "To your warehouse, shop or site" },
];

export function Booking() {
  return (
    <Section id="book">
      <Container>
        <SectionHeading
          center
          title="Book the way you like"
          intro="Online, by phone or on WhatsApp. Same team, same steps."
        />

        <div className="mt-12 grid divide-y divide-line border-y border-line md:grid-cols-3 md:divide-x md:divide-y-0">
          {ways.map((w) => (
            <div key={w.title} className="flex flex-col py-8 md:px-8 md:first:pl-0 md:last:pr-0">
              <w.icon aria-hidden className="size-7 text-navy-700" strokeWidth={1.75} />
              <h3 className="mt-5 text-h4">{w.title}</h3>
              <p className="mt-2 text-muted">{w.body}</p>
              <div className="mt-auto pt-6">
                <ButtonLink href={w.action.href} variant={w.action.variant} className="w-full sm:w-auto">
                  {w.action.label}
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>

        <h3 className="mt-20 text-h3">After you book</h3>
        <CorridorLine label="Steps after you book" stations={steps} numbered className="mt-10" />
      </Container>
    </Section>
  );
}
