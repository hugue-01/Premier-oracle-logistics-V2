import Link from "next/link";
import { Container, Section, SectionHeading } from "@/components/ui/layout";
import { ServiceIcon } from "@/components/service-icon";
import { SERVICES } from "@/data/services";

/** Services as ledger rows rather than a card grid (PLAN.md §6). */
export function Services() {
  return (
    <Section id="services">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                title="Five services, one team"
                intro="Use one service or all five. Either way, one team follows your cargo from the supplier to your door."
              />
            </div>
          </div>

          <ul className="border-t border-navy-800 lg:col-span-8">
            {SERVICES.map((s) => (
              <li key={s.slug} className="group grid gap-x-6 gap-y-4 border-b border-line py-8 sm:grid-cols-[auto_1fr]">
                <span className="grid size-12 place-items-center rounded-panel bg-navy-50 text-navy-800 transition-colors group-hover:bg-navy-800 group-hover:text-white">
                  <ServiceIcon name={s.icon} className="size-6" />
                </span>
                <div>
                  <h3 className="text-h4">
                    <Link href={`/services/${s.slug}`} className="hover:underline hover:decoration-red-600 hover:decoration-2 hover:underline-offset-[6px]">
                      {s.title}
                    </Link>
                  </h3>
                  <p className="mt-2 max-w-[60ch] text-muted">{s.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-ink">
                    {s.facts.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <span aria-hidden className="size-1.5 rounded-full bg-red-600" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex gap-6 text-[15px] font-semibold">
                    <Link href={`/services/${s.slug}`} className="text-navy-800 underline decoration-navy-200 underline-offset-4 hover:decoration-navy-800">
                      How it works
                    </Link>
                    <Link href={s.quoteHref} className="text-red-700 underline decoration-red-600/30 underline-offset-4 hover:decoration-red-600">
                      Price it
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
