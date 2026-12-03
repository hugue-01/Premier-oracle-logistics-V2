import Link from "next/link";
import { Container, Section, SectionHeading } from "@/components/ui/layout";

/**
 * Schematic of the two road corridors from the coast to Kigali.
 * Drawn light on purpose: hairline curves on an airy dotted field, small open stops,
 * and a slow trickle of cargo flowing along each corridor towards Kigali.
 */

type Stop = { x: number; y: number; name: string; dx?: number; dy?: number; anchor?: "start" | "middle" | "end"; border?: boolean };

// Smooth curves through the same stops, all drawn outward from Kigali so the flow runs home.
const central = "M300 220 C330 262 350 300 380 300 S500 292 540 300 S700 380 790 380";
const northern = "M300 220 C294 186 290 162 300 150 S360 82 400 80 S480 77 520 80 S610 83 650 80 S760 112 790 140";
const regional = [
  "M300 220 C262 214 232 192 200 170 S160 168 140 170",
  "M300 220 C272 240 260 266 260 290 S260 330 260 350",
  "M300 220 C272 192 246 152 240 120",
];

const stops: Stop[] = [
  { x: 380, y: 300, name: "Rusumo", dx: -10, dy: 22, anchor: "end", border: true },
  { x: 540, y: 300, name: "Isaka", dy: -14, anchor: "middle" },
  { x: 790, y: 380, name: "Dar es Salaam", dy: 28, anchor: "end" },
  { x: 300, y: 150, name: "Gatuna", dx: 12, dy: 4, border: true },
  { x: 400, y: 80, name: "Kampala", dy: -14, anchor: "middle" },
  { x: 520, y: 80, name: "Malaba", dy: -14, anchor: "middle", border: true },
  { x: 650, y: 80, name: "Nairobi", dy: -14, anchor: "middle" },
  { x: 790, y: 140, name: "Mombasa", dy: -14, anchor: "end" },
  { x: 140, y: 170, name: "Goma", dy: -12, anchor: "middle" },
  { x: 200, y: 170, name: "Gisenyi", dy: -12, anchor: "middle", border: true },
  { x: 260, y: 350, name: "Bujumbura", dy: 24, anchor: "middle" },
  { x: 260, y: 290, name: "Akanyaru", dx: -12, dy: 4, anchor: "end", border: true },
  { x: 240, y: 120, name: "Cyanika", dy: -12, anchor: "middle", border: true },
];

const legend = [
  { name: "Central Corridor", swatch: "bg-red-600", route: "Dar es Salaam to Kigali via Rusumo", note: "About 1,500 km. 3–5 days." },
  { name: "Northern Corridor", swatch: "bg-navy-600", route: "Mombasa to Kigali via Kampala and Gatuna", note: "About 1,700 km. 4–6 days." },
  {
    name: "Regional runs",
    swatch: "bg-[repeating-linear-gradient(90deg,var(--color-navy-200)_0_4px,transparent_4px_7px)]",
    route: "Goma, Bujumbura and Uganda",
    note: "Plus air cargo direct to Kigali (KGL).",
  },
];

export function CorridorMap() {
  return (
    <Section id="corridors" tone="mist">
      <Container>
        <SectionHeading
          center
          title="Two roads to Kigali"
          intro="Sea cargo lands at Dar es Salaam or Mombasa, then crosses by road."
        />

        <figure className="mt-12">
          <div className="relative overflow-hidden rounded-[28px] bg-[radial-gradient(120%_90%_at_30%_50%,white,var(--color-navy-50))]">
            <svg viewBox="0 0 900 440" role="img" aria-labelledby="corridor-map-title" className="hidden w-full sm:block">
              <title id="corridor-map-title">
                Schematic map: the Central Corridor runs from Dar es Salaam through Isaka and the Rusumo border to Kigali.
                The Northern Corridor runs from Mombasa through Nairobi, Malaba, Kampala and the Gatuna border to Kigali.
              </title>
              <defs>
                <pattern id="cm-dots" width="18" height="18" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1" fill="var(--color-navy-200)" opacity="0.55" />
                </pattern>
                <linearGradient id="cm-ocean" x1="0" x2="1">
                  <stop offset="0" stopColor="var(--color-navy-100)" stopOpacity="0" />
                  <stop offset="1" stopColor="var(--color-navy-100)" stopOpacity="0.9" />
                </linearGradient>
                <linearGradient id="cm-central" x1="300" y1="0" x2="790" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="var(--color-red-600)" />
                  <stop offset="1" stopColor="var(--color-red-400)" />
                </linearGradient>
                <linearGradient id="cm-northern" x1="300" y1="0" x2="790" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="var(--color-navy-700)" />
                  <stop offset="1" stopColor="var(--color-navy-600)" stopOpacity="0.75" />
                </linearGradient>
                <radialGradient id="cm-glow">
                  <stop offset="0" stopColor="var(--color-red-600)" stopOpacity="0.22" />
                  <stop offset="1" stopColor="var(--color-red-600)" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="900" height="440" fill="url(#cm-dots)" />
              {/* coast and ocean */}
              <path d="M812 0 C800 90 826 160 814 230 C804 300 826 370 818 440 H900 V0 Z" fill="url(#cm-ocean)" />
              <path d="M812 0 C800 90 826 160 814 230 C804 300 826 370 818 440" fill="none" stroke="var(--color-navy-200)" strokeWidth="1" />
              <text x="866" y="222" fill="var(--color-navy-600)" fontSize="12" fontWeight="500" letterSpacing="2" textAnchor="middle" transform="rotate(90 866 222)" opacity="0.7">
                Indian Ocean
              </text>
              <g stroke="var(--color-navy-200)" strokeWidth="1.25" strokeDasharray="1 6" strokeLinecap="round" fill="none">
                <path d="M900 112 C860 124 822 136 796 140" />
                <path d="M900 408 C860 396 822 384 796 380" />
              </g>

              {regional.map((d) => (
                <path key={d} d={d} fill="none" stroke="var(--color-navy-200)" strokeWidth="1.75" strokeDasharray="2 5" strokeLinecap="round" />
              ))}

              {/* soft underlay, then the hairline corridor itself */}
              <path d={northern} fill="none" stroke="var(--color-navy-600)" strokeOpacity="0.08" strokeWidth="12" strokeLinecap="round" />
              <path d={central} fill="none" stroke="var(--color-red-600)" strokeOpacity="0.08" strokeWidth="12" strokeLinecap="round" />
              <path d={northern} fill="none" stroke="url(#cm-northern)" strokeWidth="2.5" strokeLinecap="round" />
              <path d={central} fill="none" stroke="url(#cm-central)" strokeWidth="2.5" strokeLinecap="round" />

              {/* cargo trickling towards Kigali */}
              <g className="motion-reduce:hidden" fill="none" strokeLinecap="round" strokeWidth="4" strokeDasharray="0.1 44">
                <path d={northern} stroke="var(--color-navy-700)" className="animate-[corridor-flow_3s_linear_infinite]" />
                <path d={central} stroke="var(--color-red-600)" className="animate-[corridor-flow_3s_linear_infinite]" />
              </g>

              {stops.map((s) =>
                s.border ? (
                  <rect
                    key={s.name}
                    x={s.x - 4.5}
                    y={s.y - 4.5}
                    width="9"
                    height="9"
                    rx="2"
                    transform={`rotate(45 ${s.x} ${s.y})`}
                    fill="white"
                    stroke="var(--color-navy-600)"
                    strokeWidth="1.5"
                  />
                ) : (
                  <circle key={s.name} cx={s.x} cy={s.y} r="5" fill="white" stroke="var(--color-navy-700)" strokeWidth="1.75" />
                ),
              )}
              {stops.map((s) => (
                <text
                  key={s.name + "-label"}
                  x={s.x + (s.dx ?? 0)}
                  y={s.y + (s.dy ?? 0)}
                  textAnchor={s.anchor ?? "start"}
                  fontSize={s.border ? 12 : 14}
                  fontWeight={s.border ? 500 : 600}
                  fill={s.border ? "var(--color-muted)" : "var(--color-navy-800)"}
                >
                  {s.name}
                </text>
              ))}

              {/* Kigali */}
              <circle cx="300" cy="220" r="46" fill="url(#cm-glow)" />
              <circle cx="300" cy="220" r="9" fill="none" stroke="var(--color-red-600)" strokeWidth="1.5" className="origin-[300px_220px] animate-[kigali-ping_2.8s_var(--ease-out-soft)_infinite] motion-reduce:hidden" />
              <circle cx="300" cy="220" r="7" fill="var(--color-red-600)" stroke="white" strokeWidth="2.5" />
              <text x="322" y="214" fontSize="22" fontWeight="800" letterSpacing="-0.5" fill="var(--color-navy-800)">
                Kigali
              </text>
              <text x="322" y="233" fontSize="12" fill="var(--color-muted)">
                Customs, warehousing, KGL airport
              </text>

              <text x="796" y="32" fontSize="12" fill="var(--color-navy-600)" textAnchor="end" opacity="0.8">
                Sea cargo from Asia, the Gulf, India and Europe
              </text>
            </svg>
            <p className="absolute bottom-4 left-5 hidden text-[12px] text-muted sm:block">
              Schematic, not to scale. Borders shown as small diamonds.
            </p>
          </div>

          <figcaption className="mt-6 grid gap-3 sm:grid-cols-3">
            {legend.map((l) => (
              <div key={l.name} className="rounded-2xl bg-white px-5 py-4">
                <p className="flex items-center gap-3 text-[15px] font-semibold text-navy-800">
                  <span aria-hidden className={`h-[3px] w-7 rounded-full ${l.swatch}`} />
                  {l.name}
                </p>
                <p className="mt-1.5 text-[15px] text-ink">{l.route}</p>
                <p className="tnum text-small text-muted">{l.note}</p>
              </div>
            ))}
          </figcaption>
        </figure>

        <p className="mt-6 text-center text-[15px] text-muted">
          Road prices for each corridor are on the{" "}
          <Link href="/rates#road" className="font-semibold text-navy-800 underline decoration-navy-200 underline-offset-4 hover:decoration-navy-800">
            rates page
          </Link>
          .
        </p>
      </Container>
    </Section>
  );
}
