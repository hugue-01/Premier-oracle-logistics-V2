import Link from "next/link";
import { Container, Section, SectionHeading } from "@/components/ui/layout";

type Stop = { x: number; y: number; name: string; dx?: number; dy?: number; anchor?: "start" | "middle" | "end"; border?: boolean };

const central = "M300 220 L380 300 L540 300 L620 380 L790 380";
const northern = "M300 220 L300 150 L370 80 L650 80 L710 140 L790 140";
const regional = ["M300 220 L250 220 L200 170 L140 170", "M300 220 L260 260 L260 350", "M300 220 L240 160 L240 120"];

const stops: Stop[] = [
  { x: 380, y: 300, name: "Rusumo", dx: -12, dy: 22, anchor: "end", border: true },
  { x: 540, y: 300, name: "Isaka", dy: -14, anchor: "middle" },
  { x: 790, y: 380, name: "Dar es Salaam", dy: 30, anchor: "end" },
  { x: 300, y: 150, name: "Gatuna", dx: 14, dy: 5, border: true },
  { x: 400, y: 80, name: "Kampala", dy: -16, anchor: "middle" },
  { x: 520, y: 80, name: "Malaba", dy: -16, anchor: "middle", border: true },
  { x: 650, y: 80, name: "Nairobi", dy: -16, anchor: "middle" },
  { x: 790, y: 140, name: "Mombasa", dy: -16, anchor: "end" },
  { x: 140, y: 170, name: "Goma", dy: -14, anchor: "middle" },
  { x: 200, y: 170, name: "Gisenyi", dy: -14, anchor: "middle", border: true },
  { x: 260, y: 350, name: "Bujumbura", dy: 28, anchor: "middle" },
  { x: 260, y: 290, name: "Akanyaru", dx: -14, dy: 5, anchor: "end", border: true },
  { x: 240, y: 120, name: "Cyanika", dy: -14, anchor: "middle", border: true },
];

const legend = [
  {
    name: "Central Corridor",
    swatch: "bg-red-600",
    route: "Dar es Salaam, Isaka, Rusumo border, Kigali",
    note: "About 1,500 km. 3–5 days by road.",
  },
  {
    name: "Northern Corridor",
    swatch: "bg-navy-800",
    route: "Mombasa, Nairobi, Malaba, Kampala, Gatuna border, Kigali",
    note: "About 1,700 km. 4–6 days by road.",
  },
  {
    name: "Regional runs",
    swatch: "bg-[repeating-linear-gradient(90deg,var(--color-navy-600)_0_6px,transparent_6px_10px)]",
    route: "Goma via Gisenyi, Bujumbura via Akanyaru, Uganda via Cyanika",
    note: "Plus air cargo direct to Kigali International (KGL).",
  },
];

export function CorridorMap() {
  return (
    <Section id="corridors" tone="mist">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-6"
            title="Two corridors from the coast to Kigali"
            intro="Sea cargo for Rwanda lands at Dar es Salaam or Mombasa, then crosses by road. We pick the corridor that suits your cargo, port and timing."
          />
          <p className="hidden text-[15px] text-muted sm:block lg:col-span-5 lg:col-start-8">
            Schematic, not to scale. Border posts are marked with a square.
          </p>
        </div>

        <figure className="mt-10 overflow-hidden rounded-panel border border-line bg-white">
          <svg
            viewBox="0 0 900 440"
            role="img"
            aria-labelledby="corridor-map-title"
            className="hidden w-full sm:block"
          >
            <title id="corridor-map-title">
              Schematic map: the Central Corridor runs from Dar es Salaam through Isaka and the Rusumo border to Kigali.
              The Northern Corridor runs from Mombasa through Nairobi, Malaba, Kampala and the Gatuna border to Kigali.
            </title>
            {/* ocean */}
            <path d="M820 0 H900 V440 H840 C830 360 812 300 818 220 C824 140 812 60 820 0 Z" fill="var(--color-navy-50)" />
            <text x="868" y="250" fill="var(--color-navy-600)" fontSize="14" fontWeight="600" textAnchor="middle" transform="rotate(90 868 250)">
              Indian Ocean
            </text>
            {/* inbound sea lanes */}
            <g stroke="var(--color-navy-200)" strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" fill="none">
              <path d="M900 120 C860 130 820 138 800 140" />
              <path d="M900 400 C860 392 820 384 800 380" />
            </g>

            {regional.map((d) => (
              <path key={d} d={d} fill="none" stroke="var(--color-navy-600)" strokeWidth="3" strokeDasharray="7 5" strokeLinejoin="round" />
            ))}
            <path d={northern} fill="none" stroke="var(--color-navy-800)" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
            <path d={central} fill="none" stroke="var(--color-red-600)" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />

            {stops.map((s) =>
              s.border ? (
                <rect key={s.name} x={s.x - 7} y={s.y - 7} width="14" height="14" fill="white" stroke="var(--color-navy-800)" strokeWidth="3" />
              ) : (
                <circle key={s.name} cx={s.x} cy={s.y} r="7" fill="white" stroke="var(--color-navy-800)" strokeWidth="3" />
              ),
            )}
            {stops.map((s) => (
              <text
                key={s.name + "-label"}
                x={s.x + (s.dx ?? 0)}
                y={s.y + (s.dy ?? 0)}
                textAnchor={s.anchor ?? "start"}
                fontSize="15"
                fontWeight={s.border ? 500 : 600}
                fill={s.border ? "var(--color-muted)" : "var(--color-navy-800)"}
              >
                {s.name}
              </text>
            ))}

            {/* Kigali */}
            <circle cx="300" cy="220" r="20" fill="var(--color-red-600)" opacity="0.15" />
            <circle cx="300" cy="220" r="11" fill="var(--color-red-600)" stroke="white" strokeWidth="3" />
            <text x="324" y="214" fontSize="22" fontWeight="800" fill="var(--color-navy-800)" style={{ fontStretch: "125%" }}>
              Kigali
            </text>
            <text x="324" y="236" fontSize="13" fill="var(--color-muted)">
              Customs, warehousing, KGL airport
            </text>

            <text x="806" y="36" fontSize="13" fill="var(--color-navy-600)" textAnchor="end">
              Sea cargo from Asia, the Gulf, India and Europe
            </text>
          </svg>

          <figcaption className="grid divide-y divide-line border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:border-t">
            {legend.map((l) => (
              <div key={l.name} className="p-6">
                <p className="flex items-center gap-3 font-semibold text-navy-800">
                  <span aria-hidden className={`h-1.5 w-8 rounded-full ${l.swatch}`} />
                  {l.name}
                </p>
                <p className="mt-2 text-[15px] text-ink">{l.route}</p>
                <p className="tnum mt-1 text-small text-muted">{l.note}</p>
              </div>
            ))}
          </figcaption>
        </figure>

        <p className="mt-6 text-[15px] text-muted">
          See road prices on each corridor in{" "}
          <Link href="/rates#road" className="font-semibold text-navy-800 underline decoration-navy-200 underline-offset-4 hover:decoration-navy-800">
            rates and tariffs
          </Link>
          .
        </p>
      </Container>
    </Section>
  );
}
