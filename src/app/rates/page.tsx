import type { Metadata } from "next";
import { RatesView } from "@/components/rates/rates-view";

export const metadata: Metadata = {
  alternates: { canonical: "/rates" },
  title: "Rates and customs fees",
  description:
    "Published customs clearing fees from the RWAFFA 2026 tariff, plus indicative sea, air and road freight rates to Kigali.",
};

export default function RatesPage() {
  return <RatesView />;
}
