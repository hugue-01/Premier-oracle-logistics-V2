import Image from "next/image";
import { Container, Section } from "@/components/ui/layout";
import { CorridorLine } from "@/components/corridor-line";
import { TESTIMONIALS } from "@/data/company";
import { site } from "@/lib/site";

const STEPS = [
  { name: "Get your price", detail: "Online in a minute, or on WhatsApp" },
  { name: "We ship and clear it", detail: "You see each milestone" },
  { name: "Delivered to your door", detail: "Warehouse, shop or site" },
];

/** A client's words once src/data/company.ts has one. Until then, the company's own line: never an invented quote. */
function Words() {
  const [quote] = TESTIMONIALS;
  const big = "text-[20px] font-semibold leading-[1.4] text-navy-800 lg:text-[30px] lg:font-bold lg:leading-[1.3] lg:tracking-[-0.02em]";
  if (!quote) return <p className={big}>{site.tagline}</p>;
  return (
    <figure>
      <blockquote className={big}>“{quote.quote}”</blockquote>
      <figcaption className="mt-2 text-muted lg:mt-4">
        {quote.name}, {quote.role}
      </figcaption>
    </figure>
  );
}

/** Phones show the photo first, desktop shows the steps first. */
export function HowAndProof() {
  return (
    <div className="flex flex-col">
      <Section className="order-2 max-lg:bg-mist lg:order-1">
        <Container>
          <h2 className="text-[28px] lg:text-center lg:text-[40px]">How it works</h2>
          <CorridorLine label="How it works" stations={STEPS} centered className="mt-5 lg:mt-10" />
        </Container>
      </Section>
      <Section className="order-1 lg:order-2 lg:bg-mist">
        <Container className="grid gap-5 lg:grid-cols-2 lg:items-center lg:gap-16">
          {/* Photo supplied by the client (2026-12-03), enlarged 2x. Swap for a larger original when available. */}
          <Image
            src="/photos/container-ship-at-sea.jpg"
            alt="Container ship at sea"
            width={1476}
            height={804}
            quality={90}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="h-[190px] w-full rounded-panel object-cover lg:h-[300px]"
          />
          <Words />
        </Container>
      </Section>
    </div>
  );
}
