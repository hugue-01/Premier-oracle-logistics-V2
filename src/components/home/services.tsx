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
            <li
              key={s.slug}
              // Short centred divider in the gap between cards (one row, so desktop only).
              className="relative lg:after:absolute lg:after:top-1/2 lg:after:-right-2 lg:after:h-20 lg:after:w-px lg:after:-translate-y-1/2 lg:after:bg-navy-200 lg:last:after:hidden"
            >
              {/* Top and bottom rules only; on hover a crimson line draws across the top and the rules darken. */}
              <div className="group relative flex h-full flex-col border-y border-line bg-white px-2 py-6 transition-colors duration-300 ease-out before:absolute before:inset-x-0 before:-top-px before:h-[2px] before:origin-left before:scale-x-0 before:bg-red-600 before:transition-transform before:duration-500 before:ease-out hover:border-navy-800 hover:before:scale-x-100 focus-within:border-navy-800 focus-within:before:scale-x-100 motion-reduce:before:transition-none">
                <span className="grid size-12 place-items-center rounded-xl bg-navy-50 text-navy-800 transition-colors group-hover:bg-navy-800 group-hover:text-white">
                  <ServiceIcon name={s.icon} className="size-6" />
                </span>
                <h3 className="mt-6 text-[1.2rem] leading-tight">
                  <Link href={`/services/${s.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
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
