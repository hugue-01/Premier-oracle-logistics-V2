import { describe, expect, test } from "vitest";
import { AIR, SEA_FCL } from "@/data/freight-rates";
import { freightRows, transitTimes } from "./rate-rows";

describe("freightRows", () => {
  test("shows the price for the chosen container size and where it lands", () => {
    expect(freightRows("sea-fcl", "20")[0]).toEqual({
      label: "Shanghai",
      value: "USD 3,200",
      note: "To Dar es Salaam, 26–32 days",
    });
    expect(freightRows("sea-fcl", "40")[0].value).toBe("USD 4,600");
  });
  test("prices shared containers by volume and air cargo by weight", () => {
    expect(freightRows("sea-lcl", "20")[0].value).toBe("USD 110 per CBM");
    expect(freightRows("air", "20")[0]).toMatchObject({ value: "USD 7.80 per kg", note: "To Kigali, 4–7 days, minimum USD 180" });
  });
  test("names the destination of every truck", () => {
    expect(freightRows("road", "40").map((r) => r.label)).toContain("Kigali to Goma");
  });
});

describe("transitTimes", () => {
  test("joins lanes from the same city into one range", () => {
    expect(transitTimes(SEA_FCL.map((l) => ({ code: l.pol, days: l.transitDays })))).toContainEqual({ label: "Guangzhou", value: "21–28 days" });
  });
  test("lists every airport once", () => {
    expect(transitTimes(AIR.map((l) => ({ code: l.origin, days: l.transitDays })))).toHaveLength(AIR.length);
  });
});

describe("details that change what people pay", () => {
  test("air prices show the minimum charge", () => {
    expect(freightRows("air", "20")[0].note).toContain("minimum USD 180");
  });
  test("road prices show the border and the shared truck price", () => {
    expect(freightRows("road", "shared")[0]).toEqual({ label: "Dar es Salaam to Kigali", value: "USD 85 per CBM", note: "Via Rusumo, 3–5 days" });
  });
});
