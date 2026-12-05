import { describe, expect, test } from "vitest";
import { estimate } from "@/lib/pricing";
import { PLACES, breakdown, describeShipment, hasClearing, initialShipment, laneOptions, switchHow, toEstimateInput, type Shipment } from "./selection";

const total = (s: ReturnType<typeof initialShipment>) => estimate(toEstimateInput(s)).totalRwf;

describe("initialShipment", () => {
  test("starts with a full container from Shanghai when the link says nothing", () => {
    expect(initialShipment({})).toMatchObject({ how: "sea-fcl", laneId: "fcl-sha-dar", cargo: "general" });
  });
  test("opens the exact lane a rates link points to", () => {
    expect(initialShipment({ mode: "sea-fcl", lane: "fcl-jea-mba" })).toMatchObject({ how: "sea-fcl", laneId: "fcl-jea-mba" });
  });
  test("keeps the chosen place and goods from the home page", () => {
    expect(initialShipment({ from: "dubai", mode: "air", goods: "basic" })).toMatchObject({ how: "air", laneId: "air-dxb-kgl", cargo: "basic" });
  });
  test("keeps the place and changes the transport when that place has no such lane", () => {
    expect(initialShipment({ from: "istanbul", mode: "sea-lcl" })).toMatchObject({ how: "sea-fcl", laneId: "fcl-amb-dar" });
    expect(initialShipment({ from: "kampala", mode: "sea-fcl" })).toMatchObject({ how: "road", laneId: "road-kla-kgl" });
  });
  test("maps a service page to its kind of price", () => {
    expect(initialShipment({ service: "customs-clearing" }).how).toBe("customs");
    expect(initialShipment({ service: "ground-transport" }).how).toBe("road");
  });
  test("ignores unknown values", () => {
    expect(initialShipment({ from: "<script>", mode: "boat", goods: "x", lane: "nope", service: "constructor" })).toMatchObject({
      how: "sea-fcl",
      laneId: "fcl-sha-dar",
      cargo: "general",
    });
  });
  test("has a price lane for every place offered on the home page", () => {
    for (const p of PLACES) {
      const s = initialShipment({ from: p.key });
      expect(laneOptions(s.how).find((l) => l.id === s.laneId)?.place).toBe(p.key);
    }
  });
});

describe("laneOptions", () => {
  test("names the port only when one place has two routes", () => {
    const labels = laneOptions("sea-fcl").map((l) => l.label);
    expect(labels).toContain("Shanghai, China");
    expect(labels).toContain("Guangzhou, China, via Mombasa");
    expect(new Set(labels).size).toBe(labels.length);
  });
});

describe("switchHow", () => {
  test("keeps the place when the new transport serves it", () => {
    const s = initialShipment({ from: "mumbai" });
    expect(switchHow(s, "air").laneId).toBe("air-bom-kgl");
  });
  test("falls back to the first lane when it does not", () => {
    expect(switchHow(initialShipment({ from: "shanghai" }), "road").laneId).toBe("road-dar-kgl");
  });
  test("drops a shared truck when going back to a full container", () => {
    const road = { ...initialShipment({ from: "kampala" }), size: "shared" as const };
    expect(switchHow(road, "sea-fcl").size).toBe("20");
  });
  test("drops an export-only cargo type when freight is added", () => {
    const customs = { ...initialShipment({ mode: "customs" }), cargo: "horticulture" as const };
    expect(switchHow(customs, "air").cargo).toBe("general");
  });
});

describe("toEstimateInput", () => {
  test("prices one 20 foot container from Shanghai, trucked and cleared", () => {
    expect(total(initialShipment({}))).toBe(7_862_000);
  });
  test("multiplies freight by the number of containers, not the clearing fee", () => {
    expect(total({ ...initialShipment({}), quantity: 2 })).toBe(2 * 5300 * 1450 + 177_000);
  });
  test("uses the lower fee for air cargo worth under USD 2,000", () => {
    const air = initialShipment({ mode: "air" });
    expect(total(air) - total({ ...air, lowValue: true })).toBe(118_000);
  });
  test("forgets the low-value tick once the cargo no longer comes by air", () => {
    const air = { ...initialShipment({ mode: "air" }), lowValue: true };
    const transit = { ...switchHow(air, "customs"), declaration: "transit" as const };
    expect(total(transit)).toBe(Math.round(240 * 1450 * 1.18));
  });
  test("prices every motorcycle in a large order", () => {
    const s = { ...initialShipment({ mode: "customs", goods: "motorcycle-container" }), motorcycles: 150 };
    expect(total(s)).toBe(Math.round(150 * 12_000 * 1.18));
  });
  test("prices customs clearing alone without freight", () => {
    const s = initialShipment({ mode: "customs" });
    expect(toEstimateInput(s).freight).toBeUndefined();
    expect(total(s)).toBe(177_000);
  });
  test("leaves out Rwandan import clearing for trucks leaving Kigali", () => {
    expect(toEstimateInput(initialShipment({ lane: "road-kgl-goma" })).customs).toBeUndefined();
  });
});

describe("breakdown and describeShipment", () => {
  test("lists short labels that add up to the total", () => {
    const s = initialShipment({});
    expect(breakdown(estimate(toEstimateInput(s)))).toEqual([
      { label: "Sea freight", value: "USD 3,200" },
      { label: "Truck to Kigali", value: "USD 2,100" },
      { label: "Customs clearing", value: "150,000 RWF" },
      { label: "VAT on clearing", value: "27,000 RWF" },
    ]);
  });
  test("says a fee is to be confirmed when the tariff has no amount", () => {
    const s = { ...initialShipment({ mode: "customs" }), cargo: "petroleum" as const };
    expect(breakdown(estimate(toEstimateInput(s)))[0].value).toBe("To confirm");
  });
  test("describes the shipment in one line", () => {
    expect(describeShipment(initialShipment({}))).toBe("Shanghai to Kigali, one 20 foot container");
    expect(describeShipment({ ...initialShipment({}), quantity: 3, size: "40" })).toBe("Shanghai to Kigali, 3 × 40 foot containers");
    expect(describeShipment(initialShipment({ mode: "customs" }))).toBe("Customs clearing in Rwanda");
  });
});

describe("delivery and document handover", () => {
  const base = initialShipment({});
  const labels = (patch: Partial<Shipment>) => breakdown(estimate(toEstimateInput({ ...base, ...patch }))).map((r) => `${r.label}: ${r.value}`);

  test("adds nothing unless the visitor asks for it", () => {
    expect(labels({}).filter((l) => /Delivery|handover/i.test(l))).toEqual([]);
  });
  test("adds the published fee for each delivery area", () => {
    expect(labels({ delivery: "kigali" })).toContain("Delivery or off-loading: 36,000 RWF");
    expect(labels({ delivery: "outside" })).toContain("Delivery or off-loading: 50,000 RWF");
  });
  test("adds the document handover fee for the kind of transport", () => {
    expect(labels({ handover: true })).toContain("Document handover: 18,000 RWF");
    expect(labels({ ...initialShipment({ mode: "air" }), handover: true })).toContain("Document handover: 36,000 RWF");
  });
  test("is not priced for cargo that leaves Rwanda", () => {
    const toGoma = { ...initialShipment({ lane: "road-kgl-goma" }), delivery: "kigali" as const, handover: true };
    expect(labels(toGoma)).toHaveLength(1);
    expect(hasClearing(toGoma)).toBe(false);
  });
});
