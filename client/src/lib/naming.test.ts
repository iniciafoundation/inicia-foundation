import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/* Organisation name rule (President, regulation 00): public texts say «Inicia Foundation» or «ONG Inicia Foundation»,
 * never «Asociación Inicia Foundation», «Fundación Inicia», «Inicia Fundación» or «Initia».
 * Exceptions — documents where the registered legal name is required: bank holder (siteConfig), SEPA creditor (sepa.ts),
 * contract party in agreements (convenios.ts) and the legal identity page (LSSI, LegalIdentity.tsx). */
const FORBIDDEN = /Asociaci[oó]n\s+INICIA\s+Foundation|Fundaci[oó]n\s+Inicia\b|Inicia\s+Fundaci[oó]n|\bInitia\b/i;
const ALLOWED_LINE = /holder:\s*"Asociación Inicia Foundation"/;
const LEGAL_FILES = /(sepa\.ts|convenios\.ts|LegalIdentity\.tsx)$/;

function files(dir: string): string[] {
  return readdirSync(dir).flatMap(name => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : /\.(tsx?|json)$/.test(name) && !name.endsWith(".test.ts") ? [path] : [];
  });
}

describe("organisation name", () => {
  it("public texts never use a forbidden form of the name", () => {
    const offenders = [...files("client/src").filter(f => !LEGAL_FILES.test(f)), "netlify/database/seed/public-catalog.json"].flatMap(file =>
      readFileSync(file, "utf8").split("\n").map((line, i) => ({ file, line: i + 1, text: line })).filter(l => FORBIDDEN.test(l.text) && !ALLOWED_LINE.test(l.text)),
    );
    expect(offenders.map(o => `${o.file}:${o.line}`)).toEqual([]);
  });
});
