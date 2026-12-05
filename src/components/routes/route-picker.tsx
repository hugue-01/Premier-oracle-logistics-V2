"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { CorridorLine } from "@/components/corridor-line";
import { ButtonLink } from "@/components/ui/button";
import { segmentedList, segmentedTrigger } from "@/components/ui/segmented-tabs";

const ROUTES = [
  {
    id: "central",
    tab: "Central",
    title: "Dar es Salaam to Kigali",
    note: "About 1,500 km, 3–5 days by road",
    href: "/quote?lane=fcl-sha-dar",
    stops: [
      { name: "Dar es Salaam", detail: "Your container lands here" },
      { name: "Isaka", detail: "Inland Tanzania" },
      { name: "Rusumo border", detail: "Into Rwanda" },
      { name: "Kigali", detail: "Customs, then your door" },
    ],
  },
  {
    id: "northern",
    tab: "Northern",
    title: "Mombasa to Kigali",
    note: "About 1,700 km, 4–6 days by road",
    href: "/quote?lane=fcl-nsa-mba",
    stops: [
      { name: "Mombasa", detail: "Your container lands here" },
      { name: "Kampala", detail: "Through Kenya and Uganda" },
      { name: "Gatuna border", detail: "Into Rwanda" },
      { name: "Kigali", detail: "Customs, then your door" },
    ],
  },
  {
    id: "air",
    tab: "Air",
    title: "Flown straight to Kigali",
    note: "2–7 days, depending on the city",
    href: "/quote?mode=air",
    stops: [
      { name: "Your supplier's city", detail: "Asia, the Gulf, India or Europe" },
      { name: "Kigali International", detail: "Your cargo lands here" },
      { name: "Your door", detail: "After customs" },
    ],
  },
];

/** Phones: one route at a time, drawn as a line of stops. */
export function RoutePicker() {
  return (
    <Tabs.Root defaultValue={ROUTES[0].id}>
      <Tabs.List aria-label="Route" className={segmentedList}>
        {ROUTES.map((r) => (
          <Tabs.Trigger key={r.id} value={r.id} className={segmentedTrigger}>
            {r.tab}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {ROUTES.map((r) => (
        <Tabs.Content key={r.id} value={r.id} className="mt-[18px] outline-none">
          <div className="rounded-panel border border-line p-5">
            <h2 className="text-[22px]">{r.title}</h2>
            <p className="mb-5 mt-1 text-[16px] text-muted">{r.note}</p>
            <CorridorLine label={r.title} stations={r.stops} vertical />
          </div>
          <ButtonLink href={r.href} size="lg" className="mt-[18px] w-full">
            Price this route
          </ButtonLink>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
