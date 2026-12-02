import { Calculator, MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Badge, Container, Section, SectionHeading } from "@/components/ui/layout";
import { CorridorLine } from "@/components/corridor-line";
import { site, whatsappLink } from "@/lib/site";

const ways = [
  {
    icon: Calculator,
    title: "Price it yourself",
    body: "Get an estimate in under a minute, then send it to us as a quote request.",
    tag: "Prices shown instantly",
    action: { href: "/quote", label: "Get an instant quote", variant: "primary" as const },
  },
  {
    icon: Phone,
    title: "Talk it through",
    body: "Call our team about routes, documents, timing or anything unusual about your cargo.",
    tag: site.hours,
    action: { href: site.phoneHref, label: `Call ${site.phone}`, variant: "secondary" as const },
  },
  {
    icon: MessageCircle,
    title: "Send us the documents",
    body: "Share your invoice, packing list or bill of lading on WhatsApp and we reply with a price.",
    tag: "Photos and PDFs welcome",
    action: {
      href: whatsappLink("Hello Premier Oracle, I'd like to book a shipment. I'll send my documents here."),
      label: "Chat on WhatsApp",
      variant: "whatsapp" as const,
    },
  },
];

const steps = [
  { name: "Confirm", detail: "We agree the price, route and carrier space with you." },
  { name: "Documents", detail: "You send the invoice, packing list and bill of lading. We check them before the cargo moves." },
  { name: "Ship and track", detail: "We book the carrier and update you at each milestone." },
  { name: "Clear customs", detail: "We lodge the declaration. You pay duties to the Rwanda Revenue Authority." },
  { name: "Deliver", detail: "We truck your goods to your warehouse, shop or site." },
];

export function Booking() {
  return (
    <Section id="book">
      <Container>
        <SectionHeading
          title="Three ways to book"
          intro="Choose whichever is easiest. They all reach the same team and lead to the same steps."
        />

        <div className="mt-12 grid divide-y divide-line border-y border-line md:grid-cols-3 md:divide-x md:divide-y-0">
          {ways.map((w) => (
            <div key={w.title} className="flex flex-col py-8 md:px-8 md:first:pl-0 md:last:pr-0">
              <w.icon aria-hidden className="size-7 text-navy-700" strokeWidth={1.75} />
              <h3 className="mt-5 text-h4">{w.title}</h3>
              <p className="mt-2 text-muted">{w.body}</p>
              <Badge className="mt-4 self-start">{w.tag}</Badge>
              <div className="mt-auto pt-6">
                <ButtonLink href={w.action.href} variant={w.action.variant} className="w-full sm:w-auto">
                  {w.action.label}
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>

        <h3 className="mt-20 text-h3">What happens after you book</h3>
        <CorridorLine label="Steps after you book" stations={steps} numbered className="mt-10" />
      </Container>
    </Section>
  );
}
