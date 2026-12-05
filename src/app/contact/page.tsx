import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { ButtonLink } from "@/components/ui/button";
import { CenteredHero } from "@/components/ui/centered-hero";
import { Container } from "@/components/ui/layout";
import { InfoList } from "@/components/ui/lists";
import { WhatsAppGlyph } from "@/components/ui/whatsapp-glyph";
import { mapsHref, site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description: "Call, message on WhatsApp, email or visit Premier Oracle Logistics in Kigali.",
};

const link = "underline-offset-4 hover:underline";
const DETAILS = [
  {
    icon: Phone,
    label: "Phone and WhatsApp",
    value: (
      <a href={site.phoneHref} className={link}>
        {site.phone}
      </a>
    ),
  },
  {
    icon: MapPin,
    label: "Office",
    value: (
      <a href={mapsHref} target="_blank" rel="noopener noreferrer" className={link}>
        {site.address}
      </a>
    ),
  },
  { icon: Clock, label: "Opening hours", value: site.hours },
  {
    icon: Mail,
    label: "Email",
    value: (
      <a href={`mailto:${site.email}`} className={link}>
        {site.email}
      </a>
    ),
  },
];

export default function ContactPage() {
  return (
    <>
      <CenteredHero
        eyebrow="Contact"
        title="Talk to the team"
        intro={
          <>
            <span className="max-lg:hidden">Call, WhatsApp or write. </span>A person answers.
          </>
        }
      >
        <div className="mt-5 grid gap-3 lg:mt-7 lg:flex lg:justify-center">
          <ButtonLink href={whatsappLink()} variant="whatsapp" size="lg">
            <WhatsAppGlyph className="size-[22px]" />
            Chat on WhatsApp
          </ButtonLink>
          <ButtonLink href={site.phoneHref} variant="secondary" size="lg">
            <Phone aria-hidden className="size-5" />
            Call the office
          </ButtonLink>
        </div>
      </CenteredHero>

      <div className="pt-7 lg:py-14">
        <Container className="grid items-center gap-x-16 max-lg:px-0 lg:grid-cols-2">
          <div className="max-lg:px-5 max-lg:pb-8 sm:max-lg:px-6">
            <h2 className="mb-5 text-[32px] max-lg:sr-only">Visit us</h2>
            <InfoList rows={DETAILS} />
          </div>
          <div className="max-lg:bg-mist max-lg:px-5 max-lg:py-8 sm:max-lg:px-6 lg:rounded-panel lg:border lg:border-line lg:p-7">
            <h2 className="mb-[18px] text-[28px] lg:text-[32px]">Write to us</h2>
            <ContactForm />
          </div>
        </Container>
      </div>
    </>
  );
}
