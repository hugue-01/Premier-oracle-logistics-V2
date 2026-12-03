import { Container, Section, SectionHeading, Split } from "@/components/ui/layout";
import { JsonLd } from "@/components/seo/json-ld";
import { FaqAccordion } from "./faq-accordion";

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "How do you calculate customs clearing fees?",
    a: "We charge the agent fees in the RWAFFA tariff, valid from 1 April 2026 to 31 March 2029, plus 18% VAT. The fee depends on your cargo's category and the type of declaration. You can check any fee on our rates page or in the estimator.",
  },
  {
    q: "Are customs duties and taxes included in your price?",
    a: "No. Import duty, VAT on imports and other taxes are set by the Rwanda Revenue Authority from your goods' value and tariff code, and you pay them to the RRA. Send us your invoice and we'll estimate them before your goods arrive.",
  },
  {
    q: "What documents do I need to import into Rwanda?",
    a: "Usually a commercial invoice, a packing list and the bill of lading or air waybill. Some goods, such as food, medicine or chemicals, also need a permit or certificate. Tell us what you're importing and we'll send you the exact list.",
  },
  {
    q: "What do IM4, T1, WH7 and IM5 mean?",
    a: "They are customs declaration types. IM4 imports goods for use in Rwanda. T1 moves goods in transit, for example from the port to Kigali or through Rwanda to a neighbouring country. WH7 places goods in a bonded warehouse. IM5 is a temporary import, such as equipment for a project.",
  },
  {
    q: "How long does a shipment from China to Kigali take?",
    a: "By sea, usually five to seven weeks from the port of loading to your door: about four weeks at sea, then port handling, a few days by road and one to two days for customs. Air cargo usually arrives in under a week.",
  },
  {
    q: "Do you offer discounts for regular shipments?",
    a: "Yes. Under the RWAFFA tariff, clients importing more than 20 containers a month of category A goods can get up to 5% off clearing fees, by written agreement. For freight, regular volumes get a tailored rate; ask us for one.",
  },
  {
    q: "Do you deliver outside Kigali?",
    a: "Yes. We deliver anywhere in Rwanda and run regional trucks to Goma, Kampala and Bujumbura. Off-loading or direct delivery outside Kigali costs 50,000 RWF plus VAT on top of the trucking price.",
  },
];

export function FaqSection() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <Section id="faq" tone="mist">
      <Container>
        <Split
          aside={
            <SectionHeading
              title="Questions importers ask us"
              intro="Can't find yours? Ask us on WhatsApp or call the team."
            />
          }
        >
          <FaqAccordion items={FAQS} />
        </Split>
      </Container>
      <JsonLd data={jsonLd} />
    </Section>
  );
}
