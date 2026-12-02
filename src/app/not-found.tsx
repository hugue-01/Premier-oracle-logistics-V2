import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";

export default function NotFound() {
  const links = [
    { href: "/quote", label: "Get an instant quote" },
    { href: "/track", label: "Track a shipment" },
    { href: "/rates", label: "Rates and customs fees" },
    { href: "/contact", label: "Contact the team" },
  ];
  return (
    <Container className="py-20 lg:py-28">
      <p className="tnum text-[15px] font-semibold text-red-700">Error 404</p>
      <h1 className="mt-3 max-w-2xl text-[2.5rem] sm:text-h1">This page isn&apos;t on our route</h1>
      <p className="mt-5 max-w-[38rem] text-lead text-muted">
        The link may be old or mistyped. Here are the places most people are heading:
      </p>
      <ul className="mt-8 max-w-xl border-t border-navy-800">
        {links.map((l) => (
          <li key={l.href} className="border-b border-line">
            <Link href={l.href} className="block py-4 font-semibold text-navy-800 hover:underline">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <ButtonLink href="/" variant="secondary" className="mt-10">
        Back to the home page
      </ButtonLink>
    </Container>
  );
}
