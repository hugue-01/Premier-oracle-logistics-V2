import { useId } from "react";
import { cn } from "@/lib/cn";

/**
 * Premier Oracle emblem: navy "P", red orbit swoosh, globe, open crescent "O" and rising arrow.
 * Redrawn as vector from the promotional badge (source: assets/raw-logo.jpg; master: assets/brand/emblem.svg).
 * `tone="white"` is for navy backgrounds. `simple` drops the continents for tiny sizes (< 24px).
 */
export function Emblem({
  className,
  tone = "color",
  simple,
}: {
  className?: string;
  tone?: "color" | "white";
  simple?: boolean;
}) {
  const clip = useId();
  const navy = tone === "white" ? "#FFFFFF" : "#0B2562";
  const globe = tone === "white" ? "#FFFFFF" : "#0D2B7A";
  const land = tone === "white" ? "#0B2562" : "#FFFFFF";
  const red = "#D91E2A";
  return (
    <svg viewBox="0 0 292 190" className={cn("shrink-0", className)} aria-hidden>
      <defs>
        <clipPath id={clip}>
          <circle cx="168" cy="104" r="40" />
        </clipPath>
      </defs>
      <path fill={navy} fillRule="evenodd" d={EMBLEM.p} />
      <path fill={red} d={EMBLEM.swoosh} />
      <circle cx="168" cy="104" r="40" fill={globe} />
      {!simple && (
        <g clipPath={`url(#${clip})`}>
          <g fill={land} transform={EMBLEM.landTransform}>
            {EMBLEM.land.map((d) => (
              <path key={d} d={d} />
            ))}
            <ellipse cx="152" cy="104" rx="2" ry="4" transform="rotate(20 152 104)" />
          </g>
        </g>
      )}
      <path fill={red} d={EMBLEM.ring} />
      <path fill="none" stroke={red} strokeWidth="8" strokeLinecap="round" d={EMBLEM.arrow} />
      <path fill={red} d={EMBLEM.head} />
    </svg>
  );
}

export const EMBLEM = {
  p: "M14 16h82a48 48 0 0 1 0 96H40v56H14zM40 40v48h52a24 24 0 0 0 0-48z",
  swoosh: "M2 170C26 118 86 66 158 44C100 72 56 112 30 172Q16 178 2 170z",
  landTransform: "translate(168 104) scale(1.333) translate(-134 -88)",
  land: [
    "M116 66c4-6 12-8 18-6 4 2 8 4 6 8-4 2-10 2-14 2-4 1-8 0-10-4z",
    "M120 76c6-4 14-3 20-2l6 4c4 2 8 6 6 10-2 4-6 6-6 12 0 6-6 12-10 14-3-4-2-10-5-15-2-5-5-7-9-9-4-2-6-8-2-14z",
    "M148 76c4 0 10 4 12 10-3 2-7 0-9-3-2-2-4-4-3-7z",
  ],
  ring: "M150 48A60 60 0 1 1 150 156A55 55 0 1 0 150 48z",
  arrow: "M114 170C176 182 240 156 264 82",
  head: "M282 48L250 74L278 90z",
};

export function Logo({ className, onDark }: { className?: string; onDark?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Emblem className="h-10 w-auto" tone={onDark ? "white" : "color"} />
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span className="font-wide text-[16px] font-extrabold tracking-tight">
          <span className={onDark ? "text-white" : "text-navy-800"}>PREMIER </span>
          <span className={onDark ? "text-red-400" : "text-red-600"}>ORACLE</span>
        </span>
        <span
          className={cn(
            "mt-1 text-[9.5px] font-semibold tracking-[0.32em]",
            onDark ? "text-white/70" : "text-navy-700",
          )}
        >
          LOGISTICS LTD.
        </span>
      </span>
    </span>
  );
}
