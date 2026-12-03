import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "./layout";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export function PageHeader({
  title,
  intro,
  crumbs,
  actions,
  aside,
}: {
  title: ReactNode;
  intro?: ReactNode;
  crumbs?: { href: string; label: string }[];
  actions?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <Container className="pb-12 pt-12 lg:pb-16 lg:pt-16">
      {crumbs && <BreadcrumbJsonLd crumbs={crumbs} />}
      {crumbs && (
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-[15px] text-muted">
            {crumbs.map((c, i) => (
              <li key={c.href} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden>/</span>}
                <Link href={c.href} className="hover:text-navy-800 hover:underline">
                  {c.label}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className={aside ? "lg:col-span-7" : "lg:col-span-9"}>
          <h1 className="text-[2.5rem] sm:text-h1">{title}</h1>
          {intro && <p className="mt-5 max-w-[38rem] text-lead leading-relaxed text-muted">{intro}</p>}
          {actions && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{actions}</div>}
        </div>
        {aside && <div className="lg:col-span-5">{aside}</div>}
      </div>
    </Container>
  );
}
