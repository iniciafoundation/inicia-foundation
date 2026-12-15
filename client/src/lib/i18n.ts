import { useSyncExternalStore } from "react";

export type Locale = "es" | "en" | "ru" | "uk" | "ast";
export const LOCALES: Locale[] = ["es", "en", "ru", "uk", "ast"];
/** Project texts come from the catalog, which has no Asturian yet: Asturian falls back to Spanish there. */
export const contentLocale = (locale: Locale): "es" | "en" | "ru" | "uk" => (locale === "ast" ? "es" : locale);
const KEY = "inicia-lang";

const isLocale = (value: unknown): value is Locale => typeof value === "string" && (LOCALES as string[]).includes(value);

/** Languages with their own addresses for search engines: /en/…, /ru/…, /uk/… (Spanish and Asturian use the plain address). */
export const URL_LOCALES = ["en", "ru", "uk"] as const;
export type UrlLocale = (typeof URL_LOCALES)[number];
/** Locale written in an address (/en/mision → "en"), or null for the plain Spanish address. */
export function localeFromPath(pathname: string): UrlLocale | null {
  const first = pathname.split("/")[1];
  return (URL_LOCALES as readonly string[]).includes(first) ? (first as UrlLocale) : null;
}
/** Router base for a locale: "/en" … or "" for Spanish/Asturian. */
export const localeBase = (locale: Locale) => ((URL_LOCALES as readonly string[]).includes(locale) ? `/${locale}` : "");
/** Address without its language prefix (/en/mision → /mision). */
export const stripLocale = (pathname: string) => (localeFromPath(pathname) ? pathname.replace(/^\/[a-z]{2}(?=\/|$)/, "") || "/" : pathname);

function initial(): Locale {
  if (typeof window === "undefined") return "es";
  const fromPath = localeFromPath(window.location.pathname);
  if (fromPath) { try { window.localStorage.setItem(KEY, fromPath); } catch { /* ignore */ } return fromPath; }
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (isLocale(fromUrl)) return fromUrl;
  try {
    const stored = window.localStorage.getItem(KEY);
    if (isLocale(stored)) return stored;
  } catch { /* storage unavailable */ }
  return "es";
}

let current: Locale = initial();
// A visitor who chose English/Russian/Ukrainian and opens a plain address goes to that language's address (/en/…),
// so the router (base /en) and the address always agree.
if (typeof window !== "undefined" && !localeFromPath(window.location.pathname) && localeBase(current)) {
  try { const { pathname, search, hash } = window.location; window.history.replaceState(window.history.state, "", localeBase(current) + (pathname === "/" ? "" : pathname) + search + hash); } catch { /* ignore */ }
}
const listeners = new Set<() => void>();
if (typeof document !== "undefined") document.documentElement.lang = current;

/** Build time only: the language of the page being prerendered. */
export function setServerLocale(next: Locale) { current = next; }

export function setLocale(next: Locale) {
  if (next === current) return;
  current = next;
  try { window.localStorage.setItem(KEY, next); } catch { /* ignore */ }
  document.documentElement.lang = next;
  // Keep the address in the chosen language (/en/…), so a shared link opens in that language and Google sees each version.
  try {
    const { pathname, search, hash } = window.location;
    const target = localeBase(next) + (stripLocale(pathname) === "/" && localeBase(next) ? "" : stripLocale(pathname));
    if (target !== pathname) window.history.replaceState(window.history.state, "", (target || "/") + search + hash);
  } catch { /* ignore */ }
  listeners.forEach(listener => listener());
}

export function getLocale() { return current; }

export function useLocale(): [Locale, (next: Locale) => void] {
  const locale = useSyncExternalStore(
    listener => { listeners.add(listener); return () => listeners.delete(listener); },
    () => current,
    () => current,
  );
  return [locale, setLocale];
}

/** Pick the string for the active locale from a {es,en,ru,uk} record. */
export function useT<T>(dict: Record<Locale, T>): T {
  const [locale] = useLocale();
  return dict[locale];
}
