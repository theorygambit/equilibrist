import { Palette } from "../core/Palette";
import { Store } from "../core/Store";

export type ThemeChoice = "auto" | "light" | "dark";
/** One page at a time with a swipe, or every page of the chapter in one scrolling column. */
export type ReadMode = "pages" | "scroll";

export const TEXT_STEPS = 7;
const META = { dark: "#08090b", light: "#e6e3da" } as const;

export interface Settings {
  theme: ThemeChoice;
  mode: ReadMode;
  /** Text size step from 0 (smallest) to 6 (largest). */
  textSize: number;
  /** Swipe and tap animations. Follows the device's reduced motion setting until chosen. */
  motion: boolean;
}

/**
 * Display and reading settings for the whole site, so the theme chosen in the reader is the theme of the home page too.
 * The theme is always written to <html data-theme> because the Theory Gambit styles only know "dark" and "light".
 */
export class SettingsStore extends Store<Settings> {
  private media: MediaQueryList | null = null;

  constructor() {
    super("eq.settings.v2", { theme: "auto", mode: "pages", textSize: 2, motion: !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches });
  }

  start(): void {
    this.media = window.matchMedia?.("(prefers-color-scheme: light)") ?? null;
    this.media?.addEventListener("change", () => this.apply());
    this.apply();
  }

  effective(): "dark" | "light" {
    const t = this.getSnapshot().theme;
    if (t !== "auto") return t;
    return this.media?.matches ? "light" : "dark";
  }

  setTheme(theme: ThemeChoice): void {
    this.patch({ theme });
    this.apply();
  }

  toggleTheme(): void {
    this.setTheme(this.effective() === "dark" ? "light" : "dark");
  }

  setMode(mode: ReadMode): void {
    this.patch({ mode });
  }

  setTextSize(step: number): void {
    this.patch({ textSize: Math.min(TEXT_STEPS - 1, Math.max(0, Math.round(step))) });
    this.apply();
  }

  setMotion(motion: boolean): void {
    this.patch({ motion });
  }

  apply(): void {
    const { textSize } = this.getSnapshot();
    const t = this.effective();
    const root = document.documentElement;
    root.dataset.theme = t;
    root.style.colorScheme = t;
    root.style.setProperty("--read-scale", String([0.86, 0.93, 1, 1.09, 1.2, 1.34, 1.5][textSize] ?? 1));
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", META[t]);
    Palette.read();
  }
}

export const settings = new SettingsStore();
