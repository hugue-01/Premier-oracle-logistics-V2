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
    line: "Carrier booking, documents and every hand-over.",
    facts: ["Suppliers in China, the Gulf, India, Turkey and Europe", "Several suppliers in one shipment", "One contact for the whole journey"],
    quoteHref: "/quote?service=freight-forwarding",
  },
  "air-sea-logistics": {
    summary: "Full or shared containers via Dar es Salaam and Mombasa, and air cargo straight to Kigali.",
    line: "Full or shared containers by sea. Air cargo straight to Kigali.",
    facts: ["20 and 40 foot containers, or shared space", "Air cargo straight to Kigali", "Transit times shown before you book"],
    quoteHref: "/quote?service=air-sea-logistics",
  },
  "ground-transport": {
    summary: "Trucks from the coast to Kigali, regional runs, and delivery anywhere in Rwanda.",
    line: "Trucks from Dar es Salaam and Mombasa.",
    facts: ["Full trucks or shared space", "Central and Northern corridors", "Delivery in Kigali and up-country"],
    quoteHref: "/quote?service=ground-transport",
  },
  "warehousing-distribution": {
    summary: "Bonded and local storage, with release and delivery when you need it.",
    line: "Bonded and local storage, released as you sell.",
    facts: ["Bonded warehousing", "Partial releases as you sell", "Distribution across Rwanda"],
    quoteHref: "/quote?service=warehousing-distribution",
  },
  "customs-clearing": {
    summary: "Declarations, classification and release at Rwandan customs, at published RWAFFA 2026 fees.",
    line: "Declarations at published RWAFFA fees.",
    facts: ["Import, transit, storage and export declarations", "Fees fixed by the RWAFFA tariff", "Duties and taxes explained up front"],
    quoteHref: "/quote?service=customs-clearing",
  },
};

export const SERVICES: ServiceDetail[] = base.map((s) => ({ ...s, ...details[s.slug] }));
