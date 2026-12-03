import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { RouteGlobe } from "@/components/home/route-globe";

const legend = [
  { label: "Sea", swatch: "h-0.5 w-5 bg-red-400" },
  { label: "Road", swatch: "h-0.5 w-5 bg-white" },
  { label: "Air", swatch: "h-0 w-5 border-t-2 border-dashed border-navy-200" },
];

export function Hero() {
  return (
    // Pulls up under the transparent header so the bar sits on the navy at the top of the page.
    <section className="relative -mt-[72px] flex items-center overflow-hidden bg-navy-800 text-white lg:min-h-svh">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(70%_70%_at_85%_40%,var(--color-navy-700),transparent_70%)]"
      />
      <Container className="relative w-full pb-16 pt-[calc(72px+3rem)] lg:pb-20 lg:pt-[calc(72px+4rem)]">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h1 className="text-[2.6rem] text-white sm:text-h1 xl:text-display">
              From the port of loading to your door in Kigali
            </h1>
            <p className="mt-6 max-w-[30rem] text-lead leading-relaxed text-white/75">
              Sea, air and road freight, cleared and delivered. See the customs fee before you book.
            </p>

            <div className="mt-9 flex max-w-[34rem] flex-col gap-4">
              <ButtonLink href="/quote" size="lg" className="sm:self-start">
                Get an instant quote
              </ButtonLink>
              <form action="/track" method="get" role="search" aria-label="Track a shipment">
                <label htmlFor="hero-track" className="sr-only">
                  Tracking or B/L number
                </label>
                <div className="flex gap-2 rounded-full border border-white/20 bg-white/10 p-1.5 focus-within:border-white/60">
                  <input
                    id="hero-track"
                    name="id"
                    required
                    autoComplete="off"
                    placeholder="Tracking or B/L number"
                    className="tnum h-11 min-w-0 flex-1 rounded-full bg-transparent px-4 text-[16px] text-white placeholder:text-white/55 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="font-semiwide h-11 shrink-0 rounded-full bg-white px-6 text-[15px] font-semibold text-navy-800 transition-colors hover:bg-navy-100"
                  >
                    Track
                  </button>
                </div>
              </form>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-[460px] lg:col-span-5 lg:max-w-none">
            <RouteGlobe className="aspect-square w-full" />
            <figcaption className="mt-2 flex items-center justify-center gap-5 text-[13px] text-white/70">
              {legend.map((l) => (
                <span key={l.label} className="inline-flex items-center gap-2">
                  <span aria-hidden className={l.swatch} />
                  {l.label}
                </span>
              ))}
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
