import type { ReactNode } from "react";
import { Container } from "./layout";

/** Page opening: plain and left-aligned on phones, centred on a light tint on desktop. Tucks under the clear header. */
export function CenteredHero({
  title,
  intro,
  mark,
  children,
  centerOnPhone,
}: {
  title: ReactNode;
  intro?: ReactNode;
  /** Sits above the title, e.g. the emblem */
  mark?: ReactNode;
  /** Sits under the intro: buttons or tabs */
  children?: ReactNode;
  centerOnPhone?: boolean;
}) {
  return (
    <section
      className={`-mt-[72px] pt-[96px] lg:bg-mist lg:pb-11 lg:pt-[124px] lg:text-center ${centerOnPhone ? "bg-mist pb-8 text-center" : ""}`}
    >
      <Container>
        {mark && <div className="mb-6 flex justify-center lg:mb-7">{mark}</div>}
        <h1 className="text-[34px] leading-[1.1] lg:text-[54px]">{title}</h1>
        {intro && <p className="mt-2 text-muted lg:mx-auto lg:mt-3.5 lg:max-w-[640px] lg:text-balance lg:text-lead">{intro}</p>}
        {children}
      </Container>
    </section>
  );
}
