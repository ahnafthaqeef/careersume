"use client";

import { nextTheme, THEME_STORAGE_KEY } from "@/lib/theme-mode";

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-ground";

const ICON = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

function toggleTheme() {
  const root = document.documentElement;
  const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  const system = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  const { mode, store } = nextTheme(current, system);

  root.setAttribute("data-theme", mode);
  try {
    if (store) window.localStorage.setItem(THEME_STORAGE_KEY, store);
    else window.localStorage.removeItem(THEME_STORAGE_KEY);
  } catch {
    // Storage is blocked: the choice still holds until the next page load.
  }
}

/** Both labels and icons are always rendered and CSS shows the right one, so there is no
 *  state here to disagree with the server-rendered HTML. */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`inline-flex h-11 w-11 flex-none items-center justify-center rounded-md text-ink-2 transition-colors duration-200 hover:text-ink ${FOCUS} ${className}`}
    >
      <span className="dark:hidden">
        <span className="sr-only">Switch to dark mode</span>
        <svg {...ICON} className="h-5 w-5">
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
        </svg>
      </span>
      <span className="hidden dark:inline">
        <span className="sr-only">Switch to light mode</span>
        <svg {...ICON} className="h-5 w-5">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      </span>
    </button>
  );
}
