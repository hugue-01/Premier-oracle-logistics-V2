import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { Services } from "@/components/home/services";
import { ClosingCta } from "@/components/home/closing-cta";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Services",
  description:
    "Freight forwarding, air and sea logistics, ground transport, warehousing and customs clearing for importers and exporters in Rwanda.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        band
        title="Services"
        intro="Everything between your supplier's warehouse and your door: freight by sea, air and road, storage, and customs clearing at published fees."
        actions={
          <ButtonLink href="/quote" size="lg">
            Get an instant quote
          </ButtonLink>
        }
      />
      <div className="border-t border-line">
        <Services />
      </div>
      <ClosingCta />
    </>
  );
}
