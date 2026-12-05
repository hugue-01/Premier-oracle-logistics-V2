import type { Metadata } from "next";
import { PriceFlow } from "@/components/quote/price-flow";
import { initialShipment } from "@/lib/quote/selection";

export const metadata: Metadata = {
  alternates: { canonical: "/quote" },
  title: "Instant price",
  description:
    "Estimate sea, air and road freight to Kigali plus customs clearing fees from the RWAFFA 2026 tariff, then request a confirmed price.",
};

export default async function QuotePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const initial = initialShipment(await searchParams);
  return <PriceFlow key={JSON.stringify(initial)} initial={initial} />;
}
