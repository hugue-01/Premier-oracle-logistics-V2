import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container, Section } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { ContactForm } from "@/components/forms/contact-form";
import { SUBJECTS } from "@/lib/contact-subjects";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description: "Call, message on WhatsApp, email or visit Premier Oracle Logistics in Kigali.",
};

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name}, ${site.address}`)}`;

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ subject?: string }> }) {
  const { subject } = await searchParams;
  const defaultSubject = SUBJECTS.find((s) => s.toLowerCase().includes((subject ?? "").toLowerCase()) && subject);

  const channels = [
    { icon: Phone, label: "Call", value: site.phone, href: site.phoneHref, note: site.hours },
    { icon: MessageCircle, label: "WhatsApp", value: site.phone, href: whatsappLink(), note: "Send documents and photos" },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}`, note: "For quotes and documents" },
    { icon: MapPin, label: "Office", value: site.address, href: mapsHref, note: "Get directions", external: true },
  ];

  return (
    <>
      <PageHeader
        title="Talk to the team"
        intro="Questions about a quote, a shipment or customs? Call, message us on WhatsApp or send the form. A person on our team will answer."
      />

      <Section className="pt-0 lg:pt-0">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ul className="border-t border-navy-800">
              {channels.map((c) => (
                <li key={c.label} className="border-b border-line">
                  <a
                    href={c.href}
                    {...(c.external || c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group grid grid-cols-[auto_1fr] gap-4 py-5"
                  >
                    <c.icon aria-hidden className="mt-0.5 size-5 text-navy-700" />
                    <span>
                      <span className="block text-small text-muted">{c.label}</span>
                      <span className="block font-semibold text-navy-800 group-hover:underline">{c.value}</span>
                      <span className="block text-[15px] text-muted">{c.note}</span>
                    </span>
                  </a>
                </li>
              ))}
              <li className="grid grid-cols-[auto_1fr] gap-4 border-b border-line py-5">
                <Clock aria-hidden className="mt-0.5 size-5 text-navy-700" />
                <span>
                  <span className="block text-small text-muted">Opening hours</span>
                  <span className="block font-semibold text-navy-800">{site.hours}</span>
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-panel border border-line p-6 sm:p-8">
              <h2 className="text-h3">Send a message</h2>
              <p className="mb-8 mt-2 text-muted">For a price, the instant quote is quicker. For anything else, write to us here.</p>
              <ContactForm defaultSubject={defaultSubject} />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
