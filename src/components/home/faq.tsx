import { Container, Section, SectionHeading, Split } from "@/components/ui/layout";
import { JsonLd } from "@/components/seo/json-ld";
import { FaqAccordion } from "./faq-accordion";

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "How do you calculate customs clearing fees?",
    a: "We charge the RWAFFA 2026 agent fees plus 18% VAT. The fee depends on your cargo category and declaration type. Check any fee on the rates page.",
  },
  {
    q: "Are customs duties and taxes included in your price?",
    a: "No. Duties and taxes are set by the Rwanda Revenue Authority and paid to the RRA. Send us your invoice and we'll estimate them in advance.",
  },
  {
    q: "What documents do I need to import into Rwanda?",
    a: "Usually a commercial invoice, packing list and bill of lading or air waybill. Food, medicine and chemicals may also need a permit. Tell us your goods and we'll send the exact list.",
  },
  {
    q: "What do IM4, T1, WH7 and IM5 mean?",
    a: "Customs declaration types. IM4: import for use in Rwanda. T1: goods in transit. WH7: bonded warehouse. IM5: temporary import, such as project equipment.",
  },
  {
    q: "How long does a shipment from China to Kigali take?",
    a: "By sea, usually five to seven weeks door to door. By air, usually under a week.",
  },
  {
    q: "Do you offer discounts for regular shipments?",
    a: "Yes. Over 20 containers a month of category A goods can get up to 5% off clearing fees. Regular freight volumes get a tailored rate.",
  },
  {
    q: "Do you deliver outside Kigali?",
    a: "Yes, anywhere in Rwanda, plus Goma, Kampala and Bujumbura. Delivery outside Kigali adds 50,000 RWF plus VAT.",
  },
];

export function FaqSection() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <Section id="faq">
      <Container>
        <Split
          aside={
            <SectionHeading
              title="Common questions"
              intro="Not here? Ask us on WhatsApp."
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
