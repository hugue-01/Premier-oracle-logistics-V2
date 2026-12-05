import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./layout";

/**
 * Page opening that tucks under the clear header.
 * Light: plain and left-aligned on phones, centred on a light tint on desktop.
 * Navy: the home page's navy band, on every screen size. The header turns white over it (see header.tsx).
 */
export function CenteredHero({
  title,
  intro,
  mark,
  children,
  centerOnPhone,
  navy,
}: {
  title: ReactNode;
  intro?: ReactNode;
  /** Sits above the title, e.g. the emblem */
  mark?: ReactNode;
  /** Sits under the intro: buttons or tabs */
  children?: ReactNode;
  centerOnPhone?: boolean;
  navy?: boolean;
}) {
  return (
    <section
      className={cn(
        "-mt-[72px] pt-[96px] lg:pb-11 lg:pt-[124px] lg:text-center",
        navy ? "bg-navy-800 pb-8 lg:pb-14" : "lg:bg-mist",
        centerOnPhone && "pb-8 text-center",
        centerOnPhone && !navy && "bg-mist",
      )}
    >
      <Container>
        {mark && <div className="mb-6 flex justify-center lg:mb-7">{mark}</div>}
        <h1 className={cn("text-[34px] leading-[1.1] lg:text-[54px]", navy && "text-white")}>{title}</h1>
        {intro && (
          <p className={cn("mt-2 lg:mx-auto lg:mt-3.5 lg:max-w-[640px] lg:text-balance lg:text-lead", navy ? "text-[#c9d4ec]" : "text-muted")}>
            {intro}
          </p>
        )}
        {children}
      </Container>
    </section>
  );
}
