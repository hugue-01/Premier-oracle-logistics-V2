import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section, SectionHeading } from "@/components/ui/layout";
import { ServiceIcon } from "@/components/service-icon";
import { SERVICES } from "@/data/services";

/** Services as three-column ledger rows: name and summary, key facts, actions (Stitch layout). */
export function Services({ heading = true }: { heading?: boolean }) {
  return (
    <Section id="services">
      <Container>
        {heading && (
          <SectionHeading
            title="Five services from port to Kigali"
            intro="Use one service or all five. Either way, one team follows your cargo from the supplier to your door."
          />
        )}

        <ul className={heading ? "mt-10 border-t border-line" : "border-t border-line"}>
          {SERVICES.map((s) => (
            <li
              key={s.slug}
              className="grid gap-x-10 gap-y-5 border-b border-line py-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_auto] lg:items-start"
            >
              <div className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-panel bg-navy-tint text-navy-800">
                  <ServiceIcon name={s.icon} className="size-5" />
                </span>
                <div>
                  <h3 className="text-h3">
                    <Link href={`/services/${s.slug}`} className="hover:underline hover:decoration-red-600 hover:decoration-2 hover:underline-offset-[6px]">
                      {s.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-[16px] text-muted">{s.summary}</p>
                </div>
              </div>

              <ul className="space-y-2 text-[15px] text-ink lg:pt-1.5">
                {s.facts.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-red-600" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-5 lg:justify-end lg:pt-0.5">
                <Link
                  href={`/services/${s.slug}`}
                  className="whitespace-nowrap text-[15px] font-semibold text-navy-800 underline decoration-navy-200 underline-offset-4 hover:decoration-navy-800"
                >
                  How it works
                </Link>
                <ButtonLink href={s.quoteHref} variant="secondary" size="sm">
                  Price it
                </ButtonLink>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
