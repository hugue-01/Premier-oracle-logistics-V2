import { describe, expect, test } from "vitest";
import { estimate } from "./index";
import { summarize, totalText } from "./summary";

const petroleum = { cargo: "petroleum", declaration: "import", mode: "sea" } as const;
const freight = { mode: "sea-fcl", laneId: "fcl-sha-dar", containers20: 1, containers40: 0, onwardToKigali: false } as const;

describe("totals with a fee that is still unknown", () => {
  test("never reports zero", () => {
    const text = summarize(estimate({ customs: petroleum }), "Fuel");
    expect(text).toContain("Estimated total: To confirm");
    expect(text).not.toContain("0 RWF (");
  });
  test("says from when only part of the price is known", () => {
    expect(totalText(estimate({ customs: petroleum, freight }))).toBe("from 4,640,000 RWF");
  });
  test("shows the plain total when everything is known", () => {
    expect(summarize(estimate({ freight }), "x")).toContain("Estimated total: 4,640,000 RWF (about USD 3,200)");
  });
});
