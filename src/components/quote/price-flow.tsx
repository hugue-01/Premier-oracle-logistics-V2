"use client";

import { useActionState, useState } from "react";
import { requestQuote } from "@/app/quote/actions";
import { ContactPerson } from "@/components/forms/contact-person";
import { Honeypot } from "@/components/forms/honeypot";
import { Turnstile } from "@/components/forms/turnstile";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { Field, Textarea } from "@/components/ui/fields";
import { PriceList } from "@/components/ui/lists";
import { WhatsAppGlyph } from "@/components/ui/whatsapp-glyph";
import { cn } from "@/lib/cn";
import { money } from "@/lib/format";
import { MAX_MESSAGE } from "@/lib/limits";
import type { LeadState } from "@/lib/leads";
import { estimate, type Estimate } from "@/lib/pricing";
import { summarize, totalText } from "@/lib/pricing/summary";
import { breakdown, describeShipment, goodsOptions, toEstimateInput, type Shipment } from "@/lib/quote/selection";
import { whatsappLink } from "@/lib/site";
import { RequestSent } from "./request-sent";
import { ExtraFields, ShipmentFields } from "./shipment-fields";
import { StepLine } from "./step-line";
import { useSteps } from "./use-steps";

const phoneTitle = "text-[30px] lg:hidden";

function EstimateView({ e, title }: { e: Estimate; title: string }) {
  return (
    <>
      <h2 className={phoneTitle}>Your estimate</h2>
      <p className="mt-2 text-muted lg:mt-0">{title}</p>
      <p aria-live="polite" className="mt-4 text-[clamp(32px,10.5vw,42px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-navy-800 lg:mt-1 lg:text-[46px]">
        {totalText(e)}
      </p>
      {!e.incomplete && e.freightUsd > 0 && (
        <p className="mt-1 text-[15px] text-muted">
          About {money(e.totalUsd, "USD", { whole: true })}, at {money(e.usdToRwf, "RWF")} per USD
        </p>
      )}
      <PriceList
        label="What the estimate includes"
        className="mt-2"
        rows={breakdown(e).map((r) => ({ label: r.label, value: r.value }))}
      />
      <p className="mt-3.5 text-[15px] text-muted">
        {e.transit && `${e.transit}. `}
        Import duties are separate. We confirm {e.freightUsd ? "freight" : "the fee"} before you book.
      </p>
      {e.notes
        .filter((n) => n.tone === "warning")
        .map((n) => (
          <p key={n.text} className="mt-2 text-[15px] font-semibold text-navy-800">
            {n.text}
          </p>
        ))}
    </>
  );
}

function NoteField({ error }: { error?: string }) {
  const [note, setNote] = useState("");
  return (
    <Field label="Anything else? (optional)" error={error} className="mt-[18px]">
      {({ id, describedBy, invalid }) => (
        <Textarea
          id={id}
          name="note"
          rows={1}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={MAX_MESSAGE}
          placeholder="For example, when the cargo is ready"
          aria-describedby={describedBy}
          aria-invalid={invalid}
          className="min-h-[50px]"
        />
      )}
    </Field>
  );
}

function SendError({ state, whatsappHref }: { state: LeadState; whatsappHref: string }) {
  if (state.status !== "error") return null;
  return (
    <p role="alert" className="mt-3 text-[15px] font-semibold text-red-700">
      {state.message}{" "}
      {!Object.keys(state.fieldErrors).length && (
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          Send it on WhatsApp
        </a>
      )}
    </p>
  );
}

/** Phones: three short steps. Desktop: choices on the left, the price and the request on the right. */
export function PriceFlow({ initial }: { initial: Shipment }) {
  const [shipment, setShipment] = useState(initial);
  const [state, action, pending] = useActionState<LeadState, FormData>(requestQuote, { status: "idle" });
  const errors = state.status === "error" ? state.fieldErrors : {};
  const { step, goTo, top } = useSteps();

  const result = estimate(toEstimateInput(shipment));
  const title = describeShipment(shipment);
  const goods = goodsOptions(shipment.how).find((c) => c.value === shipment.cargo)?.label;
  const summary = summarize(result, `${title}\nCargo: ${goods}`);
  const whatsappHref = whatsappLink(`Hello Premier Oracle, I'd like to confirm this price.\n\n${summary}`);
  const only = (n: number) => step !== n && "max-lg:hidden";

  if (state.status === "sent") return <RequestSent summary={summary} />;

  return (
    <div className="-mt-[72px] pt-[72px] lg:bg-mist">
      <Container>
        <div ref={top} tabIndex={-1} className="outline-none">
          <StepLine step={step} onSelect={goTo} />
        </div>
        <div className="grid items-start gap-x-16 pb-10 pt-4 lg:grid-cols-2 lg:pb-16 lg:pt-12">
          <div className={cn("grid gap-[18px] lg:gap-[22px]", only(0))}>
            <h1 className="text-[30px] lg:text-[46px]">What are you shipping?</h1>
            <ShipmentFields value={shipment} onChange={setShipment} />
            <ExtraFields value={shipment} onChange={setShipment} className="grid gap-3 max-lg:hidden" />
            <div className="flex items-center justify-between gap-3 border-t border-line pt-4 lg:hidden">
              <p className="leading-[1.3]">
                <span className="block text-[14px] text-muted">Estimate</span>
                <strong className="text-[20px] text-navy-800">{totalText(result)}</strong>
              </p>
              <Button type="button" size="lg" className="min-w-[120px]" onClick={() => goTo(1)}>
                Next
              </Button>
            </div>
          </div>

          <form
            action={action}
            noValidate
            className={cn("lg:rounded-panel lg:border lg:border-line lg:bg-white lg:p-7", step === 0 && "max-lg:hidden")}
          >
            <input type="hidden" name="summary" value={summary} />
            <Honeypot />
            <div className={cn(only(1))}>
              <EstimateView e={result} title={title} />
              <ExtraFields value={shipment} onChange={setShipment} className="mt-5 grid gap-3 border-t border-line pt-5 lg:hidden" />
              <Button type="button" size="lg" className="mt-5 w-full lg:hidden" onClick={() => goTo(2)}>
                Confirm this price
              </Button>
              <ButtonLink href={whatsappHref} variant="secondary" size="lg" className="mt-2.5 w-full lg:hidden">
                <WhatsAppGlyph className="size-5 text-[#128c4a]" />
                Send it on WhatsApp
              </ButtonLink>
            </div>
            <div className={cn("lg:mt-5", only(2))}>
              <h2 className={cn(phoneTitle, "mb-[18px]")}>Where should we reply?</h2>
              <ContactPerson errors={errors} />
              <NoteField error={errors.note} />
              <div className="mt-[18px] rounded-panel border border-line bg-mist p-4 lg:hidden">
                <strong className="text-navy-800">{totalText(result)}</strong>
                <span className="block text-[15px] text-muted">{title}</span>
              </div>
              <Turnstile resetOn={state} className="mt-4" />
              <Button type="submit" size="lg" disabled={pending} className="mt-5 w-full">
                {pending ? "Sending…" : <><span className="lg:hidden">Send request</span><span className="max-lg:hidden">Confirm this price</span></>}
              </Button>
              <SendError state={state} whatsappHref={whatsappHref} />
            </div>
          </form>
        </div>
      </Container>
    </div>
  );
}
