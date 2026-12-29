import type { Config } from "tailwindcss";

/** A colour token from globals.css, which holds the light and dark values as RGB channels. */
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // The Highlight palette. Values live in globals.css, mirrored in src/lib/theme.ts.
        ground: { DEFAULT: token("ground"), 2: token("ground-2") },
        ink: { DEFAULT: token("ink"), 2: token("ink-2"), 3: token("ink-3") },
        line: { DEFAULT: token("line"), strong: token("line-strong") },
        mark: token("mark"),
        // Text on the marker. The marker is yellow in both themes, so this stays dark.
        "on-mark": token("on-mark"),
        // Data truth only, never chrome.
        good: token("good"),
        warn: token("warn"),
        bad: token("bad"),
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      maxWidth: { content: "1120px" },
      boxShadow: { sheet: "0 1px 2px rgba(16,16,16,.05)" },
      animation: { "fade-in": "fadeIn 0.25s ease-out", "slide-up": "slideUp 0.25s ease-out" },
      keyframes: {
        fadeIn: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        slideUp: { "0%": { transform: "translateY(8px)", opacity: "0" }, "100%": { transform: "translateY(0)", opacity: "1" } },
      },
    },
  },
  plugins: [],
};
export default config;
