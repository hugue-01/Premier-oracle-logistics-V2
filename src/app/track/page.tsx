import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/layout";
import { Button } from "@/components/ui/button";
import { NotFound, ShipmentDetails, ShipmentTimeline } from "@/components/track/shipment-result";
import { demoEnabled, lookup, parseIds } from "@/lib/tracking";
import { DEMO_IDS } from "@/lib/tracking/demo";

export const metadata: Metadata = {
  alternates: { canonical: "/track" },
  title: "Track a shipment",
  description: "Track your Premier Oracle shipment by tracking number, bill of lading or air waybill.",
  robots: { index: true, follow: true },
};

const MAX_INPUT = 220;

function TrackForm({ value }: { value: string }) {
  return (
    <form action="/track" method="get" role="search">
      <label htmlFor="track-id" className="text-[15px] font-bold text-navy-800">
        Tracking number
      </label>
      <div className="mt-1.5 grid grid-cols-[1fr_auto] gap-2 lg:gap-2.5">
        <input
          id="track-id"
          name="id"
          defaultValue={value}
          required
          maxLength={MAX_INPUT}
          autoComplete="off"
          placeholder="PO-2026-004817"
          className="h-[52px] min-w-0 rounded-control border border-edge bg-white px-3.5 text-[16px] font-medium text-ink placeholder:font-normal placeholder:text-muted focus:border-navy-800 focus:outline-2 focus:outline-offset-0 focus:outline-navy-800"
        />
        <Button type="submit" size="lg">
          Track
        </Button>
      </div>
      <p className="mt-2 text-[15px] text-muted">A bill of lading or air waybill number works too. Separate several with commas.</p>
    </form>
  );
}

function SampleHint() {
  return (
    <p className="mt-4 text-[15px] text-muted">
      No live shipments yet. Try a sample:{" "}
      {DEMO_IDS.map((id, i) => (
        <span key={id}>
          {i > 0 && " or "}
          <Link href={`/track?id=${id}`} className="font-semibold text-navy-800 underline underline-offset-4">
            {id}
          </Link>
        </span>
      ))}
    </p>
  );
}

export default async function TrackPage({ searchParams }: { searchParams: Promise<{ id?: string | string[] }> }) {
  const { id } = await searchParams;
  const raw = Array.isArray(id) ? id[0] : id;
  const ids = parseIds(raw);
  const results = await lookup(ids);
  const single = results.length === 1 ? results[0].shipment : null;

  return (
    <div className="-mt-[72px] pt-[72px] lg:bg-mist">
      <Container className="grid items-start gap-x-16 gap-y-7 py-6 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:py-14">
        <div>
          <h1 className="mb-4 text-[32px] lg:mb-6 lg:text-[54px]">Track a shipment</h1>
          <TrackForm key={raw} value={raw ?? ""} />
          {demoEnabled() && !results.length && <SampleHint />}
        </div>
        <div className="grid gap-6 lg:col-start-2 lg:row-span-2 lg:row-start-1" aria-live="polite">
          {raw !== undefined && !ids.length && <NotFound id={raw.trim() || "an empty search"} />}
          {results.map((r) =>
            r.shipment ? (
              <div key={r.id}>
                <ShipmentTimeline s={r.shipment} />
                {!single && <div className="mt-4"><ShipmentDetails s={r.shipment} /></div>}
              </div>
            ) : (
              <NotFound key={r.id} id={r.id} />
            ),
          )}
        </div>
        {single && <ShipmentDetails s={single} />}
      </Container>
    </div>
  );
}
