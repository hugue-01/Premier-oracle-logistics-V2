import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { CorridorLine, type Station } from "@/components/corridor-line";

// Typical ranges for the Central Corridor. PLACEHOLDER: confirm with Premier Oracle.
const route: Station[] = [
  { name: "Port of loading", detail: "Shanghai, Guangzhou, Dubai, Mumbai", leg: "About 4 weeks by sea" },
  { name: "Dar es Salaam", detail: "Port handling and transit documents", leg: "2–4 days by road" },
  { name: "Rusumo border", detail: "Tanzania–Rwanda one-stop border post", leg: "Same day" },
  { name: "Customs, Kigali", detail: "Declaration, duties and release", leg: "1–2 days" },
  { name: "Your door", detail: "Delivered anywhere in Rwanda" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-800 text-white">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(80%_60%_at_100%_0%,var(--color-navy-700),transparent_70%)]"
      />
      <Container className="relative pb-14 pt-16 lg:pb-20 lg:pt-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 xl:col-span-8">
            <h1 className="text-[2.6rem] text-white sm:text-h1 lg:text-display">
              From the port of loading to your door in Kigali
            </h1>
            <p className="mt-6 max-w-[34rem] text-lead leading-relaxed text-white/75">
              We ship your cargo by sea, air or road, clear it through Rwandan customs and deliver it. You see the
              customs fees before you book.
            </p>
          </div>

          <div className="lg:col-span-5 xl:col-span-4">
            <ButtonLink href="/quote" size="lg" className="w-full">
              Get an instant quote
            </ButtonLink>
            <form action="/track" method="get" className="mt-6" role="search" aria-label="Track a shipment">
              <label htmlFor="hero-track" className="text-[15px] font-semibold text-white">
                Track a shipment
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="hero-track"
                  name="id"
                  required
                  autoComplete="off"
                  placeholder="Tracking or B/L number"
                  className="tnum h-14 min-w-0 flex-1 rounded-control border border-white/25 bg-white/10 px-4 text-[16px] text-white placeholder:text-white/50 focus:border-white focus:bg-white/15 focus:outline-none"
                />
                <button
                  type="submit"
                  className="font-semiwide h-14 shrink-0 rounded-control border border-white/45 px-5 text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-navy-800"
                >
                  Track
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-16 border-t border-white/15 pt-10 lg:mt-20">
          <p className="mb-8 text-[15px] text-white/60">How a typical container reaches Kigali on the Central Corridor</p>
          <CorridorLine label="Typical route to Kigali" stations={route} animate onDark />
        </div>
      </Container>
    </section>
  );
}
