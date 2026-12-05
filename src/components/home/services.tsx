import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container, Section } from "@/components/ui/layout";
import { ServiceIcon } from "@/components/service-icon";
import { SERVICES } from "@/data/services";

/** A short list on phones, one row of five on desktop. */
export function Services() {
  return (
    <Section id="services">
      <Container>
        <h2 className="text-[28px] lg:text-center lg:text-[40px]">Freight, storage and customs. One team.</h2>
        <ul className="mt-4 lg:mt-10 lg:grid lg:grid-cols-5 lg:gap-6">
          {SERVICES.map((s) => (
            <li key={s.slug} className="border-b border-line lg:border-b-0 lg:border-t-2 lg:border-navy-800">
              <Link
                href={`/services/${s.slug}`}
                className="group flex min-h-[60px] items-center gap-3.5 text-[18px] font-bold text-navy-800 lg:block lg:py-[22px]"
              >
                <ServiceIcon aria-hidden name={s.icon} className="size-6 shrink-0 lg:size-7" />
                <span className="flex-1 lg:mt-3.5 lg:block lg:text-[19px] lg:leading-tight lg:group-hover:underline lg:group-hover:underline-offset-4">
                  {s.title}
                </span>
                <span className="mt-1.5 hidden text-[16px] font-normal leading-normal text-muted lg:block">{s.line}</span>
                <ChevronRight aria-hidden className="size-5 text-muted lg:hidden" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
