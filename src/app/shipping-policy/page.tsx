import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { LEGAL } from "@/data/legal";

const doc = LEGAL["shipping-policy"];

export const metadata: Metadata = {
  title: doc.title,
  description: doc.description,
  alternates: { canonical: "/shipping-policy" },
};

export default function Page() {
  return (
    <LegalPage doc={doc}></LegalPage>
  );
}
