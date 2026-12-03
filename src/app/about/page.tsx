import type { Metadata } from "next";
import { Clock, Globe2, Handshake, ShieldCheck, Smile } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section, SectionHeading, Split } from "@/components/ui/layout";
import { Services } from "@/components/home/services";
import { PageHeader } from "@/components/ui/page-header";
import { Emblem } from "@/components/brand/logo";
import { Metrics, Testimonials } from "@/components/home/proof";
import { ClosingCta } from "@/components/home/closing-cta";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About us",
  description:
    "Premier Oracle Logistics Ltd. is a Kigali-based freight forwarder and customs agent connecting Rwandan businesses with suppliers and markets worldwide.",
};

// Values are the five printed on Premier Oracle's own brand badge.
const values = [
  { icon: ShieldCheck, title: "Safety first", body: "Secured, insured on request, handled with care." },
  { icon: Clock, title: "On-time delivery", body: "Planned around your deadline. Early warning if plans change." },
  { icon: Handshake, title: "Trusted partner", body: "Published fees and straight answers." },
  { icon: Globe2, title: "Global reach", body: "Asia, the Gulf, India and Europe, to your door in Rwanda." },
  { icon: Smile, title: "Customer satisfaction", body: "One team that knows your shipment." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Logistics solutions for a connected world"
        intro="A Kigali freight forwarder and customs agent. We move your goods to and from Rwanda and clear them at published fees."
        aside={
          <div className="flex items-center justify-center rounded-panel border border-line bg-mist p-10">
            <Emblem className="h-32 w-auto" />
          </div>
        }
      />

      {/* PLACEHOLDER: mission and vision drafted from the brand badge; confirm wording with Premier Oracle. */}
      <Section tone="navy">
        <Container className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-h3">Our mission</h2>
            <p className="mt-4 text-lead leading-relaxed text-white/80">
              Move your cargo safely, on time and at a price you can check.
            </p>
          </div>
          <div>
            <h2 className="text-h3">Our vision</h2>
            <p className="mt-4 text-lead leading-relaxed text-white/80">
              The most trusted link between Rwandan businesses and the world.
            </p>
          </div>
          <p className="font-wide text-h4 font-extrabold italic md:col-span-2">
            Your Cargo… <span className="text-red-400">Our Priority!</span>
          </p>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading center title="What we stand for" intro="Five values from our badge, applied to every shipment." />
          <ul className="mt-12 grid gap-x-6 gap-y-10 border-t border-navy-800 pt-10 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v) => (
              <li key={v.title}>
                <v.icon aria-hidden className="size-7 text-red-600" strokeWidth={1.75} />
                <h3 className="mt-4 text-[1.15rem]">{v.title}</h3>
                <p className="mt-1 text-[15px] leading-snug text-muted">{v.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Metrics />

      <div className="bg-mist">
        <Services />
      </div>

      <Section>
        <Container>
          <Split
            aside={
              <SectionHeading
                title="Based in Kigali"
                intro="Working both corridors and Kigali International Airport."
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
