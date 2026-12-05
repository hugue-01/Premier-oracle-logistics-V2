import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/layout";
import { DetailGrid } from "@/components/ui/detail-grid";
import { CheckList, PriceList, textLink, type PriceRow } from "@/components/ui/lists";
import { WhatsAppGlyph } from "@/components/ui/whatsapp-glyph";
import { CorridorLine } from "@/components/corridor-line";
import { FaqAccordion } from "@/components/home/faq-accordion";
import { SERVICES, type ServiceDetail } from "@/data/services";
import { SERVICE_PAGES } from "@/data/service-pages";
import { KEY_FEES } from "@/data/key-fees";
import { tariffItem } from "@/data/tariffs/rwaffa-2026";
import { cn } from "@/lib/cn";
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

const h2 = "text-[28px] lg:text-[32px]";

/** Prices for the side card. Services that are quoted case by case have none, and show what you get instead. */
function feeRows(service: ServiceDetail): PriceRow[] {
  if (service.slug === "customs-clearing") return KEY_FEES;
  return (SERVICE_PAGES[service.slug].tariffItems ?? []).map((id) => {
    const t = tariffItem(id);
    return { label: t.plain, value: t.amount === null ? "To confirm" : money(t.amount, t.currency), note: t.basis };
  });
}

function SideCard({ service }: { service: ServiceDetail }) {
  const rows = feeRows(service);
  return (
    <div className={cn("rounded-panel border border-line bg-white p-5 lg:p-7", !rows.length && "max-lg:hidden")}>
      <h2 className="text-[24px]">{rows.length ? "What it costs" : "What you get"}</h2>
      {rows.length ? (
        <>
          <PriceList rows={rows} className="mt-2" />
          <p className="mt-3.5 text-[15px] text-muted">Clearing fees before VAT. Duties are separate.</p>
          <Link href="/rates#customs" className={textLink}>
            See all customs fees
          </Link>
        </>
      ) : (
        <CheckList items={service.facts} className="mt-4" />
      )}
    </div>
  );
}

function Opening({ service, lead }: { service: ServiceDetail; lead: string }) {
  return (
    <section className="-mt-[72px] pb-8 pt-[80px] lg:bg-mist lg:pb-14 lg:pt-[120px]">
      <Container className="grid gap-x-16 gap-y-8 lg:grid-cols-2 lg:items-center">
        <div>
          <Link href="/services" className="inline-flex min-h-11 items-center gap-2 text-[16px] font-semibold text-navy-800 hover:underline">
            <ArrowLeft aria-hidden className="size-[18px]" />
            All services
          </Link>
          <h1 className="mt-1 text-[38px] leading-[1.1] lg:mt-2 lg:text-[56px]">{service.title}</h1>
          <p className="mt-3 text-muted lg:mt-4 lg:text-lead">{lead}</p>
          <div className="mt-5 flex flex-wrap gap-3 lg:mt-7">
            <ButtonLink href={service.quoteHref} size="lg" className="max-lg:w-full">
              {service.slug === "customs-clearing" ? "See my fee" : "See my price"}
            </ButtonLink>
            <ButtonLink
              href={whatsappLink(`Hello Premier Oracle, I have a question about ${service.title.toLowerCase()}.`)}
              size="lg"
              variant="secondary"
              className="max-lg:hidden"
            >
              <WhatsAppGlyph className="size-5 text-[#128c4a]" />
              Ask on WhatsApp
            </ButtonLink>
          </div>
        </div>
        <SideCard service={service} />
      </Container>
    </section>
  );
}

function Documents({ items }: { items: string[] }) {
  return (
    <div>
      <h2 className={h2}>Documents you&apos;ll need</h2>
      <ul className="mt-4 border-t border-navy-800 lg:mt-5">
        {items.map((d) => (
          <li key={d} className="border-b border-line py-3">
            {d}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICES.find((x) => x.slug === slug);
  if (!service) notFound();
  const page = SERVICE_PAGES[service.slug];
  const crumbs = [
    { href: "/services", label: "Services" },
    { href: `/services/${service.slug}`, label: service.title },
  ];

  return (
    <>
      <BreadcrumbJsonLd crumbs={crumbs} />
      <Opening service={service} lead={page.lead} />

      <Section>
        <Container>
          <h2 className="text-[28px] lg:text-[40px]">What&apos;s included</h2>
          <DetailGrid items={page.included} />
        </Container>
      </Section>

      <Section tone="mist">
        <Container>
          <h2 className="text-[28px] lg:text-center lg:text-[40px]">How it works</h2>
          <CorridorLine label={`${service.title} steps`} stations={page.steps} centered className="mt-5 lg:mt-10" />
        </Container>
      </Section>

      <Section>
        <Container className={page.documents ? "grid gap-x-16 gap-y-10 lg:grid-cols-2" : "max-w-[800px]"}>
          {page.documents && <Documents items={page.documents} />}
          <div className="min-w-0">
            <h2 className={h2}>Questions</h2>
            <div className="mt-2 lg:mt-5">
              <FaqAccordion items={page.faqs} />
            </div>
          </div>
        </Container>
        <FaqJsonLd items={page.faqs} />
      </Section>
    </>
  );
}
