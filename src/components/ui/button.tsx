import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "inverse" | "ghost" | "whatsapp";
type Size = "md" | "lg" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-bold font-semiwide whitespace-nowrap transition-[background-color,color,border-color] duration-150 active:translate-y-px disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-red-600 text-white hover:bg-red-700",
  secondary: "border border-navy-800 text-navy-800 bg-white hover:bg-navy-800 hover:text-white",
  inverse: "border border-white/45 text-white hover:bg-white hover:text-navy-800",
  ghost: "text-navy-800 hover:bg-navy-50",
  whatsapp: "bg-whatsapp text-[#063b1d] hover:brightness-95",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-[14px]",
  md: "h-12 px-6 text-[15px]",
  lg: "h-[52px] px-[22px] text-[17px]",
};

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: Omit<Common, "children">) {
  return cn(base, variants[variant], sizes[size], className);
}

export function Button({
  variant,
  size,
  className,
  ...props
}: Common & ComponentProps<"button">) {
  return <button className={buttonClasses({ variant, size, className })} {...props} />;
}

export function ButtonLink({
  variant,
  size,
  className,
  href,
  ...props
}: Common & ComponentProps<typeof Link>) {
  const external = typeof href === "string" && /^(https?:|tel:|mailto:)/.test(href);
  if (external) {
    return (
      <a
        href={href as string}
        className={buttonClasses({ variant, size, className })}
        {...(href.toString().startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(props as ComponentProps<"a">)}
      />
    );
  }
  return <Link href={href} className={buttonClasses({ variant, size, className })} {...props} />;
}
