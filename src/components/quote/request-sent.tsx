"use client";

import { useEffect, useRef } from "react";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { WhatsAppGlyph } from "@/components/ui/whatsapp-glyph";
import { CorridorLine } from "@/components/corridor-line";
import { whatsappLink } from "@/lib/site";

const NEXT = [
  { name: "We check carrier space", detail: "With the shipping line" },
  { name: "We confirm your price", detail: "By WhatsApp or phone" },
  { name: "You decide", detail: "Nothing is booked before your yes" },
];

/** Replaces the whole price page, so the confirmation is always on screen. */
export function RequestSent({ summary }: { summary: string }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    heading.current?.focus({ preventScroll: true });
    // The phone's back button starts a new price instead of stepping through the finished form.
    const restart = () => window.location.reload();
    window.addEventListener("popstate", restart);
    return () => window.removeEventListener("popstate", restart);
  }, []);
  return (
    <Container className="max-w-[560px] pb-12 pt-10 lg:pb-20 lg:pt-16">
      <span className="grid size-16 place-items-center rounded-full bg-navy-800 text-white">
        <Check aria-hidden className="size-8" />
      </span>
      <h1 ref={heading} tabIndex={-1} className="mt-6 text-[36px] outline-none lg:text-[46px]">
        Request sent
      </h1>
      <p className="mt-2 text-muted">We have your details and your estimate.</p>
      <CorridorLine label="What happens next" stations={NEXT} vertical className="mt-8" />
      <ButtonLink
        href={whatsappLink(`Hello Premier Oracle, I just sent a request on your website.\n\n${summary}`)}
        variant="whatsapp"
        size="lg"
        className="mt-8 w-full"
      >
        <WhatsAppGlyph className="size-[22px]" />
        Continue on WhatsApp
      </ButtonLink>
    </Container>
  );
}
