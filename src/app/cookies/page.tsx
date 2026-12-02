import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { ResetConsent } from "@/components/legal/reset-consent";
import { LEGAL } from "@/data/legal";

const doc = LEGAL["cookies"];

export const metadata: Metadata = {
  title: doc.title,
  description: doc.description,
  alternates: { canonical: "/cookies" },
};

export default function Page() {
  return (
    <LegalPage doc={doc}>
      <ResetConsent />
    </LegalPage>
  );
}
