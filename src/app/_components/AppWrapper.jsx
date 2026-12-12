// Holds the visitor's accessibility settings (theme, plain font, font size), renders the navbar
// with the accessibility menu in it (and the artists, from the layout, for its dropdown), and applies the settings: the theme to <html data-theme>, the
// font settings to the page content, and Remove Font Style alone to the navbar's links (the navbar
// stays the same size at every font size step, and the menu's own panel keeps its fonts). The
// settings are saved in the visitor's browser and restored on their next visit
// (_lib/accessibilitySettings.js).
//
// Unlike the template, the theme does not follow the system preference (Rich's decision): every
// visitor starts on the site's own look, and the menu's Dark theme switches to the plainer dark
// look. Reset goes back to the site's own look.
"use client";

import { useEffect, useSyncExternalStore } from "react";

import AccessMenu from "@/app/_components/accessibility/AccessMenu";
import Navbar from "@/app/_components/Navbar";
import {
  DEFAULT_SETTINGS,
  MAX_FONT_SIZE_ADJUST,
  MIN_FONT_SIZE_ADJUST,
  getServerSettings,
  getSettings,
  saveSettings,
  subscribeToSettings,
} from "@/app/_lib/accessibilitySettings";

export default function AppWrapper({ artists, children }) {
  const settings = useSyncExternalStore(
    subscribeToSettings,
    getSettings,
    getServerSettings,
  );

  const isThemeDark = settings.theme === "dark";
  const fontClassName = settings.isRemoveFontStyle
    ? "accessible-font"
    : undefined;
  // The four font size steps (1, 1.5, 2, 2.5) give 1rem, 1.125rem, 1.25rem and 1.375rem. The
  // site's CSS sizes its text in em, so every step scales it.
  const fontStyle = { fontSize: `${0.75 + 0.25 * settings.fontSizeAdjust}rem` };

  // With no choice, <html> has no data-theme and the site's own colours apply.
  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme) root.setAttribute("data-theme", settings.theme);
    else root.removeAttribute("data-theme");
  }, [settings.theme]);

  function updateSettings(change) {
    saveSettings({ ...settings, ...change });
  }

  function toggleTheme() {
    updateSettings({ theme: isThemeDark ? null : "dark" });
  }

  function toggleRemoveFontStyle() {
    updateSettings({ isRemoveFontStyle: !settings.isRemoveFontStyle });
  }

  function adjustFontSize(increment) {
    updateSettings({
      fontSizeAdjust: Math.max(
        MIN_FONT_SIZE_ADJUST,
        Math.min(MAX_FONT_SIZE_ADJUST, settings.fontSizeAdjust + increment),
      ),
    });
  }

  function resetSettings() {
    saveSettings(DEFAULT_SETTINGS);
  }

  return (
    <>
      <Navbar
        artists={artists}
        fontClassName={fontClassName}
        accessMenu={
          <AccessMenu
            isThemeDark={isThemeDark}
            isRemoveFontStyle={settings.isRemoveFontStyle}
            fontSizeAdjust={settings.fontSizeAdjust}
            toggleTheme={toggleTheme}
            toggleRemoveFontStyle={toggleRemoveFontStyle}
            adjustFontSize={adjustFontSize}
            resetSettings={resetSettings}
          />
        }
      />
      <article className={fontClassName} style={fontStyle}>
        {children}
      </article>
    </>
  );
}
