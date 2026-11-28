// @vitest-environment jsdom
// Tests saving and restoring the accessibility settings in the browser's localStorage, and that
// a blocked storage still keeps them for the visit.
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  DEFAULT_SETTINGS,
  getSettings,
  saveSettings,
  subscribeToSettings,
} from "./accessibilitySettings";

const DARK_LARGE = {
  theme: "dark",
  isRemoveFontStyle: true,
  fontSizeAdjust: 2,
};

afterEach(() => window.localStorage.clear());

describe("accessibility settings", () => {
  it("gives the defaults when nothing was saved", () => {
    expect(getSettings()).toEqual(DEFAULT_SETTINGS);
  });

  it("restores the settings that were saved", () => {
    saveSettings(DARK_LARGE);

    expect(getSettings()).toEqual(DARK_LARGE);
  });

  it("tells subscribers when the settings are saved", () => {
    const onChange = vi.fn();
    const unsubscribe = subscribeToSettings(onChange);

    saveSettings(DARK_LARGE);
    unsubscribe();

    expect(onChange).toHaveBeenCalledOnce();
  });

  it("replaces values the menu can't set with the defaults", () => {
    window.localStorage.setItem(
      "legacy-tattoo-accessibility",
      JSON.stringify({
        theme: "neon",
        isRemoveFontStyle: "yes",
        fontSizeAdjust: 9,
      }),
    );

    expect(getSettings()).toEqual(DEFAULT_SETTINGS);
  });

  it("gives the defaults when the saved entry isn't JSON", () => {
    window.localStorage.setItem("legacy-tattoo-accessibility", "{oops");

    expect(getSettings()).toEqual(DEFAULT_SETTINGS);
  });

  it("keeps the settings for the visit when storage is blocked", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });

    saveSettings(DARK_LARGE);

    expect(getSettings()).toEqual(DARK_LARGE);
  });
});
