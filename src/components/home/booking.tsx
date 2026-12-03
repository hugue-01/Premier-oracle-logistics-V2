import { Calculator, MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section, SectionHeading } from "@/components/ui/layout";
import { CorridorLine, type Station } from "@/components/corridor-line";
import { site, whatsappLink } from "@/lib/site";

const ways = [
  {
    icon: Calculator,
    title: "Online quote",
    body: "Get freight and clearing prices in under a minute, then send the estimate to us as a quote request.",
    note: "Prices shown instantly",
    action: { href: "/quote", label: "Get an instant quote", variant: "primary" as const },
  },
  {
    icon: Phone,
    title: "Call our Kigali desk",
    body: "Talk through routes, documents, timing or anything unusual about your cargo.",
    note: site.hours,
    action: { href: site.phoneHref, label: site.phone, variant: "secondary" as const },
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    body: "Send your invoice, packing list or bill of lading and we reply with a price.",
    note: "Photos and PDFs welcome",
    action: {
      href: whatsappLink("Hello Premier Oracle, I'd like to book a shipment. I'll send my documents here."),
      label: "Send documents on WhatsApp",
      variant: "whatsapp" as const,
    },
  },
];

const steps: Station[] = [
  { name: "Confirm", detail: "We agree the price, route and carrier space with you." },
  { name: "Documents", detail: "You send the invoice, packing list and bill of lading. We check them before the cargo moves." },
  { name: "Ship and track", detail: "We book the carrier and update you at each milestone." },
  { name: "Clear customs", detail: "We lodge the declaration. You pay duties to the Rwanda Revenue Authority." },
  { name: "Deliver", detail: "We truck your goods to your warehouse, shop or site." },
];

export function BookingWays() {
  return (
    <Section id="book">
      <Container>
        <SectionHeading
          title="Three ways to book"
          intro="Start with an instant online price, call our Kigali desk, or send your documents on WhatsApp. All three reach the same team."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {ways.map((w) => (
            <div key={w.title} className="flex flex-col rounded-panel border border-line bg-white p-6 lg:p-7">
              <w.icon aria-hidden className="size-6 text-navy-800" strokeWidth={1.75} />
              <h3 className="mt-5 text-h3">{w.title}</h3>
              <p className="mt-2 text-muted">{w.body}</p>
              <p className="mt-3 text-[14px] font-medium text-navy-700">{w.note}</p>
              <div className="mt-auto pt-6">
                <ButtonLink href={w.action.href} variant={w.action.variant} className="w-full sm:w-auto">
                  {w.action.label}
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function AfterBooking() {
  return (
    <Section tone="mist">
      <Container>
        <SectionHeading
          title="What happens after you book"
          intro="Five clear hand-offs, from booking confirmation to delivery at your door."
        />
        <CorridorLine label="Steps after you book" stations={steps} numbered className="mt-12" />
      </Container>
    </Section>
  );
}
