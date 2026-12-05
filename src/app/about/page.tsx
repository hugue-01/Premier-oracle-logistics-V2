import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Earth, Handshake, MapPin, ShieldCheck, Smile } from "lucide-react";
import { Emblem } from "@/components/brand/logo";
import { CenteredHero } from "@/components/ui/centered-hero";
import { Container, Section } from "@/components/ui/layout";
import { InfoList } from "@/components/ui/lists";
import { TEAM_PHOTO } from "@/data/company";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About us",
  description:
    "Premier Oracle Logistics Ltd. is a Kigali-based freight forwarder and customs agent connecting Rwandan businesses with suppliers and markets worldwide.",
};

// The five values printed on Premier Oracle's own brand badge.
const VALUES = [
  { icon: ShieldCheck, title: "Safety first", body: "Secured, insured on request, handled with care." },
  { icon: Clock, title: "On-time delivery", body: "Planned around your deadline." },
  { icon: Handshake, title: "Trusted partner", body: "Published fees and straight answers." },
  { icon: Earth, title: "Global reach", body: "Asia, the Gulf, India and Europe." },
  { icon: Smile, title: "Customer satisfaction", body: "One team that knows your shipment." },
];

// PLACEHOLDER: drafted from the brand badge; confirm wording with Premier Oracle.
const PURPOSE = [
  { title: "Our mission", body: "Move your cargo safely, on time and at a price you can check." },
  { title: "Our vision", body: "The most trusted link between Rwandan businesses and the world." },
];

const OFFICE = [
  { icon: MapPin, label: "Office", value: site.address },
  { icon: Clock, label: "Opening hours", value: site.hours },
];

function TeamPhoto() {
  return (
    <div>
      <h2 className="mb-4 text-[28px] lg:sr-only">The people behind it</h2>
      <Image
        src={TEAM_PHOTO}
        alt="The Premier Oracle team"
        width={1120}
        height={640}
        sizes="(min-width: 1024px) 560px, 100vw"
        className="h-[220px] w-full rounded-panel object-cover lg:h-[320px]"
      />
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <CenteredHero
        centerOnPhone
        mark={<Emblem className="h-20 w-auto lg:h-[104px]" />}
        title="Logistics solutions for a connected world"
        intro={
          <>
            A Kigali freight forwarder and customs agent.
            <span className="max-lg:hidden"> We move your goods and clear them at published fees.</span>
          </>
        }
      />

      <section className="bg-navy-800 py-8 lg:py-[52px]">
        <Container className="grid gap-6 lg:grid-cols-2 lg:gap-16">
          {PURPOSE.map((p) => (
            <div key={p.title}>
              <h2 className="text-[22px] text-white">{p.title}</h2>
              <p className="mt-2 text-[#c9d4ec]">{p.body}</p>
            </div>
          ))}
        </Container>
      </section>

      <Section>
        <Container>
          <h2 className="text-[28px] lg:text-center lg:text-[40px]">What we stand for</h2>
          <ul className="mt-2 lg:mt-10 lg:grid lg:grid-cols-5 lg:gap-7">
            {VALUES.map((v) => (
              <li key={v.title} className="flex gap-4 border-b border-line py-3.5 lg:block lg:border-0 lg:py-0">
                <v.icon aria-hidden className="size-[26px] shrink-0 text-red-600 lg:size-[30px]" />
                <div className="lg:mt-3">
                  <h3 className="text-body leading-normal lg:text-[18px]">{v.title}</h3>
                  <p className="text-[16px] text-muted">{v.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="mist" className={TEAM_PHOTO ? "max-lg:bg-white max-lg:pt-0" : "max-lg:hidden"}>
        <Container className="grid items-center gap-16 lg:grid-cols-2">
          {TEAM_PHOTO && <TeamPhoto />}
          <h2 className={`text-[40px] max-lg:hidden ${TEAM_PHOTO ? "hidden" : ""}`}>Based in Kigali</h2>
          <div className="max-lg:hidden">
            {TEAM_PHOTO && <h2 className="mb-6 text-[40px]">Based in Kigali</h2>}
            <InfoList rows={OFFICE} />
          </div>
        </Container>
      </Section>
    </>
  );
}
