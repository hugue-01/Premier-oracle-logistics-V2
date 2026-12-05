"use client";

import { useEffect, useRef, useState } from "react";
import { LAND_DOTS } from "@/data/globe-dots";

/**
 * Small dotted Earth showing the lanes Premier Oracle runs into Rwanda.
 * Canvas, no libraries: an orthographic projection that sways gently over the Indian Ocean
 * so every lane stays on the visible face, with cargo pulses travelling along each lane.
 *
 * Interactive: drag to spin (with a little momentum), hover or tap a city to see what it is
 * and light up its lanes, click it to turn the globe to it. Arrow keys spin, 0 resets. Reduced motion: no sway, pulses or easing; the globe redraws only on input.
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

const PLACES: { name: string; note: string; at: LonLat; kind: "origin" | "port" | "home"; dx?: number; dy?: number }[] = [
  { name: "Shanghai", note: "Sea freight to Mombasa", at: [121.5, 31.2], kind: "origin", dx: 8, dy: -6 },
  { name: "Guangzhou", note: "Sea freight from Nansha to Dar es Salaam", at: [113.6, 22.6], kind: "origin", dx: -8, dy: -8 },
  { name: "Dubai", note: "Sea from Jebel Ali, or air direct to Kigali", at: [55.2, 25.1], kind: "origin", dx: 8, dy: -6 },
  { name: "Mumbai", note: "Sea freight from Nhava Sheva to Mombasa", at: [72.8, 18.9], kind: "origin", dx: 8, dy: 4 },
  { name: "Mombasa", note: "Port of entry for the Northern Corridor", at: [39.7, -4.05], kind: "port", dx: 8, dy: -4 },
  { name: "Dar es Salaam", note: "Port of entry for the Central Corridor", at: [39.3, -6.8], kind: "port", dx: 8, dy: 10 },
  { name: "Kigali", note: "Customs clearing, storage and delivery", at: [30.06, -1.95], kind: "home", dx: -10, dy: -10 },
];

const RAD = Math.PI / 180;
const HOME_VIEW = { lon: 58, lat: 6 };
const HIT_PX = 16;

const clampLat = (lat: number) => Math.min(65, Math.max(-65, lat));
const wrap180 = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;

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

// Which lanes start or end at each place, for highlighting.
const near = (a: LonLat, b: LonLat) => Math.abs(a[0] - b[0]) < 1.5 && Math.abs(a[1] - b[1]) < 1.5;
const PLACE_LANES = PLACES.map((p) =>
  LANES.flatMap((l, i) => (near(l.points[0], p.at) || near(l.points[l.points.length - 1], p.at) ? [i] : [])),
);

const COLORS = {
  sea: "244, 95, 103", // red-400
  road: "255, 255, 255",
  air: "201, 211, 234", // navy-200
};

export function RouteGlobe({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const font = getComputedStyle(canvas).fontFamily;
    let size = 0, dpr = 1, raf = 0, visible = true, dirty = true;
    const start = performance.now();

    // View state
    const view = { lon: HOME_VIEW.lon, lat: HOME_VIEW.lat };
    let auto = !reduce; // gentle sway until someone touches the globe
    let swayT0 = 0;
    let fly: { lon: number; lat: number; thenAuto?: boolean } | null = null;
    let vel = { lon: 0, lat: 0 }; // degrees per ms, for momentum after a drag
    let hovered = -1, selected = -1;
    let projected: { x: number; y: number; vis: boolean }[] = [];

    // Pointer state
    const pointers = new Map<number, { x: number; y: number }>();
    let drag: { x: number; y: number; t: number; moved: number } | null = null;

    const takeOver = () => {
      auto = false;
      setMoved(true);
    };
    const reset = () => {
      fly = { ...HOME_VIEW, thenAuto: !reduce };
      selected = -1;
      vel = { lon: 0, lat: 0 };
      setMoved(false);
      dirty = true;
    };
    const focusPlace = (i: number) => {
      selected = i;
      fly = { lon: PLACES[i].at[0], lat: clampLat(PLACES[i].at[1]) };
      vel = { lon: 0, lat: 0 };
      takeOver();
      dirty = true;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = rect.width;
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      dirty = true;
    };

    function step(time: number, dt: number) {
      if (auto) {
        view.lon = HOME_VIEW.lon + 16 * Math.sin((time - swayT0) / 9000);
        view.lat = HOME_VIEW.lat;
      } else if (fly) {
        const k = reduce ? 1 : Math.min(1, dt * 0.007);
        const dLon = wrap180(fly.lon - view.lon), dLat = fly.lat - view.lat;
        view.lon += dLon * k;
        view.lat += dLat * k;
        if (Math.abs(dLon) < 0.05 && Math.abs(dLat) < 0.05) {
          view.lon = fly.lon;
          view.lat = fly.lat;
          if (fly.thenAuto) {
            auto = true;
            swayT0 = time; // sin(0) = 0, so the sway picks up exactly where the reset landed
          }
          fly = null;
        }
        dirty = true;
      } else if (!drag && (Math.abs(vel.lon) > 0.0005 || Math.abs(vel.lat) > 0.0005)) {
        view.lon += vel.lon * dt;
        view.lat = clampLat(view.lat + vel.lat * dt);
        const decay = Math.pow(0.93, dt / 16);
        vel.lon *= decay;
        vel.lat *= decay;
        dirty = true;
      }
    }

    function draw(time: number) {
      if (!ctx) return;
      const R = size * 0.46, cx = size / 2, cy = size / 2;
      const lon0 = view.lon * RAD, lat0 = view.lat * RAD;
      const sinP0 = Math.sin(lat0), cosP0 = Math.cos(lat0);
      const focus = hovered >= 0 ? hovered : selected;
      const lit = focus >= 0 ? PLACE_LANES[focus] : null;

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
        if (p.depth <= 0.02 || p.x < -dot || p.y < -dot || p.x > size + dot || p.y > size + dot) continue;
        ctx.fillStyle = `rgba(255, 255, 255, ${0.18 + 0.6 * p.depth})`;
        ctx.fillRect(p.x - dot / 2, p.y - dot / 2, dot, dot);
      }

      // Lanes
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      PATHS.forEach((lane, li) => {
        const on = !lit || lit.includes(li);
        const dim = on ? 1 : 0.22;
        const lift = (t: number) => (lane.mode === "air" ? 1 + 0.12 * Math.sin(Math.PI * t) : 1.004);
        ctx.strokeStyle = `rgba(${COLORS[lane.mode]}, ${(lane.mode === "sea" ? 0.55 : 0.6) * (lit && on ? 1.5 : dim)})`;
        ctx.lineWidth = (lane.mode === "road" ? 1.8 : 1.3) + (lit && on ? 0.9 : 0);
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
        if (!reduce && on) {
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
            if (h.depth > 0 || lane.mode === "air") {
              ctx.fillStyle = "#ffffff";
              ctx.beginPath();
              ctx.arc(h.x, h.y, 2.2, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      });

      // Places
      ctx.textBaseline = "middle";
      projected = PLACES.map((place, i) => {
        const p = project(place.at[0], place.at[1]);
        const vis = p.depth > 0.1 && p.x > 0 && p.y > 0 && p.x < size && p.y < size;
        if (!vis) return { x: p.x, y: p.y, vis };
        const home = place.kind === "home";
        const active = i === focus;
        if (home || active) {
          const pulse = reduce ? 0.5 : (time % 2400) / 2400;
          ctx.strokeStyle = home ? `rgba(244, 95, 103, ${1 - pulse})` : `rgba(255, 255, 255, ${1 - pulse})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 4 + pulse * 12, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = home ? "#d91e2a" : place.kind === "port" ? "#ffffff" : "#c9d3ea";
        ctx.strokeStyle = "#071a45";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, home ? 4.5 : active ? 4 : 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        if (!active) {
          const fs = home ? Math.max(12, size / 32) : Math.max(10, size / 42);
          ctx.font = `${home ? 800 : 600} ${fs}px ${font}`;
          // Near the right edge the label moves to the other side of its dot, so it is never cut off.
          const dx = p.x + (place.dx ?? 8) + ctx.measureText(place.name).width > size ? -8 : (place.dx ?? 8);
          ctx.textAlign = dx < 0 ? "right" : "left";
          const faded = lit && !lit.some((li) => PLACE_LANES[i].includes(li));
          ctx.fillStyle = home ? "#ffffff" : `rgba(255, 255, 255, ${(0.45 + 0.4 * p.depth) * (faded ? 0.5 : 1)})`;
          ctx.fillText(place.name, p.x + dx, p.y + (place.dy ?? 0));
        }
        return { x: p.x, y: p.y, vis };
      });

      // Tooltip for the hovered or selected city
      if (focus >= 0 && projected[focus]?.vis) {
        const { x, y } = projected[focus];
        const place = PLACES[focus];
        const nameFs = Math.max(13, size / 34), noteFs = Math.max(11, size / 42);
        ctx.font = `700 ${nameFs}px ${font}`;
        const w1 = ctx.measureText(place.name).width;
        ctx.font = `500 ${noteFs}px ${font}`;
        const w2 = ctx.measureText(place.note).width;
        const pad = 10, w = Math.max(w1, w2) + pad * 2, h = nameFs + noteFs + pad * 2 + 4;
        let bx = x + 12, by = y - h - 10;
        if (bx + w > size - 4) bx = x - w - 12;
        bx = Math.max(4, bx);
        if (by < 4) by = y + 12;
        ctx.fillStyle = "rgba(255, 255, 255, 0.97)";
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(bx, by, w, h, 10);
        else ctx.rect(bx, by, w, h);
        ctx.fill();
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        ctx.fillStyle = "#0b2562";
        ctx.font = `700 ${nameFs}px ${font}`;
        ctx.fillText(place.name, bx + pad, by + pad);
        ctx.fillStyle = "#55637f";
        ctx.font = `500 ${noteFs}px ${font}`;
        ctx.fillText(place.note, bx + pad, by + pad + nameFs + 4);
      }
    }

    // Input
    const local = (e: PointerEvent | MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const hitPlace = (x: number, y: number) => {
      let best = -1, bd = HIT_PX * HIT_PX;
      projected.forEach((p, i) => {
        if (!p.vis) return;
        const d = (p.x - x) ** 2 + (p.y - y) ** 2;
        if (d < bd) {
          bd = d;
          best = i;
        }
      });
      return best;
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      canvas.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, local(e));
      if (pointers.size > 1) {
        drag = null; // a second finger cancels the spin
      } else {
        drag = { ...local(e), t: performance.now(), moved: 0 };
        vel = { lon: 0, lat: 0 };
        canvas.style.cursor = "grabbing";
      }
    };
    const onMove = (e: PointerEvent) => {
      const p = local(e);
      if (!pointers.has(e.pointerId)) {
        if (e.pointerType !== "mouse") return;
        const h = hitPlace(p.x, p.y);
        if (h !== hovered) {
          hovered = h;
          dirty = true;
        }
        canvas.style.cursor = h >= 0 ? "pointer" : "grab";
        return;
      }
      pointers.set(e.pointerId, p);
      if (!drag) return;
      const dx = p.x - drag.x, dy = p.y - drag.y, now = performance.now();
      drag.moved += Math.abs(dx) + Math.abs(dy);
      if (drag.moved > 3) {
        const R = size * 0.46;
        const dLon = -dx / R / RAD, dLat = dy / R / RAD;
        takeOver();
        fly = null;
        view.lon += dLon;
        view.lat = clampLat(view.lat + dLat);
        const dt = Math.max(8, now - drag.t);
        vel = { lon: dLon / dt, lat: dLat / dt };
        if (hovered >= 0) hovered = -1;
        dirty = true;
      }
      drag.x = p.x;
      drag.y = p.y;
      drag.t = now;
    };
    const onUp = (e: PointerEvent) => {
      if (!pointers.has(e.pointerId)) return;
      pointers.delete(e.pointerId);
      if (drag) {
        if (e.type === "pointerup" && drag.moved <= 3) {
          const p = local(e);
          const h = hitPlace(p.x, p.y);
          if (h >= 0) focusPlace(h);
          else if (selected >= 0) {
            selected = -1;
            dirty = true;
          }
        }
        // Held still before letting go: no fling.
        if (reduce || performance.now() - drag.t > 80) vel = { lon: 0, lat: 0 };
        drag = null;
      }
      canvas.style.cursor = "grab";
    };
    const onLeave = () => {
      if (hovered >= 0) {
        hovered = -1;
        dirty = true;
      }
    };
    const onKey = (e: KeyboardEvent) => {
      const nudge = (dLon: number, dLat: number) => {
        takeOver();
        const from = fly ?? view;
        fly = { lon: from.lon + dLon, lat: clampLat(from.lat + dLat) };
        dirty = true;
      };
      switch (e.key) {
        case "ArrowLeft": nudge(-12, 0); break;
        case "ArrowRight": nudge(12, 0); break;
        case "ArrowUp": nudge(0, 10); break;
        case "ArrowDown": nudge(0, -10); break;
        case "0": case "Home": reset(); break;
        case "Escape":
          if (selected < 0) return;
          selected = -1;
          dirty = true;
          break;
        default: return;
      }
      e.preventDefault();
    };

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("keydown", onKey);

    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (visible) {
        step(now - start, dt);
        if (!reduce || dirty) {
          draw(now - start);
          dirty = false;
        }
      }
      raf = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      dirty = true;
    });
    io.observe(canvas);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className={`relative ${className ?? ""}`}>
      <canvas
        ref={canvasRef}
        tabIndex={0}
        role="application"
        aria-roledescription="interactive globe"
        aria-label="Globe showing sea lanes from Shanghai, Guangzhou, Dubai and Mumbai to Mombasa and Dar es Salaam, road corridors from both ports to Kigali, and an air route from Dubai to Kigali"
        aria-describedby="route-globe-help"
        className="block size-full cursor-grab touch-pan-y select-none rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/60"
      />
      <p id="route-globe-help" className="sr-only">
        Drag to rotate. Arrow keys rotate, zero resets.
      </p>

      <p
        aria-hidden
        className={`pointer-events-none absolute bottom-3 left-1 text-[12px] text-white/55 transition-opacity duration-500 ${moved ? "opacity-0" : "opacity-100"}`}
      >
        Drag to spin, or pick a city
      </p>
    </div>
  );
}
