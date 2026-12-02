import { describe, expect, it } from "vitest";
import { estimate, mainFeeItem, airChargeableKg, lclChargeableCbm, type CustomsInput } from "./index";

const base: CustomsInput = { cargo: "general", declaration: "import", mode: "sea" };

describe("customs: main fee selection (RWAFFA 2026)", () => {
  it("general import from port is IM4 at 150,000 RWF", () => {
    expect(mainFeeItem(base)).toMatchObject({ id: "b-im4-wh7-t1", amount: 150_000 });
  });

  it("category A food stays at 50,000 RWF even in transit", () => {
    const item = mainFeeItem({ ...base, cargo: "basic", declaration: "transit" });
    expect(item).toMatchObject({ id: "a-basic-goods", amount: 50_000, currency: "RWF" });
    const e = estimate({ customs: { ...base, cargo: "basic", declaration: "transit" } });
    expect(e.notes.some((n) => n.text.includes("category A fee"))).toBe(true);
  });

  it("transit uses 240 USD, or 100 USD under USD 2,000", () => {
    expect(mainFeeItem({ ...base, declaration: "transit", fobUsd: 50_000 })).toMatchObject({ amount: 240, currency: "USD" });
    expect(mainFeeItem({ ...base, declaration: "transit", fobUsd: 1_999 })).toMatchObject({ amount: 100, currency: "USD" });
    expect(mainFeeItem({ ...base, declaration: "transit", fobUsd: 2_000 })).toMatchObject({ amount: 240 });
  });

  it("air cargo under USD 2,000 FOB drops to the category A fee", () => {
    expect(mainFeeItem({ ...base, mode: "air", fobUsd: 1_500 })).toMatchObject({ id: "a-small-air-horticulture", amount: 50_000 });
    expect(mainFeeItem({ ...base, mode: "air", fobUsd: 5_000 })).toMatchObject({ id: "b-im4-wh7-t1" });
    expect(mainFeeItem({ ...base, mode: "sea", fobUsd: 1_500 })).toMatchObject({ id: "b-im4-wh7-t1" });
  });

  it("export, re-export and temporary import use the 150,000 RWF entry fee", () => {
    for (const declaration of ["export", "re-export", "temporary"] as const) {
      expect(mainFeeItem({ ...base, declaration })).toMatchObject({ id: "b-export-vehicle-im5", amount: 150_000 });
    }
  });

  it("groupage and partial declarations use category C", () => {
    expect(mainFeeItem({ ...base, declaration: "groupage" })).toMatchObject({ amount: 100_000 });
    expect(mainFeeItem({ ...base, declaration: "partial" })).toMatchObject({ amount: 60_000 });
  });

  it("motorcycles are charged per bike", () => {
    const e = estimate({ customs: { ...base, cargo: "motorcycle-container", motorcycles: 30 } });
    expect(e.lines[0]).toMatchObject({ quantity: 30, unitAmount: 12_000, amount: 360_000 });
    const loose = estimate({ customs: { ...base, cargo: "motorcycle-loose", motorcycles: 2 } });
    expect(loose.lines[0].amount).toBe(120_000);
  });

  it("petroleum has no published fee and marks the estimate incomplete", () => {
    const e = estimate({ customs: { ...base, cargo: "petroleum" } });
    expect(e.incomplete).toBe(true);
    expect(e.lines[0].amount).toBeNull();
    expect(e.notes[0].tone).toBe("warning");
  });
});

describe("customs: add-ons and totals", () => {
  it("adds VAT at 18% on clearing fees", () => {
    const e = estimate({ customs: base });
    expect(e.customsRwf).toBe(150_000);
    expect(e.vatRwf).toBe(27_000);
    expect(e.totalRwf).toBe(177_000);
  });

  it("handover fee depends on mode", () => {
    const road = estimate({ customs: { ...base, mode: "road", handover: true } });
    const air = estimate({ customs: { ...base, mode: "air", fobUsd: 10_000, handover: true } });
    expect(road.lines.find((l) => l.id === "a-handover-road")?.amount).toBe(18_000);
    expect(air.lines.find((l) => l.id === "a-handover-air")?.amount).toBe(36_000);
  });

  it("delivery inside and outside Kigali", () => {
    expect(estimate({ customs: { ...base, delivery: "kigali" } }).customsRwf).toBe(186_000);
    expect(estimate({ customs: { ...base, delivery: "outside" } }).customsRwf).toBe(200_000);
  });

  it("first 10 continuation sheets are free", () => {
    expect(estimate({ customs: { ...base, continuationSheets: 10 } }).lines).toHaveLength(1);
    const e = estimate({ customs: { ...base, continuationSheets: 13 } });
    expect(e.lines[1]).toMatchObject({ quantity: 3, amount: 36_000, negotiable: true });
  });

  it("multiplies by the number of declarations", () => {
    expect(estimate({ customs: { ...base, declarations: 3 } }).customsRwf).toBe(450_000);
  });

  it("converts USD fees to RWF for the total", () => {
    const e = estimate({ customs: { ...base, declaration: "transit", fobUsd: 10_000 }, usdToRwf: 1_000 });
    expect(e.customsRwf).toBe(240_000);
    expect(e.vatRwf).toBe(43_200);
  });

  it("flags the category A volume discount only above 20 containers a month", () => {
    const at20 = estimate({ customs: { ...base, cargo: "basic", containersPerMonth: 20 } });
    const at21 = estimate({ customs: { ...base, cargo: "basic", containersPerMonth: 21 } });
    const generalAt30 = estimate({ customs: { ...base, containersPerMonth: 30 } });
    const has = (e: ReturnType<typeof estimate>) => e.notes.some((n) => n.text.includes("5%"));
    expect(has(at20)).toBe(false);
    expect(has(at21)).toBe(true);
    expect(has(generalAt30)).toBe(false);
  });

  it("consultation only charges the consultation fee", () => {
    const e = estimate({ customs: { ...base, consultationOnly: true, handover: true } });
    expect(e.lines).toHaveLength(1);
    expect(e.customsRwf).toBe(50_000);
  });
});

describe("freight", () => {
  it("air uses the greater of actual and volumetric weight", () => {
    expect(airChargeableKg(100, 0.3)).toBe(100);
    expect(airChargeableKg(100, 1)).toBe(167);
    expect(airChargeableKg(10.2, 0)).toBe(10.5);
  });

  it("air applies the lane minimum charge", () => {
    const e = estimate({ freight: { mode: "air", laneId: "air-dxb-kgl", weightKg: 5, cbm: 0 } });
    expect(e.lines[0]).toMatchObject({ unit: "minimum charge", amount: 120 });
  });

  it("LCL uses weight or measure with a 1 CBM minimum", () => {
    expect(lclChargeableCbm(0.4, 100, 1)).toBe(1);
    expect(lclChargeableCbm(2, 3500, 1)).toBe(3.5);
    expect(lclChargeableCbm(5, 1000, 1)).toBe(5);
  });

  it("FCL with onward trucking to Kigali adds a road leg per container", () => {
    const e = estimate({
      freight: { mode: "sea-fcl", laneId: "fcl-sha-dar", containers20: 2, containers40: 1, onwardToKigali: true },
    });
    expect(e.lines.map((l) => l.id)).toEqual(["fcl-20", "fcl-40", "onward-20", "onward-40"]);
    expect(e.freightUsd).toBe(2 * 3200 + 4600 + 2 * 2100 + 2900);
    expect(e.vatRwf).toBe(0);
    expect(e.transit).toContain("by road");
  });

  it("combines freight and customs into one total", () => {
    const e = estimate({
      freight: { mode: "road", laneId: "road-dar-kgl", load: "ft40", trucks: 1, cbm: 0 },
      customs: base,
      usdToRwf: 1_000,
    });
    expect(e.totalRwf).toBe(2_900_000 + 150_000 + 27_000);
    expect(e.totalUsd).toBe(3077);
  });
});
