// Light / dark switch for the whole site, with a circular "reveal" from the point that was clicked.
// The site is built dark; the light mode inverts the page colours (see `html.ini-light` in index.css)
// and keeps photos and videos in their real colours.
import { useSyncExternalStore } from "react";

export type SiteTheme = "dark" | "light";
const KEY = "inicia-theme";
const listeners = new Set<() => void>();

export function getSiteTheme(): SiteTheme {
  if (typeof window === "undefined") return "dark";
  try { return window.localStorage.getItem(KEY) === "light" ? "light" : "dark"; } catch { return "dark"; }
}

function paint(theme: SiteTheme) {
  document.documentElement.classList.toggle("ini-light", theme === "light");
  listeners.forEach(fn => fn());
}

/** Applies the saved choice. Called once at start-up (before the first paint of the app). */
export function initSiteTheme() {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("ini-light", getSiteTheme() === "light");
}

type Transition = { ready: Promise<void> };
export function toggleSiteTheme(origin?: { x: number; y: number }): SiteTheme {
  const next: SiteTheme = getSiteTheme() === "light" ? "dark" : "light";
  try { window.localStorage.setItem(KEY, next); } catch { /* storage unavailable: the choice lasts until the page closes */ }
  const start = (document as Document & { startViewTransition?: (update: () => void) => Transition }).startViewTransition;
  const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (!start || calm || !origin) { paint(next); return next; }
  const { x, y } = origin;
  const transition = start.call(document, () => paint(next));
  transition.ready.then(() => {
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 900, easing: "cubic-bezier(.3,.8,.2,1)", pseudoElement: "::view-transition-new(root)" },
    );
  }).catch(() => undefined);
  return next;
}

export function useSiteTheme(): SiteTheme {
  return useSyncExternalStore(fn => { listeners.add(fn); return () => { listeners.delete(fn); }; }, getSiteTheme, () => "dark" as SiteTheme);
}
