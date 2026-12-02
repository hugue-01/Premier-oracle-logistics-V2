import { services as base, type ServiceSlug } from "@/lib/site";

export type ServiceDetail = {
  slug: ServiceSlug;
  title: string;
  short: string;
  icon: string;
  summary: string;
  facts: string[];
  quoteHref: string;
};

const details: Record<ServiceSlug, Omit<ServiceDetail, "slug" | "title" | "short" | "icon">> = {
  "freight-forwarding": {
    summary:
      "We book the carrier, prepare the shipping documents and coordinate every hand-over, from your supplier's warehouse to Kigali.",
    facts: ["Suppliers in China, the Gulf, India, Turkey and Europe", "Consolidation of several suppliers into one shipment", "One contact for the whole journey"],
    quoteHref: "/quote?service=freight-forwarding",
  },
  "air-sea-logistics": {
    summary:
      "Full and shared containers by sea through Dar es Salaam and Mombasa, and air cargo straight to Kigali International.",
    facts: ["20' and 40' containers, or pay per CBM", "Air freight charged on actual or volume weight", "Transit times shown before you book"],
    quoteHref: "/quote?service=air-sea-logistics",
  },
  "ground-transport": {
    summary:
      "Trucking from the coast over the Rusumo and Gatuna borders, regional runs to Goma, Kampala and Bujumbura, and door-to-door delivery in Rwanda.",
    facts: ["Full trucks or shared space", "Central and Northern corridors", "Delivery in Kigali and up-country"],
    quoteHref: "/quote?service=ground-transport",
  },
  "warehousing-distribution": {
    summary:
      "Bonded and local storage while your goods wait for clearance or for your customers, with release and delivery when you need it.",
    facts: ["Bonded warehousing under WH7", "Partial releases as you sell", "Distribution across Rwanda"],
    quoteHref: "/quote?service=warehousing-distribution",
  },
  "customs-clearing": {
    summary:
      "Declarations, tariff classification and release at Rwandan customs, charged at the published RWAFFA 2026 agent fees.",
    facts: ["IM4, T1, WH7, IM5 and export declarations", "Fees fixed by the RWAFFA tariff", "Duties and taxes explained up front"],
    quoteHref: "/quote?service=customs-clearing",
  },
};

export const SERVICES: ServiceDetail[] = base.map((s) => ({ ...s, ...details[s.slug] }));
