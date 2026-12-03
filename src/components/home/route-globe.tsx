"use client";

import { useEffect, useRef } from "react";
import { LAND_DOTS } from "@/data/globe-dots";

/**
 * Small dotted Earth showing the lanes Premier Oracle runs into Rwanda.
 * Canvas, no libraries: an orthographic projection that sways gently over the Indian Ocean
 * so every lane stays on the visible face, with cargo pulses travelling along each lane.
 * Reduced motion: one still frame.
 */

type Mode = "sea" | "air" | "road";
type LonLat = [number, number];

// Waypoints keep sea lanes on water (Malacca Strait, south of Sri Lanka, Horn of Africa).
const LANES: { mode: Mode; points: LonLat[] }[] = [
  {
    mode: "sea", // Shanghai to Mombasa
    points: [[121.5, 31.2], [123, 27], [119, 21], [111, 13], [106, 5], [104, 1.3], [98.5, 5.5], [95, 6.2], [80.5, 5.3], [60, -2], [39.7, -4.05]],
  },
  {
    mode: "sea", // Guangzhou (Nansha) to Dar es Salaam
    points: [[113.6, 22.6], [112, 17], [108, 9], [105, 3], [104, 1.3], [98.5, 5.5], [95, 6.2], [80.5, 5.3], [62, -4], [39.3, -6.8]],
  },
  {
    mode: "sea", // Jebel Ali (Dubai) to Dar es Salaam
    points: [[55, 25], [56.5, 26.4], [58.5, 23.6], [59.8, 22.3], [56, 14], [48, 2], [42, -4.5], [39.3, -6.8]],
  },
  {
    mode: "sea", // Nhava Sheva (Mumbai) to Mombasa
    points: [[72.8, 18.9], [68, 12], [55, 2], [42.5, -3.6], [39.7, -4.05]],
  },
  { mode: "road", points: [[39.3, -6.8], [35.7, -6.2], [33, -3.6], [30.78, -2.38], [30.06, -1.95]] }, // Central Corridor
  { mode: "road", points: [[39.7, -4.05], [36.8, -1.3], [34.2, 0.5], [32.6, 0.3], [30.06, -1.95]] }, // Northern Corridor
  { mode: "air", points: [[55.36, 25.25], [30.06, -1.95]] }, // Dubai to Kigali by air
];

const PLACES: { name: string; at: LonLat; kind: "origin" | "port" | "home"; dx?: number; dy?: number }[] = [
  { name: "Shanghai", at: [121.5, 31.2], kind: "origin", dx: 8, dy: -6 },
  { name: "Guangzhou", at: [113.6, 22.6], kind: "origin", dx: -8, dy: -8 },
  { name: "Dubai", at: [55.2, 25.1], kind: "origin", dx: 8, dy: -6 },
  { name: "Mumbai", at: [72.8, 18.9], kind: "origin", dx: 8, dy: 4 },
  { name: "Mombasa", at: [39.7, -4.05], kind: "port", dx: 8, dy: -4 },
  { name: "Dar es Salaam", at: [39.3, -6.8], kind: "port", dx: 8, dy: 10 },
  { name: "Kigali", at: [30.06, -1.95], kind: "home", dx: -10, dy: -10 },
];

const RAD = Math.PI / 180;

function toVec([lon, lat]: LonLat): [number, number, number] {
  const l = lon * RAD, p = lat * RAD;
  return [Math.cos(p) * Math.cos(l), Math.cos(p) * Math.sin(l), Math.sin(p)];
}
function toLonLat([x, y, z]: [number, number, number]): LonLat {
  return [Math.atan2(y, x) / RAD, Math.asin(Math.max(-1, Math.min(1, z))) / RAD];
}

/** Great-circle points between waypoints, about one per degree. `t` runs 0..1 along the whole lane. */
function densify(points: LonLat[]) {
  const out: { at: LonLat; t: number }[] = [];
  const segs: { a: [number, number, number]; b: [number, number, number]; w: number }[] = [];
  let total = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const a = toVec(points[i]), b = toVec(points[i + 1]);
    const w = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
    segs.push({ a, b, w });
    total += w;
  }
  let run = 0;
  for (const { a, b, w } of segs) {
    const steps = Math.max(2, Math.ceil(w / RAD));
    for (let s = 0; s < steps; s++) {
      const f = s / steps;
      const k1 = Math.sin((1 - f) * w) / Math.sin(w || 1), k2 = Math.sin(f * w) / Math.sin(w || 1);
      const v: [number, number, number] = w ? [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2] : a;
      out.push({ at: toLonLat(v), t: (run + f * w) / total });
    }
    run += w;
  }
  out.push({ at: points[points.length - 1], t: 1 });
  return out;
}

const PATHS = LANES.map((l) => ({ mode: l.mode, pts: densify(l.points) }));

const COLORS = {
  sea: "244, 95, 103", // red-400
  road: "255, 255, 255",
  air: "201, 211, 234", // navy-200
};

export function RouteGlobe({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const font = getComputedStyle(canvas).fontFamily;
    let size = 0, dpr = 1, raf = 0, visible = true;
    const start = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = rect.width;
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      if (reduce) draw(0);
    };

    function draw(time: number) {
      if (!ctx) return;
      const R = size * 0.46, cx = size / 2, cy = size / 2;
      // Sway between 42°E and 74°E: Kigali, the coast and the Asian ports stay on the visible face.
      const lon0 = (58 + 16 * Math.sin(time / 9000)) * RAD;
      const lat0 = 6 * RAD;
      const sinP0 = Math.sin(lat0), cosP0 = Math.cos(lat0);

      const project = (lon: number, lat: number, lift = 1) => {
        const l = lon * RAD - lon0, p = lat * RAD;
        const cosP = Math.cos(p), sinP = Math.sin(p), cosL = Math.cos(l);
        const depth = sinP0 * sinP + cosP0 * cosP * cosL;
        return {
          x: cx + R * lift * cosP * Math.sin(l),
          y: cy - R * lift * (cosP0 * sinP - sinP0 * cosP * cosL),
          depth,
        };
      };

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      // Halo and sphere
      const halo = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.16);
      halo.addColorStop(0, "rgba(26, 58, 143, 0.55)");
      halo.addColorStop(1, "rgba(26, 58, 143, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.16, 0, Math.PI * 2);
      ctx.fill();

      const sphere = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
      sphere.addColorStop(0, "#1a3a8f");
      sphere.addColorStop(0.65, "#0d2b7a");
      sphere.addColorStop(1, "#071a45");
      ctx.fillStyle = sphere;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Land as dots, fading towards the limb
      const dot = Math.max(1.2, size / 300);
      for (let i = 0; i < LAND_DOTS.length; i += 2) {
        const p = project(LAND_DOTS[i], LAND_DOTS[i + 1]);
        if (p.depth <= 0.02) continue;
        ctx.fillStyle = `rgba(255, 255, 255, ${0.18 + 0.6 * p.depth})`;
        ctx.fillRect(p.x - dot / 2, p.y - dot / 2, dot, dot);
      }

      // Lanes
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      PATHS.forEach((lane, li) => {
        const lift = (t: number) => (lane.mode === "air" ? 1 + 0.12 * Math.sin(Math.PI * t) : 1.004);
        ctx.strokeStyle = `rgba(${COLORS[lane.mode]}, ${lane.mode === "sea" ? 0.55 : 0.6})`;
        ctx.lineWidth = lane.mode === "road" ? 1.8 : 1.3;
        ctx.setLineDash(lane.mode === "air" ? [3, 4] : []);
        ctx.beginPath();
        let pen = false;
        for (const pt of lane.pts) {
          const p = project(pt.at[0], pt.at[1], lift(pt.t));
          if (p.depth <= 0 && lane.mode !== "air") {
            pen = false;
            continue;
          }
          if (pen) ctx.lineTo(p.x, p.y);
          else ctx.moveTo(p.x, p.y);
          pen = true;
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Cargo pulse: a short bright trail moving towards Rwanda
        if (!reduce) {
          const speed = lane.mode === "road" ? 7000 : lane.mode === "air" ? 5000 : 11000;
          const head = ((time + li * 1700) % speed) / speed;
          const tail = Math.max(0, head - (lane.mode === "road" ? 0.25 : 0.12));
          const trail = lane.pts.filter((pt) => pt.t >= tail && pt.t <= head);
          if (trail.length > 1) {
            for (let k = 1; k < trail.length; k++) {
              const a = project(trail[k - 1].at[0], trail[k - 1].at[1], lift(trail[k - 1].t));
              const b = project(trail[k].at[0], trail[k].at[1], lift(trail[k].t));
              if (b.depth <= 0 && lane.mode !== "air") continue;
              ctx.strokeStyle = `rgba(${COLORS[lane.mode]}, ${(k / trail.length) * 0.95})`;
              ctx.lineWidth = 2.4;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
            const last = trail[trail.length - 1];
            const h = project(last.at[0], last.at[1], lift(last.t));
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(h.x, h.y, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      // Places
      ctx.textBaseline = "middle";
      for (const place of PLACES) {
        const p = project(place.at[0], place.at[1]);
        if (p.depth <= 0.1) continue;
        const home = place.kind === "home";
        if (home) {
          const pulse = reduce ? 0.5 : (time % 2400) / 2400;
          ctx.strokeStyle = `rgba(244, 95, 103, ${1 - pulse})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 4 + pulse * 12, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = home ? "#d91e2a" : place.kind === "port" ? "#ffffff" : "#c9d3ea";
        ctx.strokeStyle = "#071a45";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, home ? 4.5 : 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        const fs = home ? Math.max(12, size / 32) : Math.max(10, size / 42);
        ctx.font = `${home ? 800 : 600} ${fs}px ${font}`;
        ctx.textAlign = (place.dx ?? 8) < 0 ? "right" : "left";
        ctx.fillStyle = home ? "#ffffff" : `rgba(255, 255, 255, ${0.45 + 0.4 * p.depth})`;
        ctx.fillText(place.name, p.x + (place.dx ?? 8), p.y + (place.dy ?? 0));
      }
    }

    const loop = (now: number) => {
      if (visible) draw(now - start);
      raf = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    if (!reduce) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Globe showing sea lanes from Shanghai, Guangzhou, Dubai and Mumbai to Mombasa and Dar es Salaam, road corridors from both ports to Kigali, and an air route from Dubai to Kigali"
      className={className}
    />
  );
}
