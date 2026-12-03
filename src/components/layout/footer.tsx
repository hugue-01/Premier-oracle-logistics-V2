import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/ui/layout";
import { services, site, whatsappLink } from "@/lib/site";

const company = [
  { href: "/about", label: "About us" },
  { href: "/corridors", label: "Trade corridors" },
  { href: "/rates", label: "Rates and tariffs" },
  { href: "/contact", label: "Contact" },
];
const support = [
  { href: "/track", label: "Track a shipment" },
  { href: "/quote", label: "Get a quote" },
  { href: "/book", label: "Book a shipment" },
  { href: "/rates#customs", label: "Customs fees (RWAFFA 2026)" },
];
const legal = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/cookies", label: "Cookies" },
  { href: "/shipping-policy", label: "Shipping policy" },
];

export function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.3fr]">
        <div>
          <Logo onDark />
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-white/70">
            Freight forwarding, air and sea cargo, trucking, warehousing and customs clearing, run from Kigali.
          </p>
          {/* Brand lockup from the badge: the only place the split-colour tagline appears. */}
          <p className="font-wide mt-6 text-[19px] font-extrabold italic leading-tight">
            Your Cargo… <span className="text-red-400">Our Priority!</span>
          </p>
        </div>

        <FooterCol title="Services">
          {services.map((s) => (
            <FooterLink key={s.slug} href={`/services/${s.slug}`}>
              {s.title}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Company">
          {company.map((l) => (
            <FooterLink key={l.href} href={l.href}>
              {l.label}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Help">
          {support.map((l) => (
            <FooterLink key={l.href} href={l.href}>
              {l.label}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Talk to us">
          <ContactRow icon={Phone} href={site.phoneHref}>
            {site.phone}
          </ContactRow>
          <ContactRow icon={MessageCircle} href={whatsappLink()}>
            WhatsApp
          </ContactRow>
          <ContactRow icon={Mail} href={`mailto:${site.email}`}>
            {site.email}
          </ContactRow>
          <ContactRow icon={MapPin}>{site.address}</ContactRow>
          <ContactRow icon={Clock}>{site.hours}</ContactRow>
        </FooterCol>
      </Container>

      <div className="border-t border-white/10">
        {/* bottom/right padding keeps the floating WhatsApp button clear of the legal links */}
        <Container className="flex flex-col gap-3 pb-24 pt-6 text-small text-white/60 sm:flex-row sm:items-center sm:justify-between sm:pb-6 sm:pr-56">

          <p>
            © {new Date().getFullYear()} {site.name} All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-semiwide mb-4 text-[15px] font-bold tracking-normal text-white">{title}</h2>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-[15px] text-white/70 transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}

function ContactRow({
  icon: Icon,
  href,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
  children: React.ReactNode;
}) {
  const inner = (
    <>
      <Icon className="mt-1 size-4 shrink-0 text-white/50" />
      <span>{children}</span>
    </>
  );
  return (
    <li>
      {href ? (
        <a href={href} className="flex gap-3 text-[15px] text-white/70 hover:text-white">
          {inner}
        </a>
      ) : (
        <span className="flex gap-3 text-[15px] text-white/70">{inner}</span>
      )}
    </li>
  );
}
