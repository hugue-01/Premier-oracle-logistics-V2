import { Container, Section, SectionHeading } from "@/components/ui/layout";
import { Hero } from "@/components/home/hero";
import { Services } from "@/components/home/services";
import { FeeChecker } from "@/components/home/fee-checker";
import { CorridorMap } from "@/components/home/corridor-map";
import { Booking } from "@/components/home/booking";
import { Industries, WhyUs } from "@/components/home/why-and-industries";
import { ClientLogos, Metrics, Testimonials } from "@/components/home/proof";
import { FaqSection } from "@/components/home/faq";
import { ClosingCta } from "@/components/home/closing-cta";

export default function Home() {
  return (
    <>
      <Hero />
      {/* Proof sections render only once real data exists in src/data/company.ts */}
      <ClientLogos />
      <Services />
      <Section tone="mist" id="clearing-fees">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <SectionHeading
            className="lg:col-span-4"
            title="Check a clearing fee now"
            intro="Our fees follow the RWAFFA 2026 tariff for Rwandan customs agents. Pick your cargo and declaration to see the fee."
          />
          <div className="lg:col-span-8">
            <FeeChecker />
          </div>
        </Container>
      </Section>
      <Metrics />
      <Booking />
      <CorridorMap />
      <Industries />
      <WhyUs />
      <Testimonials />
      <FaqSection />
      <ClosingCta />
    </>
  );
}
