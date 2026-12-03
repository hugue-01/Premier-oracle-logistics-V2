import type { Metadata } from "next";
import Link from "next/link";
import { Truck } from "lucide-react";
import { Container, Section } from "@/components/ui/layout";
import { NotFound, ShipmentResult } from "@/components/track/shipment-result";
import { demoEnabled, lookup, parseIds, MAX_IDS } from "@/lib/tracking";
import { DEMO_IDS } from "@/lib/tracking/demo";

export const metadata: Metadata = {
  alternates: { canonical: "/track" },
  title: "Track a shipment",
  description: "Track your Premier Oracle shipment by tracking number, bill of lading or air waybill.",
  robots: { index: true, follow: true },
};

export default async function TrackPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { id: raw } = await searchParams;
  const ids = parseIds(raw);
  const results = ids.length ? await lookup(ids) : [];
  const showDemo = demoEnabled();

  return (
    <>
      <section className="bg-navy-800 text-white">
        <Container className="py-12 lg:py-16">
          <div className="max-w-3xl">
            <h1 className="text-[2rem] text-white sm:text-h1">Track a shipment</h1>
            <p className="mt-4 max-w-[38rem] text-lead leading-relaxed text-white/80">
              Enter your Premier Oracle tracking number, bill of lading or air waybill number to see where your cargo is
              on the corridor.
            </p>

            <form
              action="/track"
              method="get"
              role="search"
              aria-label="Track a shipment"
              className="mt-8 flex flex-col gap-2 rounded-panel bg-white p-2 shadow-float focus-within:ring-2 focus-within:ring-red-400 focus-within:ring-offset-2 focus-within:ring-offset-navy-800 sm:flex-row sm:items-center"
            >
              <label htmlFor="track-id" className="sr-only">
                Tracking, bill of lading or air waybill number
              </label>
              <Truck aria-hidden className="ml-3 hidden size-5 shrink-0 text-muted sm:block" />
              <input
                id="track-id"
                name="id"
                defaultValue={raw ?? ""}
                required
                maxLength={220}
                autoComplete="off"
                placeholder="For example: PO-2026-004817"
                aria-describedby="track-hint"
                className="h-12 min-w-0 flex-1 bg-transparent px-3 font-mono text-[16px] text-ink placeholder:font-sans placeholder:text-muted focus:outline-none sm:px-1"
              />
              <button
                type="submit"
                className="h-12 shrink-0 rounded-control bg-red-600 px-8 font-title text-[16px] font-semibold text-white transition-colors hover:bg-red-700"
              >
                Track
              </button>
            </form>
            <p id="track-hint" className="mt-3 text-[14px] text-white/70">
              Tracking several shipments? Separate up to {MAX_IDS} numbers with commas.
            </p>

            {showDemo && (
              <p className="mt-4 text-[14px] text-white/70">
                No live shipments yet. Try a sample:{" "}
                {DEMO_IDS.map((d, i) => (
                  <span key={d}>
                    {i > 0 && " or "}
                    <Link href={`/track?id=${d}`} className="font-mono text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
                      {d}
                    </Link>
                  </span>
                ))}
                {", or "}
                <Link href={`/track?id=${DEMO_IDS.join(",")}`} className="font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
                  both at once
                </Link>
                .
              </p>
            )}
          </div>
        </Container>
      </section>

      {raw !== undefined && (
        <Section tone="mist" className="py-10 lg:py-14" aria-live="polite">
          <Container className="space-y-8">
            {ids.length === 0 ? (
              <NotFound id={raw.trim() || "an empty search"} />
            ) : (
              results.map((r) => (r.shipment ? <ShipmentResult key={r.id} s={r.shipment} /> : <NotFound key={r.id} id={r.id} />))
            )}
          </Container>
        </Section>
      )}
    </>
  );
}
