import { describe, expect, test } from "vitest";
import { NAVY_HERO_PATHS } from "./site";

describe("page openings", () => {
  test("only the home page opens on navy", () => {
    expect(NAVY_HERO_PATHS).toEqual(["/"]);
  });

  test.each(["/services", "/rates", "/corridors", "/contact", "/about"])("%s opens white, so its header starts navy", (path) => {
    expect(NAVY_HERO_PATHS).not.toContain(path);
  });
});
