// Tests the phone field's formatting, which must match what cleave.js used to send.
import { describe, expect, it } from "vitest";

import { formatPhone } from "./formatPhone";

describe("formatPhone", () => {
  it.each([
    ["773", "773"],
    ["773697", "773 697"],
    ["7736979793", "773 697 9793"],
    ["(773) 697-9793", "773 697 9793"],
  ])("formats %s as %s", (typed, formatted) => {
    expect(formatPhone(typed)).toBe(formatted);
  });

  it("keeps at most 10 digits", () => {
    expect(formatPhone("77369797931")).toBe("773 697 9793");
  });
});
