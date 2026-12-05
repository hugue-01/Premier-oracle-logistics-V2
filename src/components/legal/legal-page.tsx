import type { ReactNode } from "react";
import Link from "next/link";
import { TriangleAlert } from "lucide-react";
import { Container } from "@/components/ui/layout";
import { textLink } from "@/components/ui/lists";
import { LEGAL_REVIEWED, LEGAL_UPDATED, type LegalDoc } from "@/data/legal";
import { formatDate } from "@/lib/format";

const POLICIES = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/cookies", label: "Cookies" },
  { href: "/shipping-policy", label: "Shipping policy" },
];

export function LegalPage({ doc, children }: { doc: LegalDoc; children?: ReactNode }) {
  return (
    <Container className="py-12 lg:py-16">
      <article className="mx-auto max-w-[44rem]">
        <h1 className="text-[2.5rem] sm:text-h1">{doc.title}</h1>
        <p className="mt-3 text-[15px] text-muted">Last updated {formatDate(LEGAL_UPDATED)}</p>
        {!LEGAL_REVIEWED && (
          <p role="note" className="mt-6 flex gap-3 border-l-2 border-red-600 bg-mist px-4 py-3 text-[15px] text-ink">
            <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-red-700" />
            Draft under review. This text may change before it is final.
          </p>
        )}
        <p className="mt-8 text-lead leading-relaxed text-ink">{doc.intro}</p>
        {doc.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="text-h4">{s.heading}</h2>
            {s.body.map((p) => (
              <p key={p} className="mt-3 leading-relaxed text-ink">
                {p}
              </p>
            ))}
          </section>
        ))}
        {children}
        <nav aria-label="Other policies" className="mt-12 flex flex-wrap gap-x-6 border-t border-line pt-4">
          {POLICIES.map((l) => (
            <Link key={l.href} href={l.href} className={textLink}>
              {l.label}
            </Link>
          ))}
        </nav>
      </article>
    </Container>
  );
}
