import Image from "next/image";
import Link from "next/link";
import { Container, Section, SectionHeading, Split } from "@/components/ui/layout";

// PLACEHOLDER copy describing how Premier Oracle works: confirm with the client before launch.
const reasons = [
  {
    title: "Fees you can check",
    body: "Our clearing fees are the published RWAFFA tariff. No surprises on the invoice.",
    link: { href: "/rates#customs", label: "See the tariff" },
  },
  {
    title: "One team, port to door",
    body: "The people who book your freight also clear and deliver it.",
  },
  {
    title: "Both corridors",
    body: "Dar es Salaam or Mombasa, chosen for your cargo and deadline.",
    link: { href: "#corridors", label: "Compare the corridors" },
  },
  {
    title: "Answers on WhatsApp",
    body: "Send a photo or a question. Someone who knows your shipment replies.",
  },
];

const industries = [
  { name: "Food, drink and fertilizer", note: "Category A clearing fees, from 50,000 RWF" },
  { name: "Construction materials", note: "Cement, metals and bitumen at category A fees" },
  { name: "Vehicles and motorcycles", note: "Per-vehicle entries, motorcycles from 12,000 RWF each" },
  { name: "Horticulture and flower exports", note: "Air cargo with category A export fees" },
  { name: "Retail, electronics and general goods", note: "Full and shared containers from Asia and the Gulf" },
  { name: "NGOs and project cargo", note: "Temporary imports (IM5), abnormal and special cargo" },
];

export function WhyUs() {
  return (
    <Section tone="mist">
      <Container>
        <Split aside={<SectionHeading title="Why Premier Oracle" intro="Clear fees, one team, two corridors." />}>
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="border-t border-navy-800 py-6">
                <dt className="font-semiwide text-lead font-bold text-navy-800">{r.title}</dt>
                <dd className="mt-2 text-muted">
                  {r.body}
                  {r.link && (
                    <>
                      {" "}
                      <Link href={r.link.href} className="font-semibold text-navy-800 underline decoration-navy-200 underline-offset-4 hover:decoration-navy-800">
                        {r.link.label}
                      </Link>
                    </>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Split>
      </Container>
    </Section>
  );
}

export function Industries() {
  return (
    <Section>
      <Container>
        <Split
          aside={
            <>
              <SectionHeading
                title="Cargo we move"
                intro="Your goods' customs category sets the clearing fee."
              />
              {/* Photo supplied by the client (2026-12-03). Low resolution: swap for a larger original when available. */}
              <Image
                src="/photos/container-ship-at-sea.jpg"
                alt="Container ship loaded with colourful containers sailing on open sea"
                width={738}
                height={402}
                sizes="(min-width: 1024px) 480px, 100vw"
                className="mt-8 aspect-[738/402] w-full rounded-[20px] object-cover"
              />
            </>
          }
        >
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {industries.map((i) => (
              <li key={i.name} className="border-b border-line py-5">
                <p className="font-semibold text-navy-800">{i.name}</p>
                <p className="mt-1 text-[15px] text-muted">{i.note}</p>
              </li>
            ))}
          </ul>
        </Split>
      </Container>
    </Section>
  );
}
