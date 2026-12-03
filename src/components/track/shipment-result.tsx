import {
  Anchor,
  ClipboardCheck,
  FileCheck2,
  House,
  Milestone as BorderIcon,
  Plane,
  PlaneLanding,
  PlaneTakeoff,
  SearchX,
  Ship,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { CorridorLine } from "@/components/corridor-line";
import { Badge } from "@/components/ui/layout";
import { ButtonLink } from "@/components/ui/button";
import type { Shipment } from "@/lib/tracking/types";
import { whatsappLink } from "@/lib/site";

const modeIcon = { sea: Ship, air: Plane, road: Truck };

/** Icon per milestone key; the departure icon follows the transport mode. */
function milestoneIcon(key: string, mode: Shipment["mode"]): LucideIcon {
  const icons: Record<string, LucideIcon> = {
    booked: ClipboardCheck,
    departed: mode === "air" ? PlaneTakeoff : mode === "road" ? Truck : Ship,
    port: Anchor,
    arrived: PlaneLanding,
    border: BorderIcon,
    customs: FileCheck2,
    delivered: House,
  };
  return icons[key] ?? Truck;
}
const modeLabel = { sea: "Sea freight", air: "Air freight", road: "Road freight" };

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "Africa/Kigali" });
const dateTimeFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Africa/Kigali",
});
const d = (iso?: string) => (iso ? dateFmt.format(new Date(iso)) : undefined);
const dt = (iso: string) => dateTimeFmt.format(new Date(iso));

export function ShipmentResult({ s }: { s: Shipment }) {
  const Icon = modeIcon[s.mode];
  const now = s.milestones[s.current];
  const delivered = s.current === s.milestones.length - 1;

  return (
    <article aria-labelledby={`ship-${s.id}`} className="rounded-panel border border-line bg-white">
      <header className="flex flex-col gap-6 border-b-2 border-navy-800 p-6 sm:flex-row sm:items-start sm:justify-between sm:p-8">
        <div>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] text-muted">
            <span className="rounded-control bg-navy-tint px-2 py-0.5 font-mono text-[14px] text-navy-800">{s.id}</span>
            <span className="inline-flex items-center gap-1.5">
              <Icon aria-hidden className="size-4 text-navy-700" />
              {modeLabel[s.mode]}
            </span>
            {s.demo && <Badge tone="red">Sample shipment</Badge>}
          </p>
          <h2 id={`ship-${s.id}`} className="mt-3 text-h3">
            {now.name}
          </h2>
          <p className="mt-1 text-muted">
            {s.origin} to {s.destination}
          </p>
        </div>
        <dl className="grid shrink-0 grid-cols-2 gap-x-8 gap-y-2 text-[15px] sm:text-right">
          <dt className="text-muted">{delivered ? "Delivered" : "Expected"}</dt>
          <dd className="tnum font-semibold text-navy-800">{delivered ? d(now.at) : (d(s.eta) ?? "To be confirmed")}</dd>
          <dt className="text-muted">Last update</dt>
          <dd className="tnum font-semibold text-navy-800">{dt(s.updatedAt)}</dd>
        </dl>
      </header>

      <div className="p-6 sm:p-8">
        <CorridorLine
          label={`Progress of shipment ${s.id}`}
          current={s.current}
          stations={s.milestones.map((m) => ({
            icon: milestoneIcon(m.key, s.mode),
            legMode: s.mode === "sea" && m.key === "departed" ? ("sea" as const) : ("road" as const),
            name: m.name,
            detail: m.at ? `${m.expected ? "Expected " : ""}${d(m.at)}${m.location ? `, ${m.location}` : ""}` : m.location,
          }))}
        />
      </div>

      <div className="grid gap-8 border-t border-line p-6 sm:p-8 lg:grid-cols-12">
        <dl className="space-y-4 lg:col-span-4">
          <div>
            <dt className="text-small text-muted">Cargo</dt>
            <dd className="font-semibold text-navy-800">{s.cargo}</dd>
          </div>
          {s.billOfLading && (
            <div>
              <dt className="text-small text-muted">{s.mode === "air" ? "Air waybill" : "Bill of lading"}</dt>
              <dd className="font-mono text-[15px] text-navy-800">{s.billOfLading}</dd>
            </div>
          )}
          <div className="pt-2">
            <ButtonLink
              href={whatsappLink(`Hello Premier Oracle, I have a question about shipment ${s.id}.`)}
              variant="secondary"
              size="sm"
            >
              Ask about this shipment
            </ButtonLink>
          </div>
        </dl>
        <div className="lg:col-span-8">
          <h3 className="text-lead">Shipment history</h3>
          <ol className="mt-4 border-l border-line">
            {s.events.map((e, i) => (
              <li key={e.at + i} className="relative pb-5 pl-6 last:pb-0">
                <span
                  aria-hidden
                  className={`absolute -left-[5px] top-1.5 size-2.5 rounded-full ${i === 0 ? "bg-red-600" : "bg-navy-200"}`}
                />
                <p className="text-ink">{e.text}</p>
                <p className="tnum text-small text-muted">
                  <time dateTime={e.at}>{dt(e.at)}</time>
                  {e.location ? `, ${e.location}` : ""}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </article>
  );
}

export function NotFound({ id }: { id: string }) {
  return (
    <div role="status" className="flex gap-4 rounded-panel border border-line bg-mist p-6">
      <SearchX aria-hidden className="mt-0.5 size-6 shrink-0 text-navy-700" />
      <div>
        <p className="font-semibold text-navy-800">
          No shipment found for <span className="font-mono">{id}</span>
        </p>
        <p className="mt-1 max-w-[60ch] text-muted">
          Check the number on your booking confirmation. It starts with PO, or use your bill of lading or air waybill
          number. If it still doesn&apos;t show, we&apos;ll look it up for you.
        </p>
        <ButtonLink
          href={whatsappLink(`Hello Premier Oracle, I can't find my shipment ${id} on the tracking page.`)}
          variant="whatsapp"
          size="sm"
          className="mt-4"
        >
          Ask us on WhatsApp
        </ButtonLink>
      </div>
    </div>
  );
}
