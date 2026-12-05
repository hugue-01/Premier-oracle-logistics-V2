import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { CenteredHero } from "@/components/ui/centered-hero";
import { Container, Section } from "@/components/ui/layout";
import { PriceList } from "@/components/ui/lists";
import { CorridorMap } from "@/components/routes/corridor-map";
import { RoutePicker } from "@/components/routes/route-picker";
import { AIR, SEA_FCL } from "@/data/freight-rates";
import { transitTimes } from "@/lib/quote/rate-rows";

export const metadata: Metadata = {
  alternates: { canonical: "/corridors" },
  title: "Routes",
  description:
    "How cargo reaches Rwanda: sea lanes from Asia, the Gulf, India, Turkey and Europe, the Central and Northern road corridors, border posts and air cargo to Kigali.",
};

const SEA_TIMES = transitTimes(SEA_FCL.map((l) => ({ code: l.pol, days: l.transitDays })));
const AIR_TIMES = transitTimes(AIR.map((l) => ({ code: l.origin, days: l.transitDays })));

const BORDERS = [
  { name: "Rusumo", neighbour: "Tanzania", role: "Central Corridor from Dar es Salaam." },
  { name: "Gatuna (Katuna)", neighbour: "Uganda", role: "Northern Corridor from Mombasa via Kampala." },
  { name: "Cyanika", neighbour: "Uganda", role: "North-west route via Kisoro." },
  { name: "Gisenyi (Rubavu)", neighbour: "DR Congo", role: "Cross-border trade with Goma." },
  { name: "Akanyaru", neighbour: "Burundi", role: "Southern route to Bujumbura." },
];
const h2 = "text-[28px] lg:text-[32px]";

export default function RoutesPage() {
  return (
    <>
      <CenteredHero
        eyebrow="Routes"
        title="How cargo reaches Rwanda"
        intro={<span className="max-lg:hidden">Landed at an East African port and trucked in, or flown straight to Kigali.</span>}
      >
        <ButtonLink href="/quote" size="lg" className="mt-7 max-lg:hidden">
          Price a route
        </ButtonLink>
      </CenteredHero>

      <Container className="pb-10 pt-3 lg:hidden">
        <RoutePicker />
      </Container>

      <Container className="pb-16 pt-12 max-lg:hidden">
        <CorridorMap />
      </Container>

      <Section tone="mist">
        <Container className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <h2 className={h2}>By sea, to the port</h2>
            <PriceList rows={SEA_TIMES} className="mt-3" />
            <p className="mt-4 text-[15px] text-muted">Add 3–6 days by road to Kigali, plus customs. Other ports on request.</p>
          </div>
          <div>
            <h2 className={h2}>By air, to Kigali</h2>
            <PriceList rows={AIR_TIMES} className="mt-3" />
            <p className="mt-4 text-[15px] text-muted">Best for urgent, valuable or light goods.</p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <h2 className={h2}>Border posts</h2>
          <ul className="mt-4 grid gap-x-16 border-t border-navy-800 lg:mt-6 lg:grid-cols-2">
            {BORDERS.map((b) => (
              <li key={b.name} className="border-b border-line py-3.5">
                <strong className="text-navy-800">{b.name}</strong>
                <span className="text-muted">, {b.neighbour}</span>
                <span className="block text-[16px] text-muted">{b.role}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
