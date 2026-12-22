// Tests the navbar's pathname, which must read the home page as "/" even after Vercel regenerates it.
import { describe, expect, it } from "vitest";

import { sitePathname } from "./sitePathname";

describe("sitePathname", () => {
  it("reads a regenerated home page's /index as /", () => {
    expect(sitePathname("/index")).toBe("/");
  });

  it.each(["/", "/artists", "/artists/brian"])("keeps %s as it is", (path) => {
    expect(sitePathname(path)).toBe(path);
  });
});
