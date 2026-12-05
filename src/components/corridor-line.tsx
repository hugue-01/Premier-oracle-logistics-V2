import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type Station = {
  name: string;
  detail?: ReactNode;
  /** e.g. "26 days" — the leg time from this station to the next */
  leg?: string;
};

/**
 * The corridor line: the site's signature element (PLAN.md §6).
 * A route drawn as one red line with stations. Horizontal from `sm`, vertical on phones.
 *
 * - Route mode (no `current`): every station and leg is lit.
 * - Progress mode (`current` = index): lit up to the current station, the rest muted.
 * - `animate` draws the line once on load (use only once per page: in the hero).
 */
export function CorridorLine({
  stations,
  current,
  animate,
  onDark,
  numbered,
  className,
  label,
  vertical,
  centered,
}: {
  stations: Station[];
  current?: number;
  animate?: boolean;
  onDark?: boolean;
  numbered?: boolean;
  className?: string;
  label: string;
  /** Always vertical, e.g. in a narrow sidebar */
  vertical?: boolean;
  /** From `sm`, centre each station under its dot so the line sits evenly across the width */
  centered?: boolean;
}) {
  const h = !vertical;
  const mid = h && centered;
  const last = stations.length - 1;
  const lit = (i: number) => current === undefined || i <= current;
  return (
    <ol
      aria-label={label}
      className={cn("grid", h && "sm:grid-cols-[repeat(var(--n),minmax(0,1fr))]", className)}
      style={{ "--n": stations.length } as CSSProperties}
    >
      {stations.map((s, i) => {
        const isLit = lit(i);
        const legLit = current === undefined ? true : i < current;
        const isCurrent = current === i;
        const delay = { animationDelay: `${120 + i * 220}ms` } as CSSProperties;
        return (
          <li
            key={s.name + i}
            aria-current={isCurrent ? "step" : undefined}
            className={cn("relative pb-6 pl-8 last:pb-0", h && "sm:pb-0 sm:pl-0 sm:pr-4", mid && "sm:px-2 sm:text-center")}
          >
            {/* leg to the next station */}
            {i < last && (
              <span
                aria-hidden
                className={cn(
                  "absolute left-[7px] top-4 h-full w-0.5",
                  h && "sm:left-4 sm:top-[7px] sm:h-0.5 sm:w-full",
                  mid && "sm:left-1/2",
                  onDark ? "bg-white/20" : "bg-navy-100",
                )}
              >
                <span
                  className={cn(
                    "absolute inset-0 origin-top bg-red-600",
                    h && "sm:origin-left",
                    !legLit && "hidden",
                    animate && "animate-[grow-y_420ms_var(--ease-out-soft)_both]",
                    animate && h && "sm:animate-[grow-x_420ms_var(--ease-out-soft)_both]",
                  )}
                  style={animate ? { animationDelay: `${260 + i * 220}ms` } : undefined}
                />
              </span>
            )}
            {/* station dot */}
            <span
              aria-hidden
              className={cn(
                "absolute left-0 top-0 grid size-4 place-items-center rounded-full border-2",
                isLit ? "border-red-600 bg-red-600" : onDark ? "border-white/40 bg-navy-800" : "border-navy-200 bg-white",
                isCurrent && "ring-4 ring-red-600/20",
                mid && "sm:left-[calc(50%-8px)]",
                animate && "animate-[fade-in_240ms_both]",
              )}
              style={animate ? delay : undefined}
            />
            <div
              className={cn(h && "sm:mt-7", animate && "animate-[rise-in_360ms_var(--ease-out-soft)_both]")}
              style={animate ? delay : undefined}
            >
              {numbered && (
                <span className={cn("tnum text-small font-semibold", onDark ? "text-white/60" : "text-muted")}>
                  Step {i + 1}
                </span>
              )}
              <p
                className={cn(
                  "font-semiwide text-[17px] font-bold leading-snug",
                  onDark ? "text-white" : isLit ? "text-navy-800" : "text-muted",
                )}
              >
                {s.name}
              </p>
              {s.detail && (
                <div className={cn("mt-1 text-[15px] leading-snug", onDark ? "text-white/70" : "text-muted")}>{s.detail}</div>
              )}
              {s.leg && (
                <p className={cn("tnum mt-2 text-small font-semibold", onDark ? "text-red-50" : "text-red-700")}>{s.leg}</p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
