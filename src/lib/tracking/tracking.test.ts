import { describe, expect, it } from "vitest";
import { parseIds } from "./ids";
import { demoProvider } from "./demo";

describe("parseIds", () => {
  it("splits on commas, semicolons and new lines, not spaces", () => {
    expect(parseIds("po-1001, PO-1002;MSKU 2049 8813\nABC-9")).toEqual(["PO-1001", "PO-1002", "MSKU 2049 8813", "ABC-9"]);
  });
  it("drops blanks, junk and duplicates", () => {
    expect(parseIds(" , <script>, po-1, PO-1 ,x")).toEqual(["PO-1"]);
  });
  it("caps the number of ids", () => {
    expect(parseIds("AAA1,AAA2,AAA3,AAA4,AAA5,AAA6")).toHaveLength(5);
  });
  it("handles empty input", () => {
    expect(parseIds(undefined)).toEqual([]);
    expect(parseIds("")).toEqual([]);
  });
});

describe("demo provider", () => {
  it("finds by tracking number or bill of lading, ignoring case and spacing", async () => {
    expect((await demoProvider.find("po-demo-1001"))?.id).toBe("PO-DEMO-1001");
    expect((await demoProvider.find("msku  2049 8813"))?.id).toBe("PO-DEMO-1001");
    expect(await demoProvider.find("PO-NOPE")).toBeNull();
  });
  it("keeps current within the milestones", async () => {
    for (const id of ["PO-DEMO-1001", "PO-DEMO-1002"]) {
      const s = (await demoProvider.find(id))!;
      expect(s.current).toBeGreaterThanOrEqual(0);
      expect(s.current).toBeLessThan(s.milestones.length);
    }
  });
});
