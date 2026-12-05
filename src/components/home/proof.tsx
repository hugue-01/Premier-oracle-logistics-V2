import Image from "next/image";
import { CLIENT_LOGOS } from "@/data/company";
import { Container } from "@/components/ui/layout";

/** Renders nothing until real logos are added to src/data/company.ts. */
export function ClientLogos() {
  if (!CLIENT_LOGOS.length) return null;
  return (
    <Container className="hidden py-9 lg:block">
      <p className="text-center text-muted">Companies we ship for</p>
      <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
        {CLIENT_LOGOS.map((c) => (
          <li key={c.name}>
            <Image src={c.src} alt={c.name} width={140} height={56} className="h-12 w-auto object-contain" />
          </li>
        ))}
      </ul>
    </Container>
  );
}
