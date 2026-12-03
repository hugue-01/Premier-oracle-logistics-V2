import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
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

  return (
    <>
      <PageHeader
        band
        title="Talk to our Kigali team"
        intro="Questions about a quote, a shipment or customs? Call, message us on WhatsApp or send the form. A person on our team will answer."
      />

      <Section tone="mist">
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-4 lg:col-span-5">
            <Channel icon={Phone} title="Call">
              <a href={site.phoneHref} className="font-mono text-[16px] text-navy-800 hover:underline">
                {site.phone}
              </a>
              <p className="mt-1 text-[15px] text-muted">{site.hours}</p>
            </Channel>
            <Channel icon={MessageCircle} title="WhatsApp">
              <p className="text-[15px] text-muted">Send invoices, packing lists or cargo photos and we reply with a price.</p>
              <ButtonLink href={whatsappLink()} variant="whatsapp" size="sm" className="mt-4">
                Message us on WhatsApp
              </ButtonLink>
            </Channel>
            <Channel icon={Mail} title="Email">
              <a href={`mailto:${site.email}`} className="text-[16px] font-medium text-navy-800 hover:underline">
                {site.email}
              </a>
              <p className="mt-1 text-[15px] text-muted">For quotes, documents and anything in writing.</p>
            </Channel>
            <Channel icon={MapPin} title="Office">
              <p className="text-[16px] text-ink">{site.address}</p>
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-[15px] font-semibold text-navy-800 underline decoration-navy-200 underline-offset-4 hover:decoration-navy-800"
              >
                Get directions
              </a>
            </Channel>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-panel border border-line bg-white p-6 sm:p-8">
              <h2 className="text-h3">Send us a message</h2>
              <p className="mb-8 mt-2 text-muted">For a price, the instant quote is quicker. For anything else, write to us here.</p>
              <ContactForm defaultSubject={defaultSubject} />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

function Channel({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4 rounded-panel border border-line bg-white p-5 sm:p-6">
      <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-navy-800" />
      <div className="min-w-0">
        <h2 className="mb-1.5 font-title text-[17px] font-semibold text-navy-800">{title}</h2>
        {children}
      </div>
    </div>
  );
}
