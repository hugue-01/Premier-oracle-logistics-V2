import Image from "next/image";
import { CLIENT_LOGOS, METRICS, TESTIMONIALS } from "@/data/company";
import { Container, Section } from "@/components/ui/layout";

/**
 * Proof sections. Each renders nothing until real data is added to src/data/company.ts,
 * so the site never shows invented numbers, logos or quotes.
 */
export function Metrics() {
  if (!METRICS.length) return null;
  return (
    <Section tone="white" className="py-12 lg:py-16">
      <Container>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
          {METRICS.map((m) => (
            <div key={m.label} className="border-t border-navy-800 pt-5">
              <dd className="tnum font-wide text-h2 font-extrabold leading-none text-navy-800">{m.value}</dd>
              <dt className="mt-3 font-semibold text-navy-800">{m.label}</dt>
              {m.context && <p className="text-small text-muted">{m.context}</p>}
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}

export function ClientLogos() {
  if (!CLIENT_LOGOS.length) return null;
  return (
    <Container className="py-10">
      <p className="text-[15px] text-muted">Importers and exporters who ship with us</p>
      <ul className="mt-6 flex flex-wrap items-center gap-x-12 gap-y-6">
        {CLIENT_LOGOS.map((c) => (
          <li key={c.name}>
            <Image src={c.src} alt={c.name} width={140} height={48} className="h-10 w-auto object-contain opacity-80 grayscale" />
          </li>
        ))}
      </ul>
    </Container>
  );
}

export function Testimonials() {
  if (!TESTIMONIALS.length) return null;
  return (
    <Section>
      <Container className="grid gap-10 md:grid-cols-2">
        {TESTIMONIALS.slice(0, 2).map((t) => (
          <figure key={t.name} className="border-l-2 border-red-600 pl-6">
            <blockquote className="text-lead leading-relaxed text-ink">“{t.quote}”</blockquote>
            <figcaption className="mt-4 text-[15px]">
              <span className="font-semibold text-navy-800">{t.name}</span>
              <span className="text-muted">, {t.role}</span>
            </figcaption>
          </figure>
        ))}
      </Container>
    </Section>
  );
}
