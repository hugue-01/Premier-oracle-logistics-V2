import { Container, Section, SectionHeading } from "@/components/ui/layout";
import { Hero } from "@/components/home/hero";
import { Services } from "@/components/home/services";
import { FeeChecker } from "@/components/home/fee-checker";
import { CorridorMap } from "@/components/home/corridor-map";
import { AfterBooking, BookingWays } from "@/components/home/booking";
import { Industries, WhyUs } from "@/components/home/why-and-industries";
import { ClientLogos, Metrics, Testimonials } from "@/components/home/proof";
import { FaqSection } from "@/components/home/faq";
import { ClosingCta } from "@/components/home/closing-cta";

// Section backgrounds alternate white / mist, following the Stitch layout.
export default function Home() {
  return (
    <>
      <Hero />
      {/* Proof sections render only once real data exists in src/data/company.ts */}
      <ClientLogos />
      <Services />
      <Section tone="mist" id="clearing-fees">
        <Container className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <SectionHeading
            className="lg:col-span-5"
            title="Check official customs clearing fees"
            intro="Our fees follow the RWAFFA 2026 tariff for Rwandan customs agents. Pick your cargo and declaration type to see the published fee before you book."
          />
          <div className="lg:col-span-7">
            <FeeChecker />
          </div>
        </Container>
      </Section>
      <Metrics />
      <BookingWays />
      <AfterBooking />
      <CorridorMap />
      <Industries />
      <WhyUs />
      <Testimonials />
      <FaqSection />
      <ClosingCta />
    </>
  );
}
