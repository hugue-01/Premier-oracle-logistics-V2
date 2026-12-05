import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[1240px] px-5 sm:px-6 lg:px-8", className)} {...props} />;
}

type Tone = "white" | "mist" | "navy";
const tones: Record<Tone, string> = {
  white: "bg-white",
  mist: "bg-mist",
  navy: "bg-navy-800 text-white [&_h1]:text-white [&_h2]:text-white [&_h3]:text-white",
};

export function Section({ tone = "white", className, ...props }: ComponentProps<"section"> & { tone?: Tone }) {
  return <section className={cn("py-10 lg:py-[72px]", tones[tone], className)} {...props} />;
}

/**
 * Ledger split: heading in the left 5 columns, content in the right 7.
 * Stacks on mobile. Use `stacked` when the content needs full width under the heading.
 */
export function SectionHeading({
  title,
  intro,
  onDark,
  center,
  className,
  as: H = "h2",
}: {
  title: ReactNode;
  intro?: ReactNode;
  onDark?: boolean;
  /** Centred statement heading with a one-line intro, used to open full-width sections. */
  center?: boolean;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("max-w-[34rem]", center && "mx-auto max-w-[44rem] text-center", className)}>
      <H className={cn(H === "h1" ? "text-[2.5rem] sm:text-h1" : "text-[2rem] sm:text-h2")}>{title}</H>
      {intro && (
        <p className={cn("mt-4 text-lead leading-relaxed", onDark ? "text-white/75" : "text-muted")}>{intro}</p>
      )}
    </div>
  );
}

export function Split({
  aside,
  children,
  center,
  asideRight,
  className,
}: {
  aside: ReactNode;
  children: ReactNode;
  /** Centre the two columns against each other on wide screens */
  center?: boolean;
  /** Show the aside on the right on wide screens. It still comes first on phones and for screen readers. */
  asideRight?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-10 lg:grid-cols-12 lg:gap-8", center && "lg:items-center", className)}>
      <div className={cn("min-w-0 lg:col-span-5", asideRight && "lg:order-last")}>{aside}</div>
      {/* min-w-0 lets wide children (tables) scroll inside the column instead of stretching the page */}
      <div className="min-w-0 lg:col-span-7">{children}</div>
    </div>
  );
}

/** Bordered surface. No shadow: shadows are reserved for floating UI. */
export function Panel({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("rounded-panel border border-line bg-white p-6", className)} {...props} />;
}

export function Badge({
  children,
  className,
  tone = "navy",
}: {
  children: ReactNode;
  className?: string;
  tone?: "navy" | "red" | "white";
}) {
  const t = {
    navy: "bg-navy-100 text-navy-800",
    red: "bg-red-50 text-red-700",
    white: "bg-white/10 text-white ring-1 ring-white/25",
  }[tone];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-small font-semibold", t, className)}>
      {children}
    </span>
  );
}
