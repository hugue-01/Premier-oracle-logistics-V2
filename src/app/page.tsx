import { Hero } from "@/components/home/hero";
import { ClientLogos } from "@/components/home/proof";
import { Services } from "@/components/home/services";
import { Fees } from "@/components/home/fees";
import { HowAndProof } from "@/components/home/how-and-proof";
import { FaqSection } from "@/components/home/faq";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientLogos />
      <Services />
      <Fees />
      <HowAndProof />
      <FaqSection />
    </>
  );
}
