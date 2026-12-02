import type { Metadata } from "next";
import Link from "next/link";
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
      <Container className="pb-10 pt-12 lg:pb-12 lg:pt-16">
        <div className="max-w-3xl">
          <h1 className="text-[2.5rem] sm:text-h1">Track a shipment</h1>
          <p className="mt-5 max-w-[38rem] text-lead leading-relaxed text-muted">
            Enter your Premier Oracle tracking number, bill of lading or air waybill number.
          </p>

          <form action="/track" method="get" role="search" className="mt-8">
            <label htmlFor="track-id" className="text-[15px] font-semibold text-navy-800">
              Tracking number
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <input
                id="track-id"
                name="id"
                defaultValue={raw ?? ""}
                required
                maxLength={220}
                autoComplete="off"
                placeholder="For example: PO-2026-004817"
                aria-describedby="track-hint"
                className="tnum h-14 min-w-0 flex-1 rounded-control border border-line bg-mist px-4 text-[17px] text-ink placeholder:text-muted focus:border-navy-700 focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                className="font-semiwide h-14 shrink-0 rounded-control bg-red-600 px-7 text-[16px] font-semibold text-white transition-colors hover:bg-red-700"
              >
                Track
              </button>
            </div>
            <p id="track-hint" className="mt-2 text-small text-muted">
              Tracking several shipments? Separate up to {MAX_IDS} numbers with commas.
            </p>
          </form>

          {showDemo && (
            <p className="mt-6 text-[15px] text-muted">
              No live shipments yet. To see how tracking works, try a sample:{" "}
              {DEMO_IDS.map((d, i) => (
                <span key={d}>
                  {i > 0 && " or "}
                  <Link href={`/track?id=${d}`} className="tnum font-semibold text-navy-800 underline decoration-navy-200 underline-offset-4 hover:decoration-navy-800">
                    {d}
                  </Link>
                </span>
              ))}
              {", or "}
              <Link href={`/track?id=${DEMO_IDS.join(",")}`} className="font-semibold text-navy-800 underline decoration-navy-200 underline-offset-4 hover:decoration-navy-800">
                both at once
              </Link>
              .
            </p>
          )}
        </div>
      </Container>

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
