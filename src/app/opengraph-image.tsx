import { ImageResponse } from "next/og";
import { EMBLEM } from "@/components/brand/logo";
import { site } from "@/lib/site";

export const alt = `${site.name}: ${site.slogan}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share card: navy ground, white emblem and the corridor line in crimson. */
export default function OpengraphImage() {
  const stops = ["Port of loading", "Dar es Salaam", "Rusumo", "Customs", "Your door"];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#0B2562", color: "white", padding: 72 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="138" height="90" viewBox="0 0 292 190">
            <path fill="#FFFFFF" fillRule="evenodd" d={EMBLEM.p} />
            <path fill="#D91E2A" d={EMBLEM.swoosh} />
            <circle cx="168" cy="104" r="40" fill="#FFFFFF" />
            <path fill="#D91E2A" d={EMBLEM.ring} />
            <path fill="none" stroke="#D91E2A" strokeWidth="8" strokeLinecap="round" d={EMBLEM.arrow} />
            <path fill="#D91E2A" d={EMBLEM.head} />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 40, fontWeight: 800, letterSpacing: -1 }}>
              PREMIER&nbsp;<span style={{ color: "#F45F67" }}>ORACLE</span>
            </div>
            <div style={{ fontSize: 18, letterSpacing: 8, opacity: 0.75 }}>LOGISTICS LTD.</div>
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 68, fontWeight: 800, lineHeight: 1.05, marginTop: 64, maxWidth: 940, letterSpacing: -2 }}>
          From the port of loading to your door in Kigali
        </div>
        <div style={{ display: "flex", marginTop: "auto", position: "relative", width: "100%" }}>
          <div style={{ position: "absolute", left: 8, right: 8, top: 7, height: 4, background: "#D91E2A" }} />
          {stops.map((s) => (
            <div key={s} style={{ display: "flex", flexDirection: "column", flex: 1 }}>
              <div style={{ width: 18, height: 18, borderRadius: 9, background: "#D91E2A" }} />
              <div style={{ marginTop: 16, fontSize: 24, fontWeight: 700 }}>{s}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
