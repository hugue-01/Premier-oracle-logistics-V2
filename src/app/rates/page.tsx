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

function Fact({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line pt-4">
      <dt className="text-small text-muted">{term}</dt>
      <dd className="mt-1 font-semibold text-navy-800">{children}</dd>
    </div>
  );
}

function FreightIntro({ children }: { children: React.ReactNode }) {
  return <p className="mb-8 max-w-[62ch] text-muted">{children}</p>;
}

export default function RatesPage() {
  return (
    <>
      <Section className="pb-10 lg:pb-12">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h1 className="text-[2.5rem] sm:text-h1">Rates and customs fees</h1>
              <p className="mt-5 max-w-[34rem] text-lead leading-relaxed text-muted">
                Clearing fees follow the official RWAFFA tariff, so you know the agent fee before your goods arrive.
                Freight rates are a guide; we confirm them when we book space.
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 lg:col-span-5">
              <Fact term="Customs tariff">RWAFFA 2026</Fact>
              <Fact term="Valid until">{formatDate(TARIFF_META.validUntil)}</Fact>
              <Fact term="VAT on clearing fees">18%</Fact>
              <Fact term="Freight rates updated">{formatDate(FREIGHT_META.updated)}</Fact>
            </dl>
          </div>
        </Container>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <Container>
          <RatesTabs
            tabs={[
              { id: "customs", label: "Customs clearing", content: <CustomsTariff /> },
              {
                id: "sea-fcl",
                label: "Sea, full container",
                content: (
                  <>
                    <FreightIntro>
                      Port-to-port prices for a whole container. Add trucking from Dar es Salaam or Mombasa to Kigali in
                      the estimator.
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
                      For smaller loads we consolidate your cargo with other shippers. You pay by volume or weight,
                      whichever is greater (1 tonne counts as 1 CBM).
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
                      Airport to Kigali International. We charge on actual or volumetric weight, whichever is greater
                      (1 CBM counts as 167 kg).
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
                      Trucking on the Central and Northern corridors and across the region, by full truck or shared
                      space.
                    </FreightIntro>
                    <RoadTable />
                    <FreightFootnote />
                  </>
                ),
              },
            ]}
          />
        </Container>
      </Section>

      <Section tone="navy">
        <Container className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2 className="text-[2rem] sm:text-h2">Need a price for your exact cargo?</h2>
            <p className="mt-4 max-w-[34rem] text-lead text-white/75">
              Volumes, regular shipments and special cargo get a tailored rate. Send us the details.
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
