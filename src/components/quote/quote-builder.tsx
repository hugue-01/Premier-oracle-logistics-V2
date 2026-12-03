"use client";

import { useMemo, useState } from "react";
import { AIR, ROAD, SEA_FCL, SEA_LCL, airportLabel, portLabel } from "@/data/freight-rates";
import { estimate, type CargoKind, type CustomsInput, type Declaration, type FreightInput, type Mode } from "@/lib/pricing";
import { summarize } from "@/lib/pricing/summary";
import { CARGO_OPTIONS as CARGO, DECLARATION_OPTIONS as DECLARATIONS } from "@/lib/pricing/options";
import { money } from "@/lib/format";
import { whatsappLink } from "@/lib/site";
import { Container } from "@/components/ui/layout";
import { Check, Field, NumberInput, Segmented, Select } from "@/components/ui/fields";
import { EstimateStatement } from "./estimate-statement";
import { RequestForm } from "./request-form";

export type QuoteMode = "sea-fcl" | "sea-lcl" | "air" | "road" | "customs";

const MODES: { value: QuoteMode; label: string }[] = [
  { value: "sea-fcl", label: "Sea, full container" },
  { value: "sea-lcl", label: "Sea, shared container" },
  { value: "air", label: "Air" },
  { value: "road", label: "Road" },
  { value: "customs", label: "Customs clearing only" },
];

const freightModeOf = (m: QuoteMode): Mode => (m === "air" ? "air" : m === "road" ? "road" : "sea");

export function QuoteBuilder({ initialMode, initialLane }: { initialMode: QuoteMode; initialLane?: string }) {
  const [mode, setMode] = useState<QuoteMode>(initialMode);

  const laneOr = <T extends { id: string }>(list: T[]) => (list.some((l) => l.id === initialLane) ? initialLane! : list[0].id);
  const [fclLane, setFclLane] = useState(() => laneOr(SEA_FCL));
  const [lclLane, setLclLane] = useState(() => laneOr(SEA_LCL));
  const [airLane, setAirLane] = useState(() => laneOr(AIR));
  const [roadLane, setRoadLane] = useState(() => laneOr(ROAD));

  const [c20, setC20] = useState(1);
  const [c40, setC40] = useState(0);
  const [onward, setOnward] = useState(true);
  const [cbm, setCbm] = useState(3);
  const [kg, setKg] = useState(500);
  const [airKg, setAirKg] = useState(100);
  const [airCbm, setAirCbm] = useState(0.4);
  const [load, setLoad] = useState<"ft20" | "ft40" | "ltl">("ft40");
  const [trucks, setTrucks] = useState(1);
  const [roadCbm, setRoadCbm] = useState(5);

  const [clearCustoms, setClearCustoms] = useState(true);
  const [cargo, setCargo] = useState<CargoKind>("general");
  const [declaration, setDeclaration] = useState<Declaration>("import");
  const [arrival, setArrival] = useState<Mode>("sea");
  const [fobUsd, setFobUsd] = useState(0);
  const [declarations, setDeclarations] = useState(1);
  const [motorcycles, setMotorcycles] = useState(1);
  const [handover, setHandover] = useState(false);
  const [delivery, setDelivery] = useState<"none" | "kigali" | "outside">("none");
  const [sheets, setSheets] = useState(0);
  const [perMonth, setPerMonth] = useState(0);
  const [consultationOnly, setConsultationOnly] = useState(false);

  const isFreight = mode !== "customs";
  const withCustoms = !isFreight || clearCustoms;
  const isMoto = cargo === "motorcycle-container" || cargo === "motorcycle-loose";

  const freight: FreightInput | undefined = useMemo(() => {
    switch (mode) {
      case "sea-fcl":
        return { mode, laneId: fclLane, containers20: c20, containers40: c40, onwardToKigali: onward };
      case "sea-lcl":
        return { mode, laneId: lclLane, cbm, weightKg: kg, onwardToKigali: onward };
      case "air":
        return { mode, laneId: airLane, weightKg: airKg, cbm: airCbm };
      case "road":
        return { mode, laneId: roadLane, load, trucks, cbm: roadCbm };
      default:
        return undefined;
    }
  }, [mode, fclLane, lclLane, airLane, roadLane, c20, c40, onward, cbm, kg, airKg, airCbm, load, trucks, roadCbm]);

  const customs: CustomsInput | undefined = withCustoms
    ? {
        cargo,
        declaration,
        mode: isFreight ? freightModeOf(mode) : arrival,
        fobUsd: fobUsd || undefined,
        declarations,
        motorcycles,
        continuationSheets: sheets,
        handover,
        delivery,
        containersPerMonth: perMonth,
        consultationOnly,
      }
    : undefined;

  const result = estimate({ freight, customs });

  const heading = useMemo(() => {
    switch (mode) {
      case "sea-fcl": {
        const l = SEA_FCL.find((x) => x.id === fclLane)!;
        return `${portLabel(l.pol)} to ${onward ? "Kigali via " + portLabel(l.pod) : portLabel(l.pod)}, full container`;
      }
      case "sea-lcl": {
        const l = SEA_LCL.find((x) => x.id === lclLane)!;
        return `${portLabel(l.pol)} to ${onward ? "Kigali via " + portLabel(l.pod) : portLabel(l.pod)}, shared container`;
      }
      case "air": {
        const l = AIR.find((x) => x.id === airLane)!;
        return `${airportLabel(l.origin)} to ${airportLabel(l.destination)} by air`;
      }
      case "road": {
        const l = ROAD.find((x) => x.id === roadLane)!;
        return `${l.from} to ${l.to} by road`;
      }
      default:
        return "Customs clearing in Rwanda";
    }
  }, [mode, fclLane, lclLane, airLane, roadLane, onward]);

  const summary = summarize(result, `Estimate: ${heading}`);

  const goToRequest = () => {
    document.getElementById("request")?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => document.querySelector<HTMLInputElement>('#request input[name="name"]')?.focus({ preventScroll: true }), 400);
  };

  return (
    <>
      <div className="bg-mist py-10 lg:py-14">
      <Container className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-6 lg:col-span-7">
          <StepPanel n={1} title="How do you want to ship?">
            <Segmented name="mode" legend="How do you want to ship?" hideLegend value={mode} options={MODES} onChange={setMode} />
          </StepPanel>

          {mode === "sea-fcl" && (
            <Fieldset n={2} title="Route and containers">
              <Field label="Route" className="sm:col-span-2">
                {({ id }) => (
                  <Select id={id} value={fclLane} onChange={(e) => setFclLane(e.target.value)}>
                    {SEA_FCL.map((l) => (
                      <option key={l.id} value={l.id}>
                        {portLabel(l.pol)} to {portLabel(l.pod)}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
              <Field label="20' containers">{({ id }) => <NumberInput id={id} value={c20} onChange={(n) => setC20(Math.floor(n))} />}</Field>
              <Field label="40' high cube containers">{({ id }) => <NumberInput id={id} value={c40} onChange={(n) => setC40(Math.floor(n))} />}</Field>
              <div className="sm:col-span-2">
                <Check checked={onward} onChange={setOnward} label="Truck the containers to Kigali" hint="Adds the road leg from the port across the border." />
              </div>
            </Fieldset>
          )}

          {mode === "sea-lcl" && (
            <Fieldset n={2} title="Route and cargo size">
              <Field label="Route" className="sm:col-span-2">
                {({ id }) => (
                  <Select id={id} value={lclLane} onChange={(e) => setLclLane(e.target.value)}>
                    {SEA_LCL.map((l) => (
                      <option key={l.id} value={l.id}>
                        {portLabel(l.pol)} to {portLabel(l.pod)}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
              <Field label="Volume" hint="Length × width × height in metres, for all packages.">
                {({ id, describedBy }) => <NumberInput id={id} value={cbm} step={0.1} suffix="CBM" onChange={setCbm} aria-describedby={describedBy} />}
              </Field>
              <Field label="Total weight">{({ id }) => <NumberInput id={id} value={kg} step={10} suffix="kg" onChange={setKg} />}</Field>
              <div className="sm:col-span-2">
                <Check checked={onward} onChange={setOnward} label="Truck the cargo to Kigali" hint="Adds a shared truck from the port to Kigali." />
              </div>
            </Fieldset>
          )}

          {mode === "air" && (
            <Fieldset n={2} title="Route and cargo size">
              <Field label="From" className="sm:col-span-2">
                {({ id }) => (
                  <Select id={id} value={airLane} onChange={(e) => setAirLane(e.target.value)}>
                    {AIR.map((l) => (
                      <option key={l.id} value={l.id}>
                        {airportLabel(l.origin)} to Kigali
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
              <Field label="Total weight">{({ id }) => <NumberInput id={id} value={airKg} step={1} suffix="kg" onChange={setAirKg} />}</Field>
              <Field label="Volume" hint="Light, bulky cargo is charged on volume.">
                {({ id, describedBy }) => <NumberInput id={id} value={airCbm} step={0.05} suffix="CBM" onChange={setAirCbm} aria-describedby={describedBy} />}
              </Field>
            </Fieldset>
          )}

          {mode === "road" && (
            <Fieldset n={2} title="Route and load">
              <Field label="Route" className="sm:col-span-2">
                {({ id }) => (
                  <Select id={id} value={roadLane} onChange={(e) => setRoadLane(e.target.value)}>
                    {ROAD.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.from} to {l.to}, via {l.via}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
              <Segmented
                className="sm:col-span-2"
                name="load"
                legend="Load"
                value={load}
                onChange={setLoad}
                options={[
                  { value: "ft40", label: "40' truck" },
                  { value: "ft20", label: "20' truck" },
                  { value: "ltl", label: "Shared truck" },
                ]}
              />
              {load === "ltl" ? (
                <Field label="Volume">{({ id }) => <NumberInput id={id} value={roadCbm} step={0.5} suffix="CBM" onChange={setRoadCbm} />}</Field>
              ) : (
                <Field label="Number of trucks">{({ id }) => <NumberInput id={id} value={trucks} min={1} onChange={(n) => setTrucks(Math.max(1, Math.floor(n)))} />}</Field>
              )}
            </Fieldset>
          )}

          {isFreight && !clearCustoms && (
            <StepPanel n={3} title="Customs clearing">
              <Check
                checked={clearCustoms}
                onChange={setClearCustoms}
                label="Clear the goods through Rwandan customs"
                hint="Adds our clearing fees from the RWAFFA 2026 tariff."
              />
            </StepPanel>
          )}

          {withCustoms && (
            <Fieldset n={isFreight ? 3 : 2} title="Customs clearing">
              {isFreight && (
                <div className="sm:col-span-2">
                  <Check
                    checked={clearCustoms}
                    onChange={setClearCustoms}
                    label="Clear the goods through Rwandan customs"
                    hint="Adds our clearing fees from the RWAFFA 2026 tariff."
                  />
                </div>
              )}
              {!isFreight && (
                <Segmented
                  className="sm:col-span-2"
                  name="arrival"
                  legend="How does the cargo arrive?"
                  value={arrival}
                  onChange={setArrival}
                  options={[
                    { value: "sea", label: "By sea, then road" },
                    { value: "road", label: "By road" },
                    { value: "air", label: "By air" },
                  ]}
                />
              )}
              <Field label="Cargo type" className="sm:col-span-2">
                {({ id }) => (
                  <Select id={id} value={cargo} onChange={(e) => setCargo(e.target.value as CargoKind)}>
                    {CARGO.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
              <Field label="Declaration" className="sm:col-span-2">
                {({ id }) => (
                  <Select id={id} value={declaration} onChange={(e) => setDeclaration(e.target.value as Declaration)}>
                    {DECLARATIONS.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
              <Field label="Cargo value (FOB)" hint="Air cargo and transit under USD 2,000 have lower fees.">
                {({ id, describedBy }) => <NumberInput id={id} value={fobUsd} step={100} suffix="USD" onChange={setFobUsd} aria-describedby={describedBy} />}
              </Field>
              {isMoto ? (
                <Field label="Number of motorcycles">
                  {({ id }) => <NumberInput id={id} value={motorcycles} min={1} onChange={(n) => setMotorcycles(Math.max(1, Math.floor(n)))} />}
                </Field>
              ) : (
                <Field label="Number of declarations" hint="Usually one per bill of lading.">
                  {({ id, describedBy }) => (
                    <NumberInput id={id} value={declarations} min={1} onChange={(n) => setDeclarations(Math.max(1, Math.floor(n)))} aria-describedby={describedBy} />
                  )}
                </Field>
              )}
              <div className="sm:col-span-2">
                <Check
                  checked={handover}
                  onChange={setHandover}
                  label="Document handover (laisser-suivre)"
                  hint="When documents are handed over to move the cargo on."
                />
              </div>
              <Segmented
                className="sm:col-span-2"
                name="delivery"
                legend="Off-loading or home delivery"
                value={delivery}
                onChange={setDelivery}
                options={[
                  { value: "none", label: "Not needed" },
                  { value: "kigali", label: "In Kigali" },
                  { value: "outside", label: "Outside Kigali" },
                ]}
              />
              <details className="group sm:col-span-2">
                <summary className="cursor-pointer list-none text-[15px] font-semibold text-navy-800 underline decoration-navy-200 underline-offset-4 hover:decoration-navy-800">
                  <span className="group-open:hidden">Show more options</span>
                  <span className="hidden group-open:inline">Hide more options</span>
                </summary>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <Field label="Continuation sheets" hint="The first 10 are free.">
                    {({ id, describedBy }) => <NumberInput id={id} value={sheets} onChange={(n) => setSheets(Math.floor(n))} aria-describedby={describedBy} />}
                  </Field>
                  <Field label="Containers you import per month" hint="Over 20 can qualify for a category A discount.">
                    {({ id, describedBy }) => <NumberInput id={id} value={perMonth} onChange={(n) => setPerMonth(Math.floor(n))} aria-describedby={describedBy} />}
                  </Field>
                  <div className="sm:col-span-2">
                    <Check
                      checked={consultationOnly}
                      onChange={setConsultationOnly}
                      label="Another agent is clearing my goods"
                      hint="You only need our advice: consultation fee only."
                    />
                  </div>
                </div>
              </details>
            </Fieldset>
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <EstimateStatement
              estimate={result}
              heading={heading}
              whatsappHref={whatsappLink(`Hello Premier Oracle, I'd like to book this.\n\n${summary}`)}
              onRequest={goToRequest}
            />
          </div>
        </div>
      </Container>
      </div>

      {/* Phone: keep the total in view while editing */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white/95 px-4 py-3 shadow-float backdrop-blur lg:hidden print:hidden">
        <a href="#estimate" className="flex items-center justify-between gap-3">
          <span>
            <span className="block text-small text-muted">Estimated total</span>
            <span className="tnum block font-bold text-navy-800">{money(result.totalRwf, "RWF")}</span>
          </span>
          <span className="text-[15px] font-semibold text-navy-800 underline underline-offset-4">See breakdown</span>
        </a>
      </div>

      <section id="request" aria-labelledby="request-title" className="py-12 lg:py-20">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 id="request-title" className="text-[1.75rem] sm:text-h2">
              Get a confirmed price
            </h2>
            <p className="mt-4 max-w-[34rem] text-lead leading-relaxed text-muted">
              Send us your details and we&apos;ll confirm space and price with the carrier. No account needed.
            </p>
          </div>
          <div className="rounded-panel border border-line bg-white p-6 sm:p-8 lg:col-span-7">
            <RequestForm summary={summary} />
          </div>
        </Container>
      </section>
    </>
  );
}

/** A numbered step in a white panel (Stitch layout). */
function StepPanel({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-panel border border-line bg-white p-6 sm:p-7">
      <h2 className="mb-5 text-h3">
        <span className="tnum text-red-600">{n}.</span> {title}
      </h2>
      {children}
    </section>
  );
}

function Fieldset({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-panel border border-line bg-white p-6 sm:p-7">
      <legend className="sr-only">{title}</legend>
      <p aria-hidden className="mb-5 font-display text-h3 text-navy-800">
        <span className="tnum text-red-600">{n}.</span> {title}
      </p>
      <div className="grid gap-6 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}
