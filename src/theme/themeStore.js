import { useSyncExternalStore } from "react";

/**
 * Tiny theme store shared by every component (no context provider needed).
 *
 * preference: what the user picked  -> "light" | "dark" | "system"
 * resolved:   what is actually shown -> "light" | "dark"
 *
 * The inline script in index.html applies the same logic before first paint,
 * so keep STORAGE_KEY and the default ("light") in sync with it.
 */
export const STORAGE_KEY = "theme";
export const THEME_OPTIONS = ["light", "dark", "system"];
const DEFAULT_PREFERENCE = "light";
const THEME_COLORS = { light: "#F8FAFC", dark: "#0B1120" };

const mql = window.matchMedia("(prefers-color-scheme: dark)");
const listeners = new Set();

const readPreference = () => {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return THEME_OPTIONS.includes(value) ? value : DEFAULT_PREFERENCE;
  } catch {
    return DEFAULT_PREFERENCE;
  }
};

const resolve = (preference) =>
  preference === "system" ? (mql.matches ? "dark" : "light") : preference;

let preference = readPreference();
let snapshot = { preference, resolved: resolve(preference) };

const applyToDocument = (resolved, animate) => {
  const root = document.documentElement;

  // Briefly enable colour transitions only while switching themes, so normal
  // hover/transform transitions elsewhere are unaffected.
  if (animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.add("theme-transition");
    window.clearTimeout(applyToDocument.timer);
    applyToDocument.timer = window.setTimeout(
      () => root.classList.remove("theme-transition"),
      400
    );
  }

  root.setAttribute("data-theme", resolved);
  root.style.colorScheme = resolved;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLORS[resolved]);
};

const update = (animate = true) => {
  const next = { preference, resolved: resolve(preference) };
  if (next.preference === snapshot.preference && next.resolved === snapshot.resolved) return;
  snapshot = next;
  applyToDocument(snapshot.resolved, animate);
  listeners.forEach((listener) => listener());
};

// Make sure the document matches the store (the inline script normally did this already).
applyToDocument(snapshot.resolved, false);

// Follow OS changes in real time while "system" is selected.
mql.addEventListener("change", () => {
  if (preference === "system") update();
});

// Keep multiple open tabs in sync.
window.addEventListener("storage", (event) => {
  if (event.key === STORAGE_KEY) {
    preference = readPreference();
    update();
  }
});

export const setThemePreference = (next) => {
  if (!THEME_OPTIONS.includes(next)) return;
  preference = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* storage unavailable (private mode) — theme still applies for this visit */
  }
  update();
};

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const getSnapshot = () => snapshot;

export const useTheme = () => {
  const { preference, resolved } = useSyncExternalStore(subscribe, getSnapshot);
  return { preference, resolved, setPreference: setThemePreference };
};
