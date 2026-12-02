import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section, SectionHeading, Split } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { Table, Td, Th } from "@/components/ui/table";
import { CorridorLine } from "@/components/corridor-line";
import { ServiceIcon } from "@/components/service-icon";
import { FaqAccordion } from "@/components/home/faq-accordion";
import { ClosingCta } from "@/components/home/closing-cta";
import { SERVICES } from "@/data/services";
import { SERVICE_PAGES } from "@/data/service-pages";
import { tariffItem } from "@/data/tariffs/rwaffa-2026";
import { money } from "@/lib/format";
import { whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: s.title,
    description: SERVICE_PAGES[s.slug].metaDescription,
    alternates: { canonical: `/services/${s.slug}` },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();
  const page = SERVICE_PAGES[s.slug];
  const others = SERVICES.filter((x) => x.slug !== s.slug);
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <PageHeader
        crumbs={[
          { href: "/services", label: "Services" },
          { href: `/services/${s.slug}`, label: s.title },
        ]}
        title={s.title}
        intro={page.lead}
        actions={
          <>
            <ButtonLink href={s.quoteHref} size="lg">
              Price this service
            </ButtonLink>
            <ButtonLink href={whatsappLink(`Hello Premier Oracle, I have a question about ${s.title.toLowerCase()}.`)} size="lg" variant="secondary">
              Ask on WhatsApp
            </ButtonLink>
          </>
        }
        aside={
          <div className="rounded-panel bg-navy-800 p-6 text-white sm:p-8">
            <ServiceIcon name={s.icon} className="size-8 text-white" />
            <p className="font-wide mt-5 text-h4 font-extrabold">{s.short}</p>
            <ul className="mt-5 space-y-2.5">
              {s.facts.map((f) => (
                <li key={f} className="flex gap-3 text-[15px] text-white/85">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-red-400" strokeWidth={3} />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <Section tone="mist">
        <Container>
          <Split aside={<SectionHeading title="What's included" />}>
            <dl className="grid gap-x-10 sm:grid-cols-2">
              {page.included.map((i) => (
                <div key={i.title} className="border-t border-navy-800 py-6">
                  <dt className="font-semiwide text-lead font-bold text-navy-800">{i.title}</dt>
                  <dd className="mt-2 text-muted">{i.body}</dd>
                </div>
              ))}
            </dl>
          </Split>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading title="How it works" />
          <CorridorLine label={`${s.title} steps`} stations={page.steps} numbered className="mt-10" />
        </Container>
      </Section>

      <Section tone="mist">
        <Container className="grid gap-12 lg:grid-cols-2">
          {page.documents && (
            <div>
              <h2 className="text-h3">Documents you&apos;ll need</h2>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {page.documents.map((d) => (
                  <li key={d} className="flex gap-3 py-3.5 text-ink">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-red-600" />
                    {d}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[15px] text-muted">Not sure what applies to your goods? Send us the invoice and we&apos;ll tell you.</p>
            </div>
          )}
          <div>
            <h2 className="text-h3">Why it helps</h2>
            <ul className="mt-6 space-y-4">
              {page.benefits.map((b) => (
                <li key={b} className="flex gap-3 text-lead text-ink">
                  <Check aria-hidden className="mt-1 size-5 shrink-0 text-navy-800" strokeWidth={2.5} />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {page.tariffItems && (
        <Section>
          <Container>
            <Split
              aside={
                <SectionHeading
                  title="Related clearing fees"
                  intro="Minimum agent fees from the RWAFFA 2026 tariff. VAT at 18% is added."
                />
              }
            >
              <Table caption={`Clearing fees related to ${s.title}`}>
                <thead>
                  <tr>
                    <Th>Service</Th>
                    <Th numeric>Fee</Th>
                  </tr>
                </thead>
                <tbody>
                  {page.tariffItems.map((id) => {
                    const t = tariffItem(id);
                    return (
                      <tr key={id}>
                        <Td>
                          <span className="font-semibold text-navy-800">{t.plain}</span>
                          <span className="block text-small text-muted">Category {t.category}, {t.basis}</span>
                        </Td>
                        <Td numeric>{t.amount === null ? t.note : money(t.amount, t.currency)}</Td>
                      </tr>
                    );
                  })}
                </tbody>
              </Table>
              <Link href="/rates#customs" className="mt-6 inline-block text-[15px] font-semibold text-navy-800 underline decoration-navy-200 underline-offset-4 hover:decoration-navy-800">
                See the full customs tariff
              </Link>
            </Split>
          </Container>
        </Section>
      )}

      <Section tone={page.tariffItems ? "mist" : "white"}>
        <Container>
          <Split aside={<SectionHeading title="Questions about this service" />}>
            <FaqAccordion items={page.faqs} />
          </Split>
          <JsonLd data={faqLd} />
        </Container>
      </Section>

      <Section className="py-12 lg:py-16">
        <Container>
          <h2 className="text-h4">Other services</h2>
          <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.slug} className="border-t border-line py-4">
                <Link href={`/services/${o.slug}`} className="group flex items-center gap-3">
                  <ServiceIcon name={o.icon} className="size-5 text-navy-700" />
                  <span className="font-semibold text-navy-800 group-hover:underline">{o.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <ClosingCta />
    </>
  );
}
