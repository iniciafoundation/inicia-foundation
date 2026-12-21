import { describe, expect, it } from "vitest";
import { DESTINATIONS, findDestinations } from "./destinations";

describe("findDestinations", () => {
  it("finds pages by partial words, ignoring accents", () => {
    expect(findDestinations("mision", "es")[0].href).toBe("/mision");
    expect(findDestinations("transparen", "es")[0].href).toBe("/transparencia");
    expect(findDestinations("ideologia", "es")[0].href).toBe("/ideologia");
  });
  it("searches in the visitor's language and in the keywords of the others", () => {
    expect(findDestinations("новости", "ru")[0].href).toBe("/noticias");
    expect(findDestinations("партнери", "uk")[0].href).toBe("/alianzas");
    expect(findDestinations("partners", "en")[0].href).toBe("/alianzas");
  });
  it("offers the theme switch as an action, not as a page", () => {
    const theme = findDestinations("tema oscuro", "es")[0];
    expect(theme.action).toBe("theme");
    expect(theme.href).toBeUndefined();
  });
  it("returns nothing for empty or unrelated queries", () => {
    expect(findDestinations("", "es")).toEqual([]);
    expect(findDestinations("xyzzy", "es")).toEqual([]);
  });
  it("has a label in every language for every entry", () => {
    for (const item of DESTINATIONS) for (const lang of ["es", "en", "ru", "uk", "ast"] as const) expect(item.label[lang].length).toBeGreaterThan(0);
  });
});
