import { SearchX } from "lucide-react";
import { CorridorLine } from "@/components/corridor-line";
import { Badge } from "@/components/ui/layout";
import { ButtonLink } from "@/components/ui/button";
import { PriceList } from "@/components/ui/lists";
import { WhatsAppGlyph } from "@/components/ui/whatsapp-glyph";
import type { Milestone, Shipment } from "@/lib/tracking/types";
import { whatsappLink } from "@/lib/site";

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", timeZone: "Africa/Kigali" });
const timeFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Africa/Kigali",
});
const time = (iso: string) => timeFormat.format(new Date(iso));
const MODE: Record<Shipment["mode"], string> = { sea: "Sea freight", air: "Air freight", road: "Road freight" };
const date = (iso?: string) => (iso ? dateFormat.format(new Date(iso)) : "To be confirmed");
const when = (m: Milestone) => (m.at ? `${m.expected ? "Expected " : ""}${date(m.at)}` : m.location);
const isDelivered = (s: Shipment) => s.current === s.milestones.length - 1;

/** Where the cargo is now, then every step of the journey. */
export function ShipmentTimeline({ s }: { s: Shipment }) {
  return (
    <article className="max-lg:border-t-2 max-lg:border-navy-800 max-lg:pt-5 lg:rounded-panel lg:border lg:border-line lg:bg-white lg:p-7">
      {s.demo && <Badge className="mb-3">Sample shipment {s.id}</Badge>}
      <h2 className="text-[28px] lg:text-[32px]">{s.milestones[s.current].name}</h2>
      {!isDelivered(s) && <p className="mt-2 text-muted lg:hidden">Expected on {date(s.eta)}</p>}
      <CorridorLine
        vertical
        label={`Progress of shipment ${s.id}`}
        current={s.current}
        stations={s.milestones.map((m) => ({ name: m.name, detail: when(m) }))}
        className="mt-5 lg:mt-6"
      />
    </article>
  );
}

function History({ s }: { s: Shipment }) {
  if (!s.events.length) return null;
  return (
    <section className="mt-7">
      <h3 className="text-[20px]">Shipment history</h3>
      <ol className="mt-3">
        {s.events.map((e) => (
          <li key={e.at + e.text} className="border-b border-line py-3">
            <span className="block leading-[1.4]">{e.text}</span>
            <span className="text-[15px] text-muted">
              <time dateTime={e.at}>{time(e.at)}</time>
              {e.location && `, ${e.location}`}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ShipmentDetails({ s }: { s: Shipment }) {
  return (
    <div>
      <PriceList
        label={`Details of shipment ${s.id}`}
        rows={[
          { label: "Route", value: `${s.origin.split(",")[0]} to ${s.destination.split(",")[0]}` },
          { label: "Transport", value: MODE[s.mode] },
          { label: "Cargo", value: s.cargo, wrap: true },
          ...(s.billOfLading ? [{ label: s.mode === "air" ? "Air waybill" : "Bill of lading", value: s.billOfLading }] : []),
          { label: isDelivered(s) ? "Delivered" : "Expected", value: date(isDelivered(s) ? s.milestones[s.current].at : s.eta) },
          { label: "Last update", value: time(s.updatedAt) },
        ]}
      />
      <History s={s} />
      <ButtonLink
        href={whatsappLink(`Hello Premier Oracle, I have a question about shipment ${s.id}.`)}
        variant="secondary"
        size="lg"
        className="mt-6 max-lg:w-full"
      >
        <WhatsAppGlyph className="size-5 text-[#128c4a]" />
        Ask about this shipment
      </ButtonLink>
    </div>
  );
}

export function NotFound({ id }: { id: string }) {
  return (
    <div className="flex gap-4 rounded-panel border border-line bg-white p-5 lg:p-7">
      <SearchX aria-hidden className="mt-0.5 size-6 shrink-0 text-navy-800" />
      <div className="min-w-0">
        <h2 className="text-[20px] [overflow-wrap:anywhere]">No shipment found for {id}</h2>
        <p className="mt-2 text-muted">Check the number on your booking confirmation, or ask us to look it up.</p>
        <ButtonLink
          href={whatsappLink(`Hello Premier Oracle, I can't find my shipment ${id} on the tracking page.`)}
          variant="whatsapp"
          className="mt-4"
        >
          Ask on WhatsApp
        </ButtonLink>
      </div>
    </div>
  );
}
