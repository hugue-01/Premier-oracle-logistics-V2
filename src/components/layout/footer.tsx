import type { ReactNode } from "react";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/ui/layout";
import { WhatsAppGlyph } from "@/components/ui/whatsapp-glyph";
import { cn } from "@/lib/cn";
import { mapsHref, services, site, whatsappLink } from "@/lib/site";

type FooterLink = { href: string; label: string };

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  { title: "Services", links: services.map((s) => ({ href: `/services/${s.slug}`, label: s.title })) },
  {
    title: "Shipping",
    links: [
      { href: "/quote", label: "Get a price" },
      { href: "/track", label: "Track a shipment" },
      { href: "/book", label: "Book a shipment" },
      { href: "/rates", label: "Rates and fees" },
      { href: "/corridors", label: "Routes" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/contact", label: "Contact" },
      { href: "/#faq", label: "Questions" },
    ],
  },
];

const LEGAL: FooterLink[] = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/cookies", label: "Cookies" },
  { href: "/shipping-policy", label: "Shipping policy" },
];

const CONTACT = [
  { icon: Phone, href: site.phoneHref, label: site.phone },
  { icon: WhatsAppGlyph, href: whatsappLink(), label: "WhatsApp" },
  { icon: Mail, href: `mailto:${site.email}`, label: site.email },
];

const link = "text-navy-200 underline-offset-4 transition-colors hover:text-white hover:underline";

/** One stop on the red route line that runs across the footer and ends at the Kigali office. */
function Stop({ title, last, className, children }: { title: string; last?: boolean; className?: string; children: ReactNode }) {
  return (
    <div className={cn("relative pt-8", className)}>
      <span aria-hidden className={cn("absolute left-0 top-[7px] h-0.5 bg-red-600", last ? "hidden" : "w-full")} />
      <span
        aria-hidden
        className={cn("absolute left-0 top-0 size-4 rounded-full border-2 border-red-600", last ? "bg-white ring-4 ring-red-600/30" : "bg-navy-900")}
      />
      <h2 className="text-[17px] font-bold tracking-normal text-white">{title}</h2>
      <div className="mt-2 text-[16px]">{children}</div>
    </div>
  );
}

function Office() {
  return (
    <address className="grid gap-3 pt-2 not-italic text-navy-200">
      <a href={mapsHref} target="_blank" rel="noopener noreferrer" className={link}>
        {site.address}
      </a>
      <span>
        {site.hours.split(", ").map((h) => (
          <span key={h} className="block">
            {h}
          </span>
        ))}
      </span>
    </address>
  );
}

function TopRow() {
  return (
    <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <Logo onDark />
        {/* Brand lockup from the badge: the only place the split-colour tagline appears. */}
        <p className="mt-6 text-[27px] font-extrabold italic leading-[1.1] tracking-[-0.02em] text-white lg:text-[40px] xl:text-[44px]">
          Your Cargo… <span className="whitespace-nowrap text-red-400">Our Priority!</span>
        </p>
      </div>
      <ul className="grid xl:flex xl:gap-8 xl:pb-1">
        {CONTACT.map((c) => (
          <li key={c.label}>
            <a href={c.href} className="inline-flex min-h-11 items-center gap-3 font-semibold text-white underline-offset-4 hover:underline">
              <c.icon aria-hidden className="size-5 shrink-0 text-red-400" />
              {c.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy-900">
      <Container className="pb-8 pt-12 lg:pt-16">
        <TopRow />
        <div className="mt-10 grid grid-cols-2 gap-y-9 lg:mt-14 lg:grid-cols-4">
          {COLUMNS.map((c) => (
            <Stop key={c.title} title={c.title} className="pr-4">
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={cn(link, "flex min-h-11 items-center leading-snug lg:min-h-9")}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Stop>
          ))}
          <Stop title="Kigali office" last>
            <Office />
          </Stop>
        </div>
      </Container>
      <div className="border-t border-white/15">
        {/* Right padding keeps the round WhatsApp button off the links */}
        <Container className="flex flex-wrap items-center gap-x-7 gap-y-1 py-5 pr-24 lg:pr-24 min-[1360px]:pr-8 text-[15px] text-navy-200">
          <p className="w-full lg:mr-auto lg:w-auto">
            © {new Date().getFullYear()} {site.name}
          </p>
          {LEGAL.map((l) => (
            <Link key={l.href} href={l.href} className={cn(link, "inline-flex min-h-11 items-center")}>
              {l.label}
            </Link>
          ))}
        </Container>
      </div>
    </footer>
  );
}
