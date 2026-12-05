import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./layout";

/**
 * Page opening that tucks under the clear header.
 * Plain: left-aligned on phones, centred on a light tint on desktop (About).
 * With an `eyebrow`: the white opening. A red label, the title, a short red line under it,
 * on a mist-to-white fade so the page flows on without a hard edge.
 */
export function CenteredHero({
  title,
  intro,
  mark,
  children,
  centerOnPhone,
  eyebrow,
}: {
  title: ReactNode;
  intro?: ReactNode;
  /** Sits above the title, e.g. the emblem */
  mark?: ReactNode;
  /** Sits under the intro: buttons or tabs */
  children?: ReactNode;
  centerOnPhone?: boolean;
  /** Short red label above the title. Turns on the white opening. */
  eyebrow?: string;
}) {
  return (
    <section
      className={cn(
        "-mt-[72px] pt-[96px] lg:pb-11 lg:pt-[124px] lg:text-center",
        eyebrow ? "bg-gradient-to-b from-mist to-white pb-2 lg:pb-12" : "lg:bg-mist",
        centerOnPhone && "bg-mist pb-8 text-center",
      )}
    >
      <Container>
        {mark && <div className="mb-6 flex justify-center lg:mb-7">{mark}</div>}
        {eyebrow && (
          <p className="mb-2.5 text-[14px] font-bold uppercase tracking-[0.08em] text-red-600">{eyebrow}</p>
        )}
        <h1 className="text-[34px] leading-[1.1] lg:text-[54px]">{title}</h1>
        {eyebrow && <span aria-hidden className="mt-4 block h-1 w-14 rounded-full bg-red-600 lg:mx-auto lg:mt-[18px]" />}
        {intro && (
          <p
            className={cn(
              "text-muted lg:mx-auto lg:max-w-[640px] lg:text-balance lg:text-lead",
              eyebrow ? "mt-3.5 lg:mt-[18px]" : "mt-2 lg:mt-3.5",
            )}
          >
            {intro}
          </p>
        )}
        {children}
      </Container>
    </section>
  );
}
