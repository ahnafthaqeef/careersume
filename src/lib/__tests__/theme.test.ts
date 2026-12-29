import { readFileSync } from "fs";
import { join } from "path";
import { darkTheme, theme, type Theme } from "../theme";
import { nextTheme, THEME_INIT_SCRIPT, THEME_STORAGE_KEY } from "../theme-mode";

const css = readFileSync(join(__dirname, "../../app/globals.css"), "utf8").replace(/\r\n/g, "\n");

const VARS: Record<keyof Theme, string> = {
  ground: "--ground",
  ground2: "--ground-2",
  ink: "--ink",
  ink2: "--ink-2",
  ink3: "--ink-3",
  line: "--line",
  lineStrong: "--line-strong",
  mark: "--mark",
  onMark: "--on-mark",
  good: "--good",
  warn: "--warn",
  bad: "--bad",
};

function channels(hex: string): number[] {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
}

function luminance(hex: string): number {
  const [r, g, b] = channels(hex).map((c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function block(selector: string): string {
  const start = css.indexOf(`${selector} {`);
  if (start < 0) throw new Error(`${selector} not found in globals.css`);
  return css.slice(start, css.indexOf("}", start));
}

describe.each([
  ["light", theme as Record<keyof Theme, string>, ":root,\n.paper"],
  ["dark", darkTheme as Record<keyof Theme, string>, '[data-theme="dark"]'],
])("%s palette", (_name, palette, selector) => {
  it("matches globals.css", () => {
    const rules = block(selector);
    for (const key of Object.keys(VARS) as (keyof Theme)[]) {
      expect(rules).toContain(`${VARS[key]}: ${channels(palette[key]).join(" ")};`);
    }
  });

  it.each(["ink", "ink2", "ink3", "good", "warn", "bad"] as const)("keeps %s at AA on both grounds", (key) => {
    expect(contrast(palette[key], palette.ground)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(palette[key], palette.ground2)).toBeGreaterThanOrEqual(4.5);
  });

  it("keeps button and marker text at AA", () => {
    expect(contrast(palette.ground, palette.ink)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(palette.ground, palette.ink2)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(palette.onMark, palette.mark)).toBeGreaterThanOrEqual(4.5);
  });
});

describe("nextTheme", () => {
  it("stores a choice that differs from the system", () => {
    expect(nextTheme("light", "light")).toEqual({ mode: "dark", store: "dark" });
    expect(nextTheme("dark", "dark")).toEqual({ mode: "light", store: "light" });
  });

  it("goes back to following the system when the choice matches it", () => {
    expect(nextTheme("dark", "light")).toEqual({ mode: "light", store: null });
    expect(nextTheme("light", "dark")).toEqual({ mode: "dark", store: null });
  });
});

describe("THEME_INIT_SCRIPT", () => {
  function run(stored: string | null, systemDark: boolean, blocked = false) {
    let mode = "";
    const listeners: Record<string, () => void> = {};
    const query = {
      matches: systemDark,
      addEventListener: (_: string, fn: () => void) => { listeners.system = fn; },
    };
    const window = {
      matchMedia: () => query,
      addEventListener: (name: string, fn: () => void) => { listeners[name] = fn; },
      localStorage: {
        getItem: (key: string) => {
          if (blocked) throw new Error("blocked");
          return key === THEME_STORAGE_KEY ? stored : null;
        },
      },
    };
    const document = { documentElement: { setAttribute: (_: string, value: string) => { mode = value; } } };
    new Function("window", "document", THEME_INIT_SCRIPT)(window, document);
    return { mode: () => mode, query, listeners };
  }

  it("follows the system without a stored choice", () => {
    expect(run(null, true).mode()).toBe("dark");
    expect(run(null, false).mode()).toBe("light");
    expect(run("nonsense", true).mode()).toBe("dark");
  });

  it("prefers the stored choice", () => {
    expect(run("light", true).mode()).toBe("light");
    expect(run("dark", false).mode()).toBe("dark");
  });

  it("survives blocked storage", () => {
    expect(run(null, true, true).mode()).toBe("dark");
  });

  it("tracks a system change while the page is open", () => {
    const page = run(null, false);
    page.query.matches = true;
    page.listeners.system();
    expect(page.mode()).toBe("dark");
  });
});
