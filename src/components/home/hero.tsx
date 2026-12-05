import { Container } from "@/components/ui/layout";
import { PriceCard } from "@/components/home/price-card";
import { RouteGlobe } from "@/components/home/route-globe";

export function Hero() {
  return (
    // Pulls up under the transparent header so the bar sits on the navy at the top of the page.
    <section className="-mt-[72px] bg-navy-800 pb-8 pt-[92px] text-white lg:pb-12 lg:pt-[96px]">
      <Container>
        <div className="grid items-center lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="text-[36px] leading-[1.1] text-white sm:text-[48px] xl:text-[64px]">
              From the port of loading to your door in Kigali
            </h1>
            <p className="mt-3 text-[#c9d4ec] lg:mt-5 lg:text-lead">Sea, air and road freight, cleared and delivered.</p>
          </div>
          <RouteGlobe className="mx-auto hidden aspect-square w-full max-w-[390px] lg:block" />
        </div>
        <PriceCard className="mt-6 lg:mt-8" />
      </Container>
    </section>
  );
}
