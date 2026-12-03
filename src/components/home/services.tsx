import Link from "next/link";
import { Container, Section, SectionHeading } from "@/components/ui/layout";
import { ServiceIcon } from "@/components/service-icon";
import { SERVICES } from "@/data/services";

/** Centred statement, then the five services as one row of short tiles. */
export function Services({ heading = true }: { heading?: boolean }) {
  return (
    <Section id="services">
      <Container>
        {heading && (
          <SectionHeading
            center
            title="Freight, storage and customs. One team."
            intro="From your supplier's door to yours, by sea, air and road."
          />
        )}

        <ul className={heading ? "mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-5"}>
          {SERVICES.map((s) => (
            <li key={s.slug} className="relative">
              <div className="group flex h-full flex-col rounded-panel border border-line bg-white p-6 transition-colors hover:border-navy-800">
                <span className="grid size-12 place-items-center rounded-xl bg-navy-50 text-navy-800 transition-colors group-hover:bg-navy-800 group-hover:text-white">
                  <ServiceIcon name={s.icon} className="size-6" />
                </span>
                <h3 className="mt-6 text-[1.2rem] leading-tight">
                  <Link href={`/services/${s.slug}`} className="after:absolute after:inset-0 after:rounded-panel focus-visible:outline-none">
                    {s.title}
                  </Link>
                </h3>
                <p className="mt-2 text-[15px] leading-snug text-muted">{s.line}</p>
                <span className="mt-auto pt-6 text-[15px] font-semibold text-red-700 group-hover:underline group-hover:underline-offset-4">
                  How it works
                </span>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
