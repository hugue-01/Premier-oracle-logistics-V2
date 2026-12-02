import { site } from "@/lib/site";

/**
 * PLACEHOLDER: draft legal texts. Premier Oracle and its legal adviser must review them.
 * Set LEGAL_REVIEWED to true once approved; until then each page shows a "draft" notice.
 */
export const LEGAL_REVIEWED = false;
export const LEGAL_UPDATED = "2026-12-03";

export type LegalDoc = {
  slug: "privacy" | "terms" | "cookies" | "shipping-policy";
  title: string;
  description: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
};

const contact = `${site.email}, ${site.phone}, ${site.address}`;

export const LEGAL: Record<LegalDoc["slug"], LegalDoc> = {
  privacy: {
    slug: "privacy",
    title: "Privacy policy",
    description: "How Premier Oracle Logistics collects, uses and protects your personal data.",
    intro: `This policy explains what personal data ${site.name} collects through this website, why, and the choices you have. It follows Rwanda's Law No. 058/2021 of 13/10/2021 relating to the protection of personal data and privacy.`,
    sections: [
      {
        heading: "What we collect",
        body: [
          "Details you send in our quote, booking and contact forms: your name, email address, phone number, company, and information about your cargo and shipment.",
          "Tracking numbers you enter on the tracking page.",
          "Basic technical data our hosting provider records to run and secure the site, such as IP address, browser type and the pages requested.",
        ],
      },
      {
        heading: "Why we use it",
        body: [
          "To answer your request, prepare a quote, and arrange and manage your shipment, including customs declarations.",
          "To meet legal obligations, for example customs, tax and accounting records.",
          "To keep the site secure and stop spam and abuse.",
          "We do not sell your personal data or use it for advertising.",
        ],
      },
      {
        heading: "Who we share it with",
        body: [
          "Carriers, ports, warehouses and partner agents who handle your shipment, and the Rwanda Revenue Authority and other authorities where the law requires it.",
          "Service providers that run parts of this site for us: our hosting provider, our email delivery provider (Resend) and our spam protection provider (Cloudflare Turnstile). They process data only on our instructions.",
          "Some of these providers are outside Rwanda. Where data leaves Rwanda, we rely on the safeguards the law requires.",
        ],
      },
      {
        heading: "How long we keep it",
        body: [
          "Enquiries that do not lead to a shipment are deleted after 24 months. Shipment and customs records are kept for as long as tax and customs law requires.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "You can ask to see the personal data we hold about you, correct it, delete it, or object to how we use it. Contact us using the details below and we will reply within 30 days.",
          "If you are not satisfied with our answer, you can complain to the National Cyber Security Authority (NCSA), Rwanda's data protection supervisory authority.",
        ],
      },
      { heading: "Contact", body: [`${site.name}: ${contact}.`] },
    ],
  },
  terms: {
    slug: "terms",
    title: "Terms of use",
    description: "Terms for using the Premier Oracle Logistics website, its estimates and booking forms.",
    intro: `These terms apply to your use of this website. Shipments are governed by the written agreement or trading conditions we confirm with you, not by these terms alone.`,
    sections: [
      {
        heading: "Estimates are not final prices",
        body: [
          "Customs clearing fees shown on this site are the minimum agent fees in the RWAFFA tariff valid from 1 April 2026 to 31 March 2029, plus VAT.",
          "Freight rates are indicative. They depend on carrier space, cargo details, insurance and the date you ship, and become final only when we confirm them in writing.",
          "Customs duties and taxes are set by the Rwanda Revenue Authority and are not included in our estimates.",
        ],
      },
      {
        heading: "Requests and bookings",
        body: [
          "Sending a quote or booking request through this site does not create a contract. A booking is confirmed only when we accept it in writing or by phone.",
        ],
      },
      {
        heading: "Carriage and liability",
        body: [
          "Carriage by sea, air and road is subject to the conditions of the carriers we use and to applicable international conventions, which may limit liability.",
          "We recommend cargo insurance for every shipment and can arrange it on request.",
          "We are not responsible for delays caused by events outside our control, such as port congestion, customs inspections, border closures or weather.",
        ],
      },
      {
        heading: "Using this site",
        body: [
          "Do not misuse the site, for example by submitting false information, trying to access data that is not yours, or automated scraping.",
          "We may update the site, its rates and these terms. The date at the top shows the latest version.",
        ],
      },
      { heading: "Law", body: ["These terms are governed by the laws of the Republic of Rwanda."] },
      { heading: "Contact", body: [`${site.name}: ${contact}.`] },
    ],
  },
  cookies: {
    slug: "cookies",
    title: "Cookie policy",
    description: "Which cookies and similar storage the Premier Oracle Logistics website uses.",
    intro: "We keep cookies and similar storage to a minimum. This page lists what the site stores on your device and why.",
    sections: [
      {
        heading: "Essential storage",
        body: [
          "Your cookie choice is saved in your browser's local storage so we don't ask again on every page.",
          "If spam protection (Cloudflare Turnstile) is active, it may set storage needed to check that a form is sent by a person.",
        ],
      },
      {
        heading: "Analytics",
        body: [
          "The site does not currently use analytics. If we add it, it will run only after you choose \"Accept all\", and we will list it here.",
        ],
      },
      {
        heading: "Changing your choice",
        body: ["Use the button below to clear your choice. The banner will appear again so you can choose differently."],
      },
    ],
  },
  "shipping-policy": {
    slug: "shipping-policy",
    title: "Shipping policy",
    description: "What is included in a Premier Oracle shipment, what you are responsible for, and how delays and claims are handled.",
    intro: "This policy sets out how we handle shipments booked with us. Your written booking confirmation takes precedence where it says something different.",
    sections: [
      {
        heading: "What your price includes",
        body: [
          "Your confirmed quote lists every service included, for example freight, port handling, trucking, clearing fees and delivery.",
          "Customs duties, taxes, inspection fees, storage and demurrage caused by delays outside our control are charged at cost unless the quote says otherwise.",
        ],
      },
      {
        heading: "Your documents",
        body: [
          "You are responsible for giving us complete and accurate documents on time: commercial invoice, packing list, bill of lading or air waybill, and any permits or certificates your goods need.",
          "Missing or incorrect documents can cause delays and extra charges at the port or border.",
        ],
      },
      {
        heading: "Restricted and prohibited goods",
        body: [
          "Tell us in advance if your cargo is dangerous, perishable, high value or needs a permit. We cannot carry goods that are prohibited in Rwanda or in any country on the route.",
        ],
      },
      {
        heading: "Transit times",
        body: [
          "Transit times on this site are typical ranges, not guarantees. We keep you informed if anything changes on the route.",
        ],
      },
      {
        heading: "Damage, loss and claims",
        body: [
          "Check your goods on delivery and note any damage or shortage on the delivery note. Report it to us in writing as soon as possible so we can make a claim with the carrier or insurer in time.",
          "We strongly recommend cargo insurance. Without it, compensation is limited to what the carrier's conditions allow.",
        ],
      },
      { heading: "Contact", body: [`${site.name}: ${contact}.`] },
    ],
  },
};
