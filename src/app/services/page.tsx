import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CenteredHero } from "@/components/ui/centered-hero";
import { CheckList } from "@/components/ui/lists";
import { DetailGrid } from "@/components/ui/detail-grid";
import { Container, Section } from "@/components/ui/layout";
import { ServiceIcon } from "@/components/service-icon";
import { CARGO } from "@/data/cargo";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Services",
  description:
    "Freight forwarding, air and sea logistics, ground transport, warehousing and customs clearing for importers and exporters in Rwanda.",
};

export default function ServicesPage() {
  return (
    <>
      <CenteredHero eyebrow="Services" title="Five services, one team" intro="Use one or all. One contact follows your cargo from the port of loading to your door." />
      <Container className="pb-10 pt-2 lg:py-10">
        <ul>
          {SERVICES.map((s) => (
            <li
              key={s.slug}
              className="relative grid items-center gap-x-16 border-b border-line lg:grid-cols-2 lg:border-b-0 lg:border-t lg:border-navy-800 lg:py-7"
            >
              <div className="flex min-h-[100px] items-center gap-4 lg:min-h-0 lg:items-start lg:gap-5">
                <ServiceIcon aria-hidden name={s.icon} className="size-7 shrink-0 text-navy-800 lg:size-8" />
                <div className="flex-1">
                  <h2 className="text-[19px] font-bold leading-tight tracking-[-0.01em] lg:text-[26px] lg:tracking-[-0.02em]">
                    <Link href={`/services/${s.slug}`} className="after:absolute after:inset-0">
                      {s.title}
                    </Link>
                  </h2>
                  <p className="mt-0.5 text-[16px] leading-[1.35] text-muted lg:mt-1.5 lg:text-body lg:leading-normal">{s.line}</p>
                  <span aria-hidden className="hidden min-h-11 items-center font-bold text-navy-800 underline underline-offset-4 lg:inline-flex">
                    How it works
                  </span>
                </div>
                <ChevronRight aria-hidden className="size-5 shrink-0 text-muted lg:hidden" />
              </div>
              <CheckList items={s.facts} className="max-lg:hidden" />
            </li>
          ))}
        </ul>
      </Container>
      <Section tone="mist">
        <Container>
          <h2 className="text-[28px] lg:text-[40px]">Cargo we move</h2>
          <DetailGrid items={CARGO.map((c) => ({ title: c.name, body: c.note }))} />
        </Container>
      </Section>
    </>
  );
}
