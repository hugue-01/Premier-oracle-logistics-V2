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
        title="Services"
        intro="Five services, one team. Use one or all of them."
        actions={
          <ButtonLink href="/quote" size="lg">
            Get an instant quote
          </ButtonLink>
        }
      />
      <Services heading={false} />
      <ClosingCta />
    </>
  );
}
