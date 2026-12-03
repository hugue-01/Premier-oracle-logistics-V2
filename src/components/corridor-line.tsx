import type { CSSProperties, ReactNode } from "react";
import { Check, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export type LegMode = "sea" | "road" | "air";

export type Station = {
  name: string;
  detail?: ReactNode;
  /** Icon shown in the station node (ignored in numbered mode and for completed progress stops) */
  icon?: LucideIcon;
  /** Time to the NEXT station, written out in full, e.g. "About 4 weeks by sea" */
  leg?: string;
  /** Short form shown in the pill on the line at large sizes, e.g. "4 weeks" */
  legShort?: string;
  /** How the NEXT leg travels: sea legs are dashed, road and air legs are solid */
  legMode?: LegMode;
  /** Icon in the leg pill */
  legIcon?: LucideIcon;
};

/**
 * The corridor line: the site's signature element.
 * A shipment's real route as one line of station nodes. Horizontal from `sm`, vertical on phones
 * (or always vertical with `vertical`).
 *
 * - Route mode (no `current`): the whole route is lit; the last station (the destination) is filled.
 * - Progress mode (`current` = index): completed stops show a check, the current stop is ringed,
 *   upcoming stops and legs are muted and dashed.
 * - `numbered`: nodes show step numbers instead of icons.
 * - `animate`: legs draw in turn and nodes pop in once on load. Use once per page (the hero).
 */
export function CorridorLine({
  stations,
  current,
  animate,
  onDark,
  numbered,
  vertical,
  className,
  label,
}: {
  stations: Station[];
  current?: number;
  animate?: boolean;
  onDark?: boolean;
  numbered?: boolean;
  vertical?: boolean;
  className?: string;
  label: string;
}) {
  const h = !vertical;
  const last = stations.length - 1;
  const progress = current !== undefined;
  const dashed = h ? "leg-dashed" : "leg-dashed-v";

  return (
    <ol
      aria-label={label}
      className={cn("grid", h && "sm:grid-cols-[repeat(var(--n),minmax(0,1fr))]", className)}
      style={{ "--n": stations.length } as CSSProperties}
    >
      {stations.map((s, i) => {
        const state: "done" | "current" | "upcoming" | "route" = !progress
          ? "route"
          : i < current!
            ? "done"
            : i === current
              ? "current"
              : "upcoming";
        const legLit = !progress || i < current!;
        const isDestination = !progress && i === last;
        const sea = s.legMode === "sea";
        const nodeDelay = animate ? ({ animationDelay: `${150 + i * 260}ms` } as CSSProperties) : undefined;
        const legDelay = animate ? ({ animationDelay: `${280 + i * 260}ms` } as CSSProperties) : undefined;
        const Icon = state === "done" ? Check : s.icon;
        const LegIcon = s.legIcon;

        return (
          <li
            key={s.name + i}
            aria-current={state === "current" ? "step" : undefined}
            className={cn(
              "relative flex gap-4 pb-9 last:pb-0",
              h && "sm:flex-col sm:items-center sm:gap-0 sm:px-2 sm:pb-0 sm:text-center",
            )}
          >
            {/* Leg to the next station */}
            {i < last && (
              <span
                aria-hidden
                className={cn(
                  "absolute bottom-[6px] left-[20.5px] top-[50px] w-[3px]",
                  h &&
                    "sm:bottom-auto sm:left-[calc(50%+28px)] sm:right-[calc(-50%+28px)] sm:top-[20.5px] sm:h-[3px] sm:w-auto",
                )}
              >
                {/* base track */}
                <span
                  className={cn(
                    "absolute inset-0 rounded-full",
                    onDark ? "text-white/20" : "text-line-strong",
                    sea || !legLit ? dashed : "bg-current",
                  )}
                />
                {/* lit overlay */}
                {legLit && (
                  <span
                    className={cn(
                      "absolute inset-0 origin-top rounded-full",
                      h && "sm:origin-left",
                      onDark ? "text-red-400" : "text-red-600",
                      sea ? dashed : "bg-current",
                      animate && "animate-[grow-y_480ms_var(--ease-out-soft)_both]",
                      animate && h && "sm:animate-[grow-x_480ms_var(--ease-out-soft)_both]",
                    )}
                    style={legDelay}
                  />
                )}
                {/* duration pill, sitting on the line at large sizes */}
                {h && (s.legShort || s.leg) && (
                  <span
                    className={cn(
                      "tnum absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[12.5px] font-medium lg:inline-flex",
                      onDark ? "border-white/20 bg-navy-800 text-white/90" : "border-line bg-white text-navy-800",
                      !legLit && "text-muted",
                      animate && "animate-[fade-in_300ms_both]",
                    )}
                    style={animate ? { animationDelay: `${560 + i * 260}ms` } : undefined}
                  >
                    {LegIcon && <LegIcon className={cn("size-3.5", onDark ? "text-red-400" : "text-red-600")} />}
                    {s.legShort ?? s.leg}
                  </span>
                )}
              </span>
            )}

            {/* Station node */}
            <span
              aria-hidden
              className={cn(
                "tnum relative z-10 grid size-11 shrink-0 place-items-center rounded-full border-2 font-title text-[15px] font-semibold",
                state === "route" &&
                  (isDestination
                    ? onDark
                      ? "border-red-600 bg-red-600 text-white ring-[6px] ring-red-600/25"
                      : "border-red-600 bg-red-600 text-white"
                    : onDark
                      ? "border-red-400 bg-navy-800 text-white"
                      : "border-red-600 bg-white text-navy-800"),
                state === "done" && "border-red-600 bg-red-600 text-white",
                state === "current" &&
                  (onDark
                    ? "border-red-400 bg-navy-800 text-white ring-[6px] ring-red-400/25"
                    : "border-red-600 bg-white text-red-600 ring-[6px] ring-red-600/15"),
                state === "upcoming" &&
                  (onDark ? "border-white/30 bg-navy-800 text-white/60" : "border-line-strong bg-white text-muted"),
                animate && "animate-[pop-in_420ms_var(--ease-out-soft)_both]",
              )}
              style={nodeDelay}
            >
              {numbered && state !== "done" ? i + 1 : Icon ? <Icon className="size-5" strokeWidth={2} /> : i + 1}
            </span>

            {/* Labels */}
            <div
              className={cn(
                "min-w-0 pt-2",
                h && "sm:mt-4 sm:pt-0",
                animate && "animate-[rise-in_380ms_var(--ease-out-soft)_both]",
              )}
              style={nodeDelay}
            >
              {progress && (
                <span className="sr-only">
                  {state === "done" ? "Completed: " : state === "current" ? "Current: " : "Upcoming: "}
                </span>
              )}
              <p
                className={cn(
                  "font-title text-[16px] font-semibold leading-snug",
                  onDark ? "text-white" : state === "upcoming" ? "text-muted" : "text-navy-800",
                )}
              >
                {s.name}
              </p>
              {s.detail && (
                <div className={cn("mt-1 text-[14px] leading-snug", onDark ? "text-white/70" : "text-muted")}>
                  {s.detail}
                </div>
              )}
              {s.leg && i < last && (
                <p
                  className={cn(
                    "tnum mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold",
                    h && "lg:hidden",
                    onDark ? "text-red-400" : "text-red-700",
                  )}
                >
                  {LegIcon && <LegIcon aria-hidden className="size-3.5" />}
                  {s.leg}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
