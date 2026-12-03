import { services as base, type ServiceSlug } from "@/lib/site";

export type ServiceDetail = {
  slug: ServiceSlug;
  title: string;
  short: string;
  icon: string;
  summary: string;
  /** One line for the services grid. */
  line: string;
  facts: string[];
  quoteHref: string;
};

const details: Record<ServiceSlug, Omit<ServiceDetail, "slug" | "title" | "short" | "icon">> = {
  "freight-forwarding": {
    summary: "We book the carrier, prepare the documents and manage every hand-over to Kigali.",
    line: "Carrier booking, documents and every hand-over, handled for you.",
    facts: ["Suppliers in China, the Gulf, India, Turkey and Europe", "Consolidation of several suppliers into one shipment", "One contact for the whole journey"],
    quoteHref: "/quote?service=freight-forwarding",
  },
  "air-sea-logistics": {
    summary: "Full or shared containers via Dar es Salaam and Mombasa, and air cargo straight to Kigali.",
    line: "Full or shared containers by sea. Air cargo straight to Kigali.",
    facts: ["20' and 40' containers, or pay per CBM", "Air freight charged on actual or volume weight", "Transit times shown before you book"],
    quoteHref: "/quote?service=air-sea-logistics",
  },
  "ground-transport": {
    summary: "Trucks from the coast to Kigali, regional runs, and delivery anywhere in Rwanda.",
    line: "Trucks from Dar es Salaam and Mombasa to anywhere in Rwanda.",
    facts: ["Full trucks or shared space", "Central and Northern corridors", "Delivery in Kigali and up-country"],
    quoteHref: "/quote?service=ground-transport",
  },
  "warehousing-distribution": {
    summary: "Bonded and local storage, with release and delivery when you need it.",
    line: "Bonded and local storage, released as you sell.",
    facts: ["Bonded warehousing under WH7", "Partial releases as you sell", "Distribution across Rwanda"],
    quoteHref: "/quote?service=warehousing-distribution",
  },
  "customs-clearing": {
    summary: "Declarations, classification and release at Rwandan customs, at published RWAFFA 2026 fees.",
    line: "Declarations and release at published RWAFFA 2026 fees.",
    facts: ["IM4, T1, WH7, IM5 and export declarations", "Fees fixed by the RWAFFA tariff", "Duties and taxes explained up front"],
    quoteHref: "/quote?service=customs-clearing",
  },
};

export const SERVICES: ServiceDetail[] = base.map((s) => ({ ...s, ...details[s.slug] }));
