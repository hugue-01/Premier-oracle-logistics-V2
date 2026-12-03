"use client";

import { Info, MessageCircle, Printer, TriangleAlert } from "lucide-react";
import type { Estimate, Line } from "@/lib/pricing";
import { money } from "@/lib/format";
import { cn } from "@/lib/cn";
import { ButtonLink, Button } from "@/components/ui/button";

/** "Per declaration", or "3 × 20' container at USD 3,200" */
function quantityText(l: Line) {
  const unit = l.unit.replace(/^per /, "");
  if (l.quantity === 1) return l.unit.startsWith("per ") ? `Per ${unit}` : `1 × ${unit}`;
  const at = l.unitAmount !== null ? ` at ${money(l.unitAmount, l.currency)}` : "";
  return `${l.quantity} × ${unit}${at}`;
}

function Row({ line }: { line: Line }) {
  return (
    <li className="flex gap-4 py-3">
      <div className="min-w-0 flex-1">
        <p className="text-[15px] font-semibold leading-snug text-navy-800">{line.label}</p>
        <p className="tnum mt-0.5 text-small text-muted">
          {[quantityText(line), line.detail, line.negotiable ? "Negotiable" : null].filter(Boolean).join(". ")}
        </p>
      </div>
      <p className="tnum shrink-0 text-right text-[15px] font-semibold text-navy-800">
        {line.amount === null ? <span className="text-muted">To confirm</span> : money(line.amount, line.currency)}
      </p>
    </li>
  );
}

function Group({ title, lines }: { title: string; lines: Line[] }) {
  if (!lines.length) return null;
  return (
    <div className="mt-6">
      <p className="text-small font-semibold text-muted">{title}</p>
      <ul className="divide-y divide-line border-b border-line">
        {lines.map((l) => (
          <Row key={l.id + l.unit} line={l} />
        ))}
      </ul>
    </div>
  );
}

export function EstimateStatement({
  estimate: e,
  heading,
  whatsappHref,
  onRequest,
}: {
  estimate: Estimate;
  heading: string;
  whatsappHref: string;
  onRequest: () => void;
}) {
  const freight = e.lines.filter((l) => l.group === "freight");
  const customs = e.lines.filter((l) => l.group === "customs");
  const empty = e.lines.length === 0;

  return (
    <section
      id="estimate"
      aria-labelledby="estimate-title"
      className="rounded-panel border border-line bg-white print:border-0"
    >
      <div className="border-b-2 border-navy-800 px-6 pb-4 pt-6">
        <h2 id="estimate-title" className="text-h4">
          Your estimate
        </h2>
        <p className="mt-1 text-[15px] text-muted">{heading}</p>
      </div>

      <div className="px-6 pb-6">
        {empty ? (
          <p className="mt-6 text-muted">Choose how you want to ship to see a price.</p>
        ) : (
          <>
            <Group title="Freight (USD)" lines={freight} />
            <Group title="Customs clearing (RWAFFA 2026)" lines={customs} />

            <dl className="tnum mt-4 space-y-2 text-[15px]">
              {e.freightUsd > 0 && (
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Freight</dt>
                  <dd className="text-navy-800">{money(e.freightUsd, "USD")}</dd>
                </div>
              )}
              {customs.length > 0 && (
                <>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Clearing fees</dt>
                    <dd className="text-navy-800">{money(e.customsRwf, "RWF")}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">VAT 18% on clearing fees</dt>
                    <dd className="text-navy-800">{money(e.vatRwf, "RWF")}</dd>
                  </div>
                </>
              )}
            </dl>

            <div className="mt-5 border-t border-navy-800 pt-5" aria-live="polite">
              <div className="flex items-end justify-between gap-4">
                <p className="text-[15px] font-semibold text-navy-800">Estimated total</p>
                <p className="tnum font-wide text-h4 font-extrabold leading-none text-navy-800">
                  {money(e.totalRwf, "RWF")}
                </p>
              </div>
              <p className="tnum mt-1 text-right text-small text-muted">
                About {money(e.totalUsd, "USD", { whole: true })} at {e.usdToRwf.toLocaleString("en")} RWF per USD
              </p>
              {e.transit && (
                <p className="mt-4 text-[15px] text-ink">
                  <span className="font-semibold text-navy-800">Transit: </span>
                  {e.transit}
                </p>
              )}
            </div>

            {e.notes.length > 0 && (
              <ul className="mt-5 space-y-2">
                {e.notes.map((n) => (
                  <li key={n.text} className="flex gap-2 text-small leading-relaxed text-muted">
                    {n.tone === "warning" ? (
                      <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-red-700" />
                    ) : (
                      <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-navy-700" />
                    )}
                    <span className={cn(n.tone === "warning" && "text-ink")}>{n.text}</span>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-4 text-small leading-relaxed text-muted">
              Excludes customs duties and taxes, which the Rwanda Revenue Authority sets from your goods&apos; value and
              tariff code.
            </p>

            <div className="mt-6 flex flex-col gap-3 print:hidden">
              <Button onClick={onRequest} size="lg">
                Request this quote
              </Button>
              <div className="grid grid-cols-2 gap-3">
                <ButtonLink href={whatsappHref} variant="secondary" size="sm">
                  <MessageCircle className="size-4" /> Send on WhatsApp
                </ButtonLink>
                <Button variant="secondary" size="sm" onClick={() => window.print()}>
                  <Printer className="size-4" /> Print
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
