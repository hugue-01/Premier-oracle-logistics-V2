import { Anchor, Clock, FileCheck2, House, Milestone, Ship, Truck, Waves } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { Photo } from "@/components/ui/photo";
import { CorridorLine, type Station } from "@/components/corridor-line";
import { PHOTOS } from "@/data/photos";

// Typical ranges for the Central Corridor. PLACEHOLDER: confirm with Premier Oracle.
const route: Station[] = [
  {
    name: "Port of loading",
    detail: "China, Dubai, India, Turkey, Europe",
    icon: Ship,
    leg: "About 4 weeks by sea",
    legShort: "4 weeks",
    legMode: "sea",
    legIcon: Waves,
  },
  {
    name: "Dar es Salaam",
    detail: "Port handling and transit documents",
    icon: Anchor,
    leg: "2–4 days by road",
    legShort: "2–4 days",
    legMode: "road",
    legIcon: Truck,
  },
  {
    name: "Rusumo border",
    detail: "Tanzania–Rwanda one-stop border post",
    icon: Milestone,
    leg: "Same day",
    legMode: "road",
    legIcon: Clock,
  },
  {
    name: "Customs, Kigali",
    detail: "Declaration, duties and release",
    icon: FileCheck2,
    leg: "1–2 days",
    legMode: "road",
    legIcon: Clock,
  },
  { name: "Your door", detail: "Delivered anywhere in Rwanda", icon: House },
];

export function Hero() {
  return (
    <section className="bg-navy-800 text-white">
      <Container className="pb-14 pt-12 lg:pb-16 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7">
            <h1 className="text-[2rem] text-white sm:text-h1 lg:text-display">
              From the port of loading to your door in Kigali
            </h1>
            <p className="mt-5 max-w-[36rem] text-lead leading-relaxed text-white/80">
              Freight forwarding and customs clearing into Rwanda from China, Dubai, India, Turkey and Europe. You see
              the customs fees before you book.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <ButtonLink href="/quote" size="lg">
                Get an instant quote
              </ButtonLink>
              <p className="font-display text-lead text-white/85">
                Your Cargo. <span className="text-red-400">Our Priority.</span>
              </p>
            </div>

            <form
              action="/track"
              method="get"
              role="search"
              aria-label="Track a shipment"
              className="mt-8 flex max-w-[34rem] items-center gap-2 rounded-panel bg-white p-2 shadow-float focus-within:ring-2 focus-within:ring-red-400 focus-within:ring-offset-2 focus-within:ring-offset-navy-800"
            >
              <label htmlFor="hero-track" className="sr-only">
                Tracking, bill of lading or air waybill number
              </label>
              <Truck aria-hidden className="ml-2 size-5 shrink-0 text-muted" />
              <input
                id="hero-track"
                name="id"
                required
                autoComplete="off"
                placeholder="Tracking or B/L number"
                className="h-12 min-w-0 flex-1 bg-transparent px-1 font-mono text-[15px] text-ink placeholder:font-sans placeholder:text-muted focus:outline-none"
              />
              <button
                type="submit"
                className="h-12 shrink-0 rounded-control bg-navy-800 px-6 font-title text-[15px] font-semibold text-white transition-colors hover:bg-navy-700"
              >
                Track
              </button>
            </form>
          </div>

          {/* Shown at the photo's own shape and no wider than its real size, so it is never enlarged */}
          <div className="lg:col-span-5">
            <Photo
              photo={PHOTOS.heroPort}
              priority
              onDark
              sizes="(min-width: 1024px) 500px, 100vw"
              className="mx-auto w-full max-w-[560px]"
              style={{ aspectRatio: `${PHOTOS.heroPort.width} / ${PHOTOS.heroPort.height}` }}
            />
          </div>
        </div>

        <div className="mt-14 border-t border-white/15 pt-10 lg:mt-16">
          <p className="mb-8 text-[15px] text-white/70">How a typical container reaches Kigali on the Central Corridor</p>
          <CorridorLine label="Typical route to Kigali" stations={route} animate onDark />
        </div>
      </Container>
    </section>
  );
}
