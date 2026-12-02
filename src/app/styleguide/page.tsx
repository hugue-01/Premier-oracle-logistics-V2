import type { Metadata } from "next";
import { PackageSearch } from "lucide-react";
import { Emblem, Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Badge, Container, Panel, Section, SectionHeading, Split } from "@/components/ui/layout";
import { CorridorLine } from "@/components/corridor-line";
import { ServiceIcon } from "@/components/service-icon";
import { services } from "@/lib/site";

export const metadata: Metadata = { title: "Style guide", robots: { index: false } };

const swatches = [
  ["Harbour navy", "#0B2562", "bg-navy-800"],
  ["Night navy", "#071A45", "bg-navy-900"],
  ["Signal crimson", "#D91E2A", "bg-red-600"],
  ["White", "#FFFFFF", "bg-white"],
  ["Mist", "#F8FAFC", "bg-mist"],
  ["Ink", "#0B1B3F", "bg-ink"],
  ["Slate", "#55637F", "bg-muted"],
] as const;

const tracking = [
  { name: "Booked", detail: "12 Nov" },
  { name: "Departed Shanghai", detail: "15 Nov" },
  { name: "Arrived Dar es Salaam", detail: "11 Dec" },
  { name: "At Rusumo border", detail: "Expected 14 Dec" },
  { name: "Customs cleared" },
  { name: "Delivered" },
];

export default function StyleGuide() {
  return (
    <>
      <Section>
        <Container>
          <SectionHeading as="h1" title="Design system" intro="Internal reference for tokens and components. Not indexed." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <Panel className="grid place-items-center py-10">
              <Emblem className="h-28 w-auto" />
            </Panel>
            <Panel className="grid place-items-center border-navy-800 bg-navy-800 py-10">
              <Emblem tone="white" className="h-28 w-auto" />
            </Panel>
            <Panel className="grid place-items-center gap-6 py-10">
              <Logo />
              <div className="flex items-end gap-4">
                <Emblem simple className="h-4 w-auto" />
                <Emblem simple className="h-6 w-auto" />
                <Emblem className="h-8 w-auto" />
              </div>
            </Panel>
          </div>
        </Container>
      </Section>

      <Section tone="mist">
        <Container>
          <Split aside={<h2 className="text-h3">Colour</h2>}>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {swatches.map(([name, hex, cls]) => (
                <div key={name}>
                  <div className={`h-16 rounded-panel border border-line ${cls}`} />
                  <p className="mt-2 text-[15px] font-semibold text-navy-800">{name}</p>
                  <p className="tnum text-small text-muted">{hex}</p>
                </div>
              ))}
            </div>
          </Split>

          <Split className="mt-20" aside={<h2 className="text-h3">Type</h2>}>
            <p className="font-wide text-h1 font-extrabold leading-[1.05] text-navy-800">Archivo, expanded 800</p>
            <p className="font-semiwide mt-4 text-h4 font-bold text-navy-800">Archivo, semi-expanded 700</p>
            <p className="mt-4 max-w-[62ch] text-body text-ink">
              Body copy in Archivo at normal width. From the port of loading to your door in Kigali, we handle freight,
              documents and customs clearance so your cargo arrives when you planned it.
            </p>
            <p className="tnum mt-4 text-lead font-semibold text-navy-800">150,000 RWF + VAT, ref. PO-2026-004817</p>
          </Split>
        </Container>
      </Section>

      <Section>
        <Container>
          <Split aside={<h2 className="text-h3">Actions</h2>}>
            <div className="flex flex-wrap items-center gap-3">
              <Button>Get an instant quote</Button>
              <Button variant="secondary">
                <PackageSearch className="size-4" /> Track a shipment
              </Button>
              <Button variant="ghost">See the tariff</Button>
              <Button variant="whatsapp">Chat on WhatsApp</Button>
              <Button disabled>Disabled</Button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge>Instant response</Badge>
              <Badge tone="red">Most requested</Badge>
            </div>
          </Split>

          <Split className="mt-20" aside={<h2 className="text-h3">Service rows</h2>}>
            <ul className="divide-y divide-line border-y border-line">
              {services.map((s) => (
                <li key={s.slug} className="flex items-center gap-5 py-5">
                  <ServiceIcon name={s.icon} className="size-6 text-navy-700" />
                  <span className="font-semiwide text-lead font-bold text-navy-800">{s.title}</span>
                  <span className="ml-auto hidden text-muted sm:block">{s.short}</span>
                </li>
              ))}
            </ul>
          </Split>

          <div className="mt-20">
            <h2 className="mb-8 text-h3">Corridor line, progress mode</h2>
            <CorridorLine label="Shipment progress" stations={tracking} current={3} />
          </div>
        </Container>
      </Section>
    </>
  );
}
