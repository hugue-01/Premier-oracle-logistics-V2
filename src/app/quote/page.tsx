import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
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
      <PageHeader
        band
        title="Get an instant quote"
        intro="Pick your route and cargo to see freight and customs clearing costs together. Clearing fees come from the official RWAFFA tariff; freight is a guide until we confirm space."
      />
      <QuoteBuilder key={`${mode}-${sp.lane ?? ""}`} initialMode={mode} initialLane={sp.lane} />
    </>
  );
}
