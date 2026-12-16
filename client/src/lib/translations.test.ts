import { describe, expect, it } from "vitest";
import { AREAS } from "./areas";
import { AREA_TEXT } from "./areas.i18n";
import { FIN_GROUPS } from "./fines";
import { finesText } from "./fines.i18n";
import { APRENDER, COLABORA_LAB, ECONOMIA, ENSENAR, IDEA } from "./programForms";
import { FORM_TEXT } from "./programForms.i18n";

const LANGS = ["en", "ru", "uk"] as const;

describe("translations", () => {
  it("every area page is translated, with the same number of links, blocks and items as in Spanish", () => {
    for (const lang of LANGS) for (const area of AREAS) {
      const t = AREA_TEXT[lang][area.slug];
      expect(t, `${lang} ${area.slug}`).toBeDefined();
      expect(t.related?.length ?? 0, `${lang} ${area.slug} related`).toBe(area.related?.length ?? 0);
      expect(t.blocks?.length ?? 0, `${lang} ${area.slug} blocks`).toBe(area.blocks?.length ?? 0);
      area.blocks?.forEach((b, i) => {
        expect(t.blocks![i].items?.length ?? 0).toBe(b.items?.length ?? 0);
        expect(t.blocks![i].points?.length ?? 0).toBe(b.points?.length ?? 0);
        expect(Boolean(t.blocks![i].cta)).toBe(Boolean(b.cta));
      });
    }
  });

  it("every purpose of the statutes is translated", () => {
    for (const lang of LANGS) {
      const t = finesText(lang);
      expect(t.groups.length).toBe(FIN_GROUPS.length);
      FIN_GROUPS.forEach((g, i) => {
        expect(t.groups[i].fines.length, `${lang} group ${g.letter}`).toBe(g.fines.length);
        expect(t.groups[i].links.length, `${lang} group ${g.letter} links`).toBe(g.links.length);
      });
    }
  });

  it("every text of the programme forms has an English, Russian and Ukrainian version", () => {
    const missing: string[] = [];
    for (const config of [APRENDER, ENSENAR, COLABORA_LAB, ECONOMIA, IDEA]) {
      const texts = [config.submit, config.done, ...config.fields.flatMap(f => [f.label, f.placeholder, f.hint, ...(f.options ?? [])])];
      for (const text of texts) if (text && !FORM_TEXT[text]) missing.push(text);
    }
    expect(missing).toEqual([]);
  });
});
