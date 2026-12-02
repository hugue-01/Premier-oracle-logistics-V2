import {
  AIR,
  FREIGHT_META,
  ONWARD_TO_KIGALI,
  ROAD,
  SEA_FCL,
  SEA_LCL,
  airportLabel,
  days,
  portLabel,
} from "@/data/freight-rates";
import type { FreightInput, Line, Note } from "./types";

const round2 = (n: number) => Math.round(n * 100) / 100;

function usd(id: string, label: string, quantity: number, unit: string, unitAmount: number, detail?: string): Line {
  return {
    id,
    group: "freight",
    label,
    detail,
    quantity,
    unit,
    unitAmount,
    currency: "USD",
    amount: round2(unitAmount * quantity),
    vat: false,
  };
}

function find<T extends { id: string }>(list: T[], id: string): T {
  const hit = list.find((r) => r.id === id);
  if (!hit) throw new Error(`Unknown lane: ${id}`);
  return hit;
}

/** Air chargeable weight: the greater of actual and volumetric weight, rounded up to 0.5 kg. */
export function airChargeableKg(weightKg: number, cbm: number) {
  const vol = cbm * FREIGHT_META.airVolumetricKgPerCbm;
  return Math.ceil(Math.max(weightKg, vol) * 2) / 2;
}

/** Sea LCL "weight or measure": the greater of CBM and tonnes, with a lane minimum. */
export function lclChargeableCbm(cbm: number, weightKg: number, minCbm: number) {
  const wm = Math.max(cbm, (weightKg / 1000) * FREIGHT_META.lclTonnePerCbm);
  return Math.max(minCbm, Math.ceil(wm * 100) / 100);
}

export function freightLines(input: FreightInput): { lines: Line[]; notes: Note[]; transit: string } {
  const lines: Line[] = [];
  const notes: Note[] = [];
  let transit = "";

  switch (input.mode) {
    case "sea-fcl": {
      const lane = find(SEA_FCL, input.laneId);
      const route = `${portLabel(lane.pol)} to ${portLabel(lane.pod)}`;
      transit = `${days(lane.transitDays)} at sea`;
      if (input.containers20 > 0) {
        if (lane.gp20 === null) notes.push({ tone: "warning", text: "No published 20' rate on this lane. We'll quote it." });
        else lines.push(usd("fcl-20", `Sea freight, ${route}`, input.containers20, "20' container", lane.gp20));
      }
      if (input.containers40 > 0) {
        if (lane.hq40 === null) notes.push({ tone: "warning", text: "No published 40' rate on this lane. We'll quote it." });
        else lines.push(usd("fcl-40", `Sea freight, ${route}`, input.containers40, "40' high cube", lane.hq40));
      }
      if (input.onwardToKigali) {
        const road = find(ROAD, ONWARD_TO_KIGALI[lane.pod]);
        if (input.containers20 > 0 && road.ft20 !== null)
          lines.push(usd("onward-20", `Trucking ${road.from} to Kigali via ${road.via}`, input.containers20, "20' container", road.ft20));
        if (input.containers40 > 0 && road.ft40 !== null)
          lines.push(usd("onward-40", `Trucking ${road.from} to Kigali via ${road.via}`, input.containers40, "40' container", road.ft40));
        transit += `, then ${days(road.transitDays)} by road`;
      }
      break;
    }
    case "sea-lcl": {
      const lane = find(SEA_LCL, input.laneId);
      const chargeable = lclChargeableCbm(input.cbm, input.weightKg, lane.minCbm);
      transit = `${days(lane.transitDays)} at sea`;
      lines.push(
        usd("lcl", `Shared container, ${portLabel(lane.pol)} to ${portLabel(lane.pod)}`, chargeable, "CBM", lane.perCbm,
          chargeable > input.cbm ? `Charged on ${chargeable} CBM (weight or measure, minimum ${lane.minCbm})` : undefined),
      );
      if (input.onwardToKigali) {
        const road = find(ROAD, ONWARD_TO_KIGALI[lane.pod]);
        if (road.perCbm !== null)
          lines.push(usd("onward-lcl", `Shared truck ${road.from} to Kigali via ${road.via}`, chargeable, "CBM", road.perCbm));
        transit += `, then ${days(road.transitDays)} by road`;
      }
      break;
    }
    case "air": {
      const lane = find(AIR, input.laneId);
      const chargeable = airChargeableKg(input.weightKg, input.cbm);
      transit = days(lane.transitDays);
      const raw = chargeable * lane.perKg;
      if (raw < lane.minCharge) {
        lines.push(usd("air-min", `Air freight, ${airportLabel(lane.origin)} to ${airportLabel(lane.destination)}`, 1, "minimum charge", lane.minCharge,
          `${chargeable} kg is below the minimum charge`));
      } else {
        lines.push(
          usd("air", `Air freight, ${airportLabel(lane.origin)} to ${airportLabel(lane.destination)}`, chargeable, "kg", lane.perKg,
            chargeable > input.weightKg ? `Charged on volumetric weight (${chargeable} kg)` : undefined),
        );
      }
      break;
    }
    case "road": {
      const lane = find(ROAD, input.laneId);
      transit = days(lane.transitDays);
      const label = `Trucking ${lane.from} to ${lane.to} via ${lane.via}`;
      if (input.load === "ltl") {
        if (lane.perCbm !== null) lines.push(usd("road-ltl", `${label}, shared truck`, Math.max(1, input.cbm), "CBM", lane.perCbm));
      } else {
        const rate = input.load === "ft20" ? lane.ft20 : lane.ft40;
        if (rate !== null)
          lines.push(usd(`road-${input.load}`, label, Math.max(1, input.trucks), input.load === "ft20" ? "20' truck" : "40' truck", rate));
      }
      break;
    }
  }

  return { lines, notes, transit };
}
