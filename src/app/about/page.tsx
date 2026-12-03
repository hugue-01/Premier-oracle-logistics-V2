import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Globe2, Handshake, ShieldCheck, Smile } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section, SectionHeading, Split } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { Emblem } from "@/components/brand/logo";
import { ServiceIcon } from "@/components/service-icon";
import { Metrics, Testimonials } from "@/components/home/proof";
import { ClosingCta } from "@/components/home/closing-cta";
import { SERVICES } from "@/data/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About us",
  description:
    "Premier Oracle Logistics Ltd. is a Kigali-based freight forwarder and customs agent connecting Rwandan businesses with suppliers and markets worldwide.",
};

// Values are the five printed on Premier Oracle's own brand badge.
const values = [
  { icon: ShieldCheck, title: "Safety first", body: "Cargo is packed, secured, insured on request and handled with care at every hand-over." },
  { icon: Clock, title: "On-time delivery", body: "We plan around your deadline and tell you early if anything on the route changes." },
  { icon: Handshake, title: "Trusted partner", body: "Published fees, checked documents and straight answers, so you can rely on what we say." },
  { icon: Globe2, title: "Global reach", body: "Suppliers in Asia, the Gulf, India, Turkey and Europe, connected to your door in Rwanda." },
  { icon: Smile, title: "Customer satisfaction", body: "One team that knows your shipment and answers on the phone or WhatsApp." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        band
        title="Logistics solutions for a connected world"
        intro={`${site.name} is a Kigali-based freight forwarder and customs agent. We move goods for importers and exporters between Rwanda and the rest of the world, and clear them through customs at published fees.`}
        aside={
          <div className="flex items-center justify-center rounded-panel border border-white/15 p-10">
            <Emblem tone="white" className="h-32 w-auto" />
          </div>
        }
      />

      {/* PLACEHOLDER: mission and vision drafted from the brand badge; confirm wording with Premier Oracle. */}
      <Section tone="mist">
        <Container className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-h3">Our mission</h2>
            <p className="mt-4 text-lead leading-relaxed text-ink">
              To move our clients&apos; cargo safely, on time and at a price they can check, from the supplier&apos;s
              door to theirs.
            </p>
          </div>
          <div>
            <h2 className="text-h3">Our vision</h2>
            <p className="mt-4 text-lead leading-relaxed text-ink">
              To be the most trusted link between Rwandan businesses and the suppliers and markets they trade with.
            </p>
          </div>
          <p className="font-display text-h3 text-navy-800 md:col-span-2">
            Your Cargo. <span className="text-red-600">Our Priority.</span>
          </p>
        </Container>
      </Section>

      <Section>
        <Container>
          <Split aside={<SectionHeading title="What we stand for" intro="Five values, printed on our badge and applied to every shipment." />}>
            <ul className="border-t border-navy-800">
              {values.map((v) => (
                <li key={v.title} className="grid grid-cols-[auto_1fr] gap-5 border-b border-line py-6">
                  <v.icon aria-hidden className="mt-0.5 size-6 text-navy-700" strokeWidth={1.75} />
                  <div>
                    <h3 className="text-lead">{v.title}</h3>
                    <p className="mt-1 text-muted">{v.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Split>
        </Container>
      </Section>

      <Metrics />

      <Section tone="mist">
        <Container>
          <Split
            aside={
              <SectionHeading
                title="What we do"
                intro="Five services that work on their own or together, run by one team in Kigali."
              />
            }
          >
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <li key={s.slug} className="border-t border-line py-5">
                  <Link href={`/services/${s.slug}`} className="group flex gap-4">
                    <ServiceIcon name={s.icon} className="mt-0.5 size-6 shrink-0 text-navy-700" />
                    <span>
                      <span className="block font-semibold text-navy-800 group-hover:underline">{s.title}</span>
                      <span className="block text-[15px] text-muted">{s.short}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Split>
        </Container>
      </Section>

      <Section>
        <Container>
          <Split
            aside={
              <SectionHeading
                title="Based in Kigali, working across the region"
                intro="We work from Kigali, moving cargo on the Central and Northern corridors and by air through Kigali International Airport."
              />
            }
          >
            <dl className="grid gap-x-10 sm:grid-cols-2">
              <div className="border-t border-navy-800 py-5">
                <dt className="text-small text-muted">Office</dt>
                <dd className="mt-1 font-semibold text-navy-800">{site.address}</dd>
              </div>
              <div className="border-t border-navy-800 py-5">
                <dt className="text-small text-muted">Opening hours</dt>
                <dd className="mt-1 font-semibold text-navy-800">{site.hours}</dd>
              </div>
              <div className="border-t border-line py-5">
                <dt className="text-small text-muted">Sea ports used</dt>
                <dd className="mt-1 font-semibold text-navy-800">Dar es Salaam and Mombasa</dd>
              </div>
              <div className="border-t border-line py-5">
                <dt className="text-small text-muted">Customs fees</dt>
                <dd className="mt-1 font-semibold text-navy-800">RWAFFA 2026 tariff</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" variant="secondary">
                Contact the team
              </ButtonLink>
              <ButtonLink href="/corridors" variant="ghost">
                See our routes
              </ButtonLink>
            </div>
          </Split>
        </Container>
      </Section>

      <Testimonials />
      <ClosingCta />
    </>
  );
}
