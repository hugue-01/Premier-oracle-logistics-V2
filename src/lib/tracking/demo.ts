import type { Shipment, TrackingProvider } from "./types";

/**
 * Sample shipments so the tracking page can be reviewed before a real backend exists.
 * Enabled in development, or in production only when TRACKING_DEMO=1. Every result is labelled "sample".
 * Dates are relative to today so the samples always look current.
 */
function daysFromNow(n: number, hour = 10) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
}

function samples(): Shipment[] {
  return [
    {
      id: "PO-DEMO-1001",
      billOfLading: "MSKU 2049 8813",
      mode: "sea",
      origin: "Shanghai, China",
      destination: "Kigali, Rwanda",
      cargo: "1 × 40' high cube, ceramic tiles",
      current: 3,
      eta: daysFromNow(4),
      updatedAt: daysFromNow(0, 8),
      demo: true,
      milestones: [
        { key: "booked", name: "Booked", location: "Kigali", at: daysFromNow(-38) },
        { key: "departed", name: "Departed Shanghai", location: "Shanghai port", at: daysFromNow(-33) },
        { key: "port", name: "Arrived Dar es Salaam", location: "Dar es Salaam port", at: daysFromNow(-5) },
        { key: "border", name: "At Rusumo border", location: "Rusumo", at: daysFromNow(0, 8) },
        { key: "customs", name: "Customs cleared", location: "Kigali", at: daysFromNow(2), expected: true },
        { key: "delivered", name: "Delivered", location: "Kigali", at: daysFromNow(4), expected: true },
      ],
      events: [
        { at: daysFromNow(0, 8), text: "Truck arrived at the Rusumo one-stop border post.", location: "Rusumo" },
        { at: daysFromNow(-3, 14), text: "Container loaded on truck for Kigali.", location: "Dar es Salaam" },
        { at: daysFromNow(-4, 11), text: "Transit document (T1) approved.", location: "Dar es Salaam" },
        { at: daysFromNow(-5, 9), text: "Vessel discharged. Container in port.", location: "Dar es Salaam" },
        { at: daysFromNow(-33, 16), text: "Vessel departed.", location: "Shanghai" },
        { at: daysFromNow(-38, 10), text: "Booking confirmed.", location: "Kigali" },
      ],
    },
    {
      id: "PO-DEMO-1002",
      billOfLading: "176-2231 4410",
      mode: "air",
      origin: "Dubai, UAE",
      destination: "Kigali, Rwanda",
      cargo: "3 cartons, mobile phone accessories, 64 kg",
      current: 4,
      updatedAt: daysFromNow(-1, 15),
      demo: true,
      milestones: [
        { key: "booked", name: "Booked", location: "Dubai", at: daysFromNow(-5) },
        { key: "departed", name: "Departed Dubai", location: "DXB", at: daysFromNow(-3) },
        { key: "arrived", name: "Arrived Kigali", location: "KGL", at: daysFromNow(-2) },
        { key: "customs", name: "Customs cleared", location: "Kigali", at: daysFromNow(-1, 12) },
        { key: "delivered", name: "Delivered", location: "Kigali, Kimihurura", at: daysFromNow(-1, 15) },
      ],
      events: [
        { at: daysFromNow(-1, 15), text: "Delivered and signed for.", location: "Kigali" },
        { at: daysFromNow(-1, 12), text: "Duties paid. Goods released.", location: "Kigali" },
        { at: daysFromNow(-2, 18), text: "Air waybill received, declaration lodged.", location: "Kigali" },
        { at: daysFromNow(-3, 2), text: "Flight departed.", location: "Dubai" },
      ],
    },
  ];
}

export const demoProvider: TrackingProvider = {
  async find(id) {
    const key = id.trim().toUpperCase().replace(/\s+/g, " ");
    return samples().find((s) => s.id === key || s.billOfLading?.toUpperCase() === key) ?? null;
  },
};

export const DEMO_IDS = ["PO-DEMO-1001", "PO-DEMO-1002"];
