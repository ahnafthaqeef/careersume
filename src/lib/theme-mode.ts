/**
 * Light or dark, decided in one place. The resolved mode lives on `<html data-theme>`, which is
 * what the token overrides in globals.css key off. Only an explicit choice is stored; without one
 * the app follows the system setting, live.
 */
export type ThemeMode = "light" | "dark";

export const THEME_STORAGE_KEY = "careersume-theme";

/** Runs inline in `<head>`, before first paint, so a dark reader never sees a white flash. Plain
 *  ES5 in a string because it is not bundled. Storage can throw when cookies are blocked. */
export const THEME_INIT_SCRIPT = `(function () {
  var query = window.matchMedia("(prefers-color-scheme: dark)");
  function apply() {
    var stored = null;
    try { stored = window.localStorage.getItem("${THEME_STORAGE_KEY}"); } catch (e) {}
    var mode = stored === "light" || stored === "dark" ? stored : query.matches ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", mode);
  }
  apply();
  query.addEventListener("change", apply);
  window.addEventListener("storage", apply);
})();`;

/** What to do when the toggle is pressed. Landing back on the system setting clears the stored
 *  choice, so the app goes back to following the system instead of pinning the same value. */
export function nextTheme(current: ThemeMode, system: ThemeMode): { mode: ThemeMode; store: ThemeMode | null } {
  const mode = current === "dark" ? "light" : "dark";
  return { mode, store: mode === system ? null : mode };
}
