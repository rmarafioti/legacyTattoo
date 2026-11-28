// The visitor's accessibility settings (theme, plain font, font size), kept in the visitor's own
// browser (localStorage) so they come back on the next visit. Nothing leaves the browser.
// AppWrapper reads them with useSyncExternalStore: the server renders the defaults, and the saved
// settings apply once the page hydrates. Storage can be blocked (private windows, strict
// settings); the settings then live in memory for this visit only.

const STORAGE_KEY = "legacy-tattoo-accessibility";

export const MIN_FONT_SIZE_ADJUST = 1;
export const MAX_FONT_SIZE_ADJUST = 2.5;
// The four font size steps: AppWrapper turns them into 1rem, 1.125rem, 1.25rem and 1.375rem.
export const FONT_SIZE_LEVELS = [1, 1.5, 2, 2.5];

// theme: null is the site's own look; "dark" is the visitor's choice.
export const DEFAULT_SETTINGS = {
  theme: null,
  isRemoveFontStyle: false,
  fontSizeAdjust: MIN_FONT_SIZE_ADJUST,
};

const listeners = new Set();
// Used in place of localStorage once a write to it has failed.
let isStorageBlocked = false;
let memoryEntry = null;
// The last entry read and its settings, so an unchanged entry returns the same object (which
// useSyncExternalStore requires).
let cachedEntry = null;
let cachedSettings = DEFAULT_SETTINGS;

// Keeps only the values the menu can set, so a stale or edited entry can't break the page.
function toSettings(entry) {
  try {
    const stored = JSON.parse(entry);
    return {
      theme: stored?.theme === "dark" ? "dark" : null,
      isRemoveFontStyle: stored?.isRemoveFontStyle === true,
      fontSizeAdjust: FONT_SIZE_LEVELS.includes(stored?.fontSizeAdjust)
        ? stored.fontSizeAdjust
        : MIN_FONT_SIZE_ADJUST,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function readEntry() {
  if (isStorageBlocked) return memoryEntry;
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return memoryEntry;
  }
}

export function getSettings() {
  const entry = readEntry();
  if (entry !== cachedEntry) {
    cachedEntry = entry;
    cachedSettings = entry === null ? DEFAULT_SETTINGS : toSettings(entry);
  }
  return cachedSettings;
}

// The server can't read the visitor's browser, so it renders the defaults.
export function getServerSettings() {
  return DEFAULT_SETTINGS;
}

// Calls onChange when the settings change, in this tab or in another tab of the site.
export function subscribeToSettings(onChange) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function saveSettings(settings) {
  memoryEntry = JSON.stringify(settings);
  try {
    window.localStorage.setItem(STORAGE_KEY, memoryEntry);
    isStorageBlocked = false;
  } catch {
    isStorageBlocked = true;
  }
  listeners.forEach((onChange) => onChange());
}
