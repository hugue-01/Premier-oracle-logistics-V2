"use client";

import { useEffect, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { ButtonLink } from "@/components/ui/button";
import { CenteredHero } from "@/components/ui/centered-hero";
import { Container } from "@/components/ui/layout";
import { segmentedListOnDark, segmentedTriggerOnDark } from "@/components/ui/segmented-tabs";
import { FREIGHT_META } from "@/data/freight-rates";
import { TARIFF_META } from "@/data/tariffs/rwaffa-2026";
import { laneOptions, type FreightHow } from "@/lib/quote/places";
import { CustomsFees } from "./customs-fees";
import { FreightPrices } from "./freight-prices";

const longDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));

type Tab = "customs" | "freight";
const isFreightHow = (v: string): v is FreightHow => ["sea-fcl", "sea-lcl", "air", "road"].includes(v) && laneOptions(v as FreightHow).length > 0;

function Closing({ note, href }: { note: string; href: string }) {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 lg:mt-7">
      <p className="max-w-[68ch] text-[15px] text-muted">{note}</p>
      <ButtonLink href={href} size="lg" className="max-lg:w-full">
        See my full price
      </ButtonLink>
    </div>
  );
}

/** Links such as /rates#air open the freight tab on air prices. */
export function RatesView() {
  const [tab, setTab] = useState<Tab>("customs");
  const [how, setHow] = useState<FreightHow>("sea-fcl");

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.slice(1);
      if (isFreightHow(hash)) setHow(hash);
      if (hash === "customs") setTab("customs");
      if (hash === "freight" || isFreightHow(hash)) setTab("freight");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <Tabs.Root value={tab} onValueChange={(v) => setTab(v as Tab)}>
      <CenteredHero
        navy
        title="Rates and customs fees"
        intro={<span className="max-lg:hidden">Official RWAFFA 2026 clearing fees, and freight prices as a guide.</span>}
      >
        <Tabs.List aria-label="Kind of price" className={`${segmentedListOnDark} mt-4 lg:mx-auto lg:mt-7 lg:max-w-[440px]`}>
          <Tabs.Trigger value="customs" className={segmentedTriggerOnDark}>
            Customs fees
          </Tabs.Trigger>
          <Tabs.Trigger value="freight" className={segmentedTriggerOnDark}>
            Freight
          </Tabs.Trigger>
        </Tabs.List>
      </CenteredHero>
      <Container className="pb-10 pt-[18px] lg:pb-14 lg:pt-10">
        <Tabs.Content value="customs" className="outline-none">
          <CustomsFees />
          <Closing note={`Minimum fees, plus 18% VAT. Valid until ${longDate(TARIFF_META.validUntil)}. Duties and taxes are separate, set by the Rwanda Revenue Authority.`} href="/quote?mode=customs" />
        </Tabs.Content>
        <Tabs.Content value="freight" className="outline-none">
          <FreightPrices how={how} onHowChange={setHow} />
          <Closing note={`Guide prices from ${longDate(FREIGHT_META.updated)}. The final price depends on carrier space, cargo, insurance and date. Duties are not included.`} href={`/quote?mode=${how}`} />
        </Tabs.Content>
      </Container>
    </Tabs.Root>
  );
}
