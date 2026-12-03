import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section, SectionHeading, Split } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { Table, Td, Th } from "@/components/ui/table";
import { CorridorMap } from "@/components/home/corridor-map";
import { ClosingCta } from "@/components/home/closing-cta";
import { AIR, AIRPORTS, PORTS, SEA_FCL, days, portLabel } from "@/data/freight-rates";

export const metadata: Metadata = {
  alternates: { canonical: "/corridors" },
  title: "Trade corridors",
  description:
    "How cargo reaches Rwanda: sea lanes from Asia, the Gulf, India, Turkey and Europe, the Central and Northern road corridors, border posts and air cargo to Kigali.",
};

// Origins: every port of loading with a published lane, its discharge ports and transit range.
const origins = Object.values(
  SEA_FCL.reduce<Record<string, { pol: string; pods: Set<string>; min: number; max: number }>>((acc, r) => {
    const o = (acc[r.pol] ??= { pol: r.pol, pods: new Set(), min: Infinity, max: 0 });
    o.pods.add(r.pod);
    o.min = Math.min(o.min, r.transitDays[0]);
    o.max = Math.max(o.max, r.transitDays[1]);
    return acc;
  }, {}),
);

const borders = [
  { name: "Rusumo", neighbour: "Tanzania", role: "Central Corridor from Dar es Salaam. One-stop border post." },
  { name: "Gatuna (Katuna)", neighbour: "Uganda", role: "Northern Corridor from Mombasa via Kampala." },
  { name: "Cyanika", neighbour: "Uganda", role: "North-west route via Kisoro." },
  { name: "Gisenyi (Rubavu)", neighbour: "DR Congo", role: "Cross-border trade with Goma." },
  { name: "Akanyaru", neighbour: "Burundi", role: "Southern route to Bujumbura." },
];

export default function CorridorsPage() {
  return (
    <>
      <PageHeader
        band
        title="How cargo reaches Rwanda"
        intro="Rwanda has no coastline, so almost every import lands at an East African port and finishes the journey by road, or flies straight into Kigali. Here are the routes we use."
        actions={
          <ButtonLink href="/quote" size="lg">
            Price a route
          </ButtonLink>
        }
      />

      <CorridorMap />

      <Section tone="mist">
        <Container>
          <Split
            aside={
              <SectionHeading
                title="Where your cargo starts"
                intro="Ports of loading with published sea rates. Other origins are quoted on request."
              />
            }
          >
            <Table caption="Ports of loading and sea transit times">
              <thead>
                <tr>
                  <Th>Port of loading</Th>
                  <Th>Discharges at</Th>
                  <Th>At sea</Th>
                </tr>
              </thead>
              <tbody>
                {origins.map((o) => (
                  <tr key={o.pol}>
                    <Td>
                      <span className="font-semibold text-navy-800">{portLabel(o.pol)}</span>
                      <span className="block text-small text-muted">
                        {PORTS[o.pol].country}, {o.pol}
                      </span>
                    </Td>
                    <Td className="text-ink">{[...o.pods].map(portLabel).join(" or ")}</Td>
                    <Td className="tnum whitespace-nowrap text-muted">{days([o.min, o.max])}</Td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <p className="mt-4 text-small text-muted">
              Add 3–6 days by road to Kigali, plus customs. Indicative times; we confirm with your booking.
            </p>
          </Split>
        </Container>
      </Section>

      <Section>
        <Container>
          <Split aside={<SectionHeading title="Border posts" intro="Where trucks cross into and out of Rwanda." />}>
            <ul className="border-t border-navy-800">
              {borders.map((b) => (
                <li key={b.name} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[14rem_1fr] sm:gap-6">
                  <p>
                    <span className="font-semibold text-navy-800">{b.name}</span>
                    <span className="block text-small text-muted">Border with {b.neighbour}</span>
                  </p>
                  <p className="text-ink">{b.role}</p>
                </li>
              ))}
            </ul>
          </Split>
        </Container>
      </Section>

      <Section tone="mist">
        <Container>
          <Split
            aside={
              <SectionHeading
                title="By air to Kigali"
                intro="Air cargo lands at Kigali International (KGL), with no road leg. Best for urgent, valuable or light goods."
              />
            }
          >
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {AIR.map((a) => (
                <li key={a.id} className="flex items-baseline justify-between gap-4 border-b border-line py-4">
                  <span>
                    <span className="font-semibold text-navy-800">{AIRPORTS[a.origin].name}</span>
                    <span className="block text-small text-muted">
                      {AIRPORTS[a.origin].country}, {a.origin}
                    </span>
                  </span>
                  <span className="tnum whitespace-nowrap text-[15px] text-muted">{days(a.transitDays)}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/rates#air"
              className="mt-6 inline-block text-[15px] font-semibold text-navy-800 underline decoration-navy-200 underline-offset-4 hover:decoration-navy-800"
            >
              See air freight rates
            </Link>
          </Split>
        </Container>
      </Section>

      <ClosingCta />
    </>
  );
}
