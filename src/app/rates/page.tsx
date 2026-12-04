import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/layout";
import { CustomsTariff } from "@/components/rates/customs-tariff";
import { AirTable, FreightFootnote, RoadTable, SeaFclTable, SeaLclTable } from "@/components/rates/freight-tables";
import { RatesTabs } from "@/components/rates/rates-tabs";
import { TARIFF_META } from "@/data/tariffs/rwaffa-2026";
import { FREIGHT_META } from "@/data/freight-rates";
import { formatDate } from "@/lib/format";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/rates" },
  title: "Rates and customs fees",
  description:
    "Published customs clearing fees from the RWAFFA 2026 tariff, plus indicative sea, air and road freight rates to Kigali.",
};

function PartHeading({ id, title, note }: { id: string; title: string; note: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b-2 border-navy-800 pb-4">
      <h2 id={id} className="text-[2rem] sm:text-h2">
        {title}
      </h2>
      <p className="max-w-[44ch] text-[15px] text-muted">{note}</p>
    </div>
  );
}

function JumpLink({ href, title, note }: { href: string; title: string; note: string }) {
  return (
    <a
      href={href}
      className="flex min-w-[16rem] flex-col gap-0.5 rounded-panel border border-line px-5 py-4 transition-colors hover:border-navy-800"
    >
      <span className="font-semibold text-navy-800">{title}</span>
      <span className="text-[15px] text-muted">{note}</span>
    </a>
  );
}

function FreightIntro({ children }: { children: React.ReactNode }) {
  return <p className="mb-6 max-w-[62ch] text-muted">{children}</p>;
}

export default function RatesPage() {
  return (
    <>
      <Section className="pb-0 lg:pb-0">
        <Container>
          <h1 className="text-[2.5rem] sm:text-h1">Rates and customs fees</h1>
          <p className="mt-5 max-w-[36rem] text-lead leading-relaxed text-muted">
            Two kinds of price, kept apart: official clearing fees, and freight rates as a guide.
          </p>
          <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-3">
            <JumpLink href="#customs" title="Customs clearing fees" note="Official RWAFFA 2026 tariff" />
            <JumpLink href="#freight" title="Freight rates" note="Sea, air and road, indicative" />
          </nav>
        </Container>
      </Section>

      <Section id="customs" aria-labelledby="customs-title" className="scroll-mt-20 pb-0 lg:pb-0">
        <Container>
          <PartHeading
            id="customs-title"
            title="Customs clearing"
            note={`Official RWAFFA tariff, valid until ${formatDate(TARIFF_META.validUntil)}. Minimum fees, plus 18% VAT.`}
          />
          <div className="mt-8">
            <CustomsTariff />
          </div>
        </Container>
      </Section>

      <Section id="freight" aria-labelledby="freight-title" className="scroll-mt-20">
        <Container>
          <PartHeading
            id="freight-title"
            title="Freight rates"
            note={`Indicative, in USD, confirmed when we book. Updated ${formatDate(FREIGHT_META.updated)}.`}
          />
          <div className="mt-8">
            <RatesTabs
              label="Freight rate tables"
              tabs={[
                {
                  id: "sea-fcl",
                  label: "Sea, full container",
                  content: (
                    <>
                      <FreightIntro>
                        Port to port, per container. Add trucking to Kigali in the estimator.
                      </FreightIntro>
                      <SeaFclTable />
                      <FreightFootnote />
                    </>
                  ),
                },
                {
                  id: "sea-lcl",
                  label: "Sea, shared container",
                  content: (
                    <>
                      <FreightIntro>
                        Shared space, charged on volume or weight, whichever is greater (1 tonne = 1 CBM).
                      </FreightIntro>
                      <SeaLclTable />
                      <FreightFootnote />
                    </>
                  ),
                },
                {
                  id: "air",
                  label: "Air",
                  content: (
                    <>
                      <FreightIntro>
                        Airport to Kigali, on actual or volume weight, whichever is greater (1 CBM = 167 kg).
                      </FreightIntro>
                      <AirTable />
                      <FreightFootnote />
                    </>
                  ),
                },
                {
                  id: "road",
                  label: "Road",
                  content: (
                    <>
                      <FreightIntro>
                        Full trucks or shared space, on both corridors and across the region.
                      </FreightIntro>
                      <RoadTable />
                      <FreightFootnote />
                    </>
                  ),
                },
              ]}
            />
          </div>
        </Container>
      </Section>

      <Section tone="navy">
        <Container className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2 className="text-[2rem] sm:text-h2">Need an exact price?</h2>
            <p className="mt-4 max-w-[34rem] text-lead text-white/75">
              Regular volumes and special cargo get a tailored rate.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <ButtonLink href="/quote" size="lg">
              Get an instant quote
            </ButtonLink>
            <ButtonLink href={whatsappLink("Hello Premier Oracle, I'd like a rate for my cargo.")} size="lg" variant="inverse">
              Ask on WhatsApp
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  );
}
