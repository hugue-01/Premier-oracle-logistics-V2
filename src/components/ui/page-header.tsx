import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "./layout";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { cn } from "@/lib/cn";

/**
 * Page title block. `band` renders Stitch's navy header band (inner pages);
 * without it the header sits on white (service detail pages, legal pages).
 * `below` is full-width content inside the header, e.g. a facts row or a search box.
 */
export function PageHeader({
  title,
  intro,
  crumbs,
  actions,
  aside,
  below,
  band,
}: {
  title: ReactNode;
  intro?: ReactNode;
  crumbs?: { href: string; label: string }[];
  actions?: ReactNode;
  aside?: ReactNode;
  below?: ReactNode;
  band?: boolean;
}) {
  const inner = (
    <Container className={band ? "py-12 lg:py-16" : "pb-12 pt-12 lg:pb-16 lg:pt-16"}>
      {crumbs && <BreadcrumbJsonLd crumbs={crumbs} />}
      {crumbs && (
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className={cn("flex flex-wrap items-center gap-2 text-[15px]", band ? "text-white/70" : "text-muted")}>
            {crumbs.map((c, i) => (
              <li key={c.href} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden>/</span>}
                <Link
                  href={c.href}
                  aria-current={i === crumbs.length - 1 ? "page" : undefined}
                  className={cn(
                    "hover:underline",
                    band ? "hover:text-white" : "hover:text-navy-800",
                    i === crumbs.length - 1 && (band ? "text-white" : "font-medium text-navy-800"),
                  )}
                >
                  {c.label}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className={aside ? "lg:col-span-7" : "lg:col-span-9"}>
          <h1 className={cn("text-[2rem] sm:text-h1", band && "text-white")}>{title}</h1>
          {intro && (
            <p className={cn("mt-4 max-w-[40rem] text-lead leading-relaxed", band ? "text-white/80" : "text-muted")}>{intro}</p>
          )}
          {actions && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{actions}</div>}
        </div>
        {aside && <div className="lg:col-span-5">{aside}</div>}
      </div>
      {below && <div className="mt-8 lg:mt-10">{below}</div>}
    </Container>
  );
  return band ? <section className="bg-navy-800 text-white">{inner}</section> : inner;
}

/** A row of short facts inside a navy header band. */
export function HeaderFacts({ facts }: { facts: { term: string; value: ReactNode; accent?: boolean }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/15 pt-6 lg:grid-cols-4">
      {facts.map((f) => (
        <div key={f.term}>
          <dt className="text-[14px] text-white/65">{f.term}</dt>
          <dd className={cn("mt-1 font-semibold", f.accent ? "text-red-400" : "text-white")}>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
