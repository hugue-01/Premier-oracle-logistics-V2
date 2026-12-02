import type { Metadata } from "next";
import { Container } from "@/components/ui/layout";
import { QuoteBuilder, type QuoteMode } from "@/components/quote/quote-builder";

export const metadata: Metadata = {
  alternates: { canonical: "/quote" },
  title: "Instant quote",
  description:
    "Estimate sea, air and road freight to Kigali plus customs clearing fees from the RWAFFA 2026 tariff, then request a confirmed price.",
};

const MODES: QuoteMode[] = ["sea-fcl", "sea-lcl", "air", "road", "customs"];
const SERVICE_TO_MODE: Record<string, QuoteMode> = {
  "freight-forwarding": "sea-fcl",
  "air-sea-logistics": "air",
  "ground-transport": "road",
  "warehousing-distribution": "road",
  "customs-clearing": "customs",
};

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string; service?: string; lane?: string }>;
}) {
  const sp = await searchParams;
  const mode: QuoteMode =
    MODES.find((m) => m === sp.mode) ?? (sp.service ? SERVICE_TO_MODE[sp.service] : undefined) ?? "sea-fcl";

  return (
    <>
      <Container className="pb-10 pt-14 lg:pb-14 lg:pt-20">
        <h1 className="text-[2.5rem] sm:text-h1">Instant quote</h1>
        <p className="mt-5 max-w-[38rem] text-lead leading-relaxed text-muted">
          Pick your route and cargo to see freight and customs clearing costs together. Clearing fees come from the
          official RWAFFA tariff; freight is a guide until we confirm space.
        </p>
      </Container>
      <QuoteBuilder key={`${mode}-${sp.lane ?? ""}`} initialMode={mode} initialLane={sp.lane} />
    </>
  );
}
