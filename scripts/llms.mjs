// llms.txt and llms-full.txt: a plain-text summary of Inicia Foundation for AI assistants and AI search.
// Generated at build time (scripts/prerender.mjs) from the same data as the site, so it never goes out of date:
// a new project, area, FAQ or social network appears here automatically with the next publish.
// Format: https://llmstxt.org (H1, one-line summary in a blockquote, facts, H2 sections with link lists;
// "Optional" marks secondary links). llms-full.txt carries the complete text of areas and projects.
//
// Rules: only facts that are already published on the site; no keyword stuffing; the organisation is always
// «Inicia Foundation» (never «Asociación …», «Fundación Inicia», «Initia»). seo-guard.mjs checks both files.

const SITE = "https://iniciafoundation.org";
const WIKIDATA = "https://www.wikidata.org/wiki/Q143517794";

const plain = value => String(value ?? "")
  .replace(/<br\s*\/?>/gi, "\n")
  .replace(/<\/(p|li|h[1-6])>/gi, "\n")
  .replace(/<li[^>]*>/gi, "- ")
  .replace(/<[^>]+>/g, " ")
  .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
  .replace(/[ \t]+/g, " ")
  .replace(/ *\n */g, "\n")
  .replace(/\n{3,}/g, "\n\n")
  .trim();
const oneLine = value => plain(value).replace(/\s+/g, " ").trim();
const abs = href => (href.startsWith("http") ? href : `${SITE}${href}`);
const link = (label, href, note) => `- [${label}](${abs(href)})${note ? `: ${note}` : ""}`;

const FACTS = [
  "Organización sin ánimo de lucro con sede en Gijón (Asturias, España), activa desde 2021.",
  "NIF G05426242 · Registro de Asociaciones del Principado de Asturias n.º 13148.",
  "Erasmus+ / Cuerpo Europeo de Solidaridad OID E10445982 · EU PIC 861942292.",
  "Hasta el 31.12.2025 ha acompañado a 3.941 familias: 2.561 familias ucranianas desplazadas por la guerra y 1.380 familias migrantes y vecinas.",
  "La atención y el acompañamiento son gratuitos.",
  "Idiomas de trabajo: español, inglés, ruso, ucraniano y asturiano.",
];

const HOW_TO = [
  ["Pedir ayuda", "/contacto?tipo=ayuda", "formulario gratuito; también por WhatsApp"],
  ["Hacerse voluntario/a", "/areas/voluntariado", "presencial en Asturias o en remoto"],
  ["Donar", "/donar", "Bizum, transferencia o domiciliación SEPA"],
  ["Colaborar como entidad o empresa", "/colaborar", "alianzas, patrocinio y proyectos conjuntos"],
  ["Contacto", "/contacto", "solicitudes y preguntas"],
];

const MAIN_PAGES = [
  ["Inicio", "/"], ["Misión", "/mision"], ["Fines según los estatutos", "/fines"], ["Proyectos", "/proyectos"],
  ["Transparencia", "/transparencia"], ["Datos de la entidad", "/identidad"], ["Convenios", "/convenios"],
  ["Alianzas", "/alianzas"], ["Noticias", "/noticias"], ["Apoyo a personas de Ucrania", "/ucrania"],
];

const RELATED_SITES = [
  ["INICIA World", "https://iniciaworld.com/", "mundo interactivo con los proyectos de la organización"],
  ["Inicia Joven", "https://iniciajoven.org/", "talleres juveniles gratuitos «Reutiliza y forma Joven» en Gijón/Xixón"],
];

const SOCIAL_LABELS = {
  social_facebook: "Facebook", social_instagram: "Instagram", social_linkedin: "LinkedIn", social_youtube: "YouTube",
  social_tiktok: "TikTok", social_x: "X", social_telegram: "Telegram", social_whatsapp_canal: "Canal de WhatsApp",
  social_threads: "Threads", social_bluesky: "Bluesky",
};

function socialLinks(settings) {
  return Object.entries(SOCIAL_LABELS)
    .map(([key, label]) => [label, settings?.[key]])
    .filter(([, url]) => typeof url === "string" && /^https?:\/\//.test(url));
}

function contactBlock(contact) {
  return [
    `- Email: ${contact.email}`,
    `- Teléfono / WhatsApp: ${contact.phone} (${contact.whatsapp})`,
    "- Atención con cita previa.",
    "- Dirección: Avenida Manuel Llaneza, 68, 33208 Gijón, Asturias, España.",
  ];
}

function projectsByArea(areas, projects) {
  const bySlug = new Map(projects.map(p => [p.slug, p]));
  const used = new Set();
  const groups = areas.map(area => {
    const list = area.projects.map(slug => bySlug.get(slug)).filter(Boolean);
    list.forEach(p => used.add(p.slug));
    return { area, list };
  });
  const rest = projects.filter(p => !used.has(p.slug));
  return { groups, rest };
}

/** Short file: what an assistant needs to answer "who is Inicia Foundation and where do I find X". */
export function buildLlmsTxt({ areas, projects, contact, settings }) {
  const out = [];
  out.push("# Inicia Foundation", "");
  out.push("> Inicia Foundation es una ONG de Gijón (Asturias, España) que desde 2021 trabaja por la inclusión social y el desarrollo de las personas: acompaña a familias desplazadas por la guerra de Ucrania, migrantes y vecinos en situación vulnerable, e impulsa proyectos de juventud y educación, empleo y economía social, desarrollo rural, inclusión digital e IA responsable, derechos humanos y voluntariado.", "");
  out.push("In English: Inicia Foundation is a non-profit organisation based in Gijón, Asturias (Spain), working since 2021 on social inclusion, support for families displaced by the war in Ukraine and migrants, youth and education (Erasmus+), employment and social economy, rural development, digital inclusion and responsible AI, human rights and volunteering. Its support is free of charge.", "");
  out.push("## Datos clave", ...FACTS.map(f => `- ${f}`), "");
  out.push("## Áreas de trabajo", ...areas.map(a => link(a.eyebrow, `/areas/${a.slug}`, oneLine(a.seoDescription))), "");
  out.push("## Cómo participar", ...HOW_TO.map(([l, h, n]) => link(l, h, n)), "");
  out.push("## Páginas principales", ...MAIN_PAGES.map(([l, h]) => link(l, h)), "");
  out.push("## Contacto", ...contactBlock(contact), "");
  const social = socialLinks(settings);
  out.push("## Perfiles oficiales", link("Wikidata", WIKIDATA, "Q143517794"), ...social.map(([l, u]) => link(l, u)), ...RELATED_SITES.map(([l, u, n]) => link(l, u, n)), "");
  out.push("## Optional", link("Texto completo para asistentes de IA (áreas, proyectos y preguntas frecuentes)", "/llms-full.txt"));
  const { groups, rest } = projectsByArea(areas, projects);
  for (const { list } of groups) for (const p of list) out.push(link(p.title, `/proyectos/${p.slug}`, oneLine(p.shortDescription)));
  for (const p of rest) out.push(link(p.title, `/proyectos/${p.slug}`, oneLine(p.shortDescription)));
  out.push("");
  return out.join("\n");
}

/** Full file: complete public text of areas and projects, for assistants that want details. */
export function buildLlmsFullTxt({ areas, projects, contact, settings, finGroups, finesVision, updated }) {
  const out = [];
  out.push("# Inicia Foundation — información completa", "");
  out.push("> Texto público de iniciafoundation.org reunido en un solo archivo para asistentes de IA y buscadores. Se genera automáticamente con cada publicación del sitio; la fuente original es siempre la página enlazada.", "");
  if (updated) out.push(`Actualizado: ${updated}`, "");
  out.push("## Datos clave", ...FACTS.map(f => `- ${f}`), "");
  out.push("## Contacto", ...contactBlock(contact), "");

  out.push("## Áreas de trabajo", "");
  const { groups, rest } = projectsByArea(areas, projects);
  for (const { area, list } of groups) {
    out.push(`### ${area.eyebrow}`, `Página: ${SITE}/areas/${area.slug}`, "");
    out.push(oneLine(area.intro), "");
    if (area.whatWeDo?.length) out.push("Qué hacemos:", ...area.whatWeDo.map(x => `- ${oneLine(x)}`), "");
    if (area.forWhom?.length) out.push("Para quién:", ...area.forWhom.map(x => `- ${oneLine(x)}`), "");
    for (const block of area.blocks ?? []) {
      out.push(`${block.title}:`);
      if (block.text) out.push(oneLine(block.text));
      for (const item of block.items ?? []) out.push(`- ${oneLine(item)}`);
      for (const [a, b] of block.points ?? []) out.push(`- ${oneLine(a)}: ${oneLine(b)}`);
      if (block.note) out.push(oneLine(block.note));
      out.push("");
    }
    if (list.length) out.push("Proyectos:", ...list.map(p => link(p.title, `/proyectos/${p.slug}`)), "");
    if (area.faq?.length) {
      out.push("Preguntas frecuentes:");
      for (const f of area.faq) out.push(`- P: ${oneLine(f.q)}`, `  R: ${oneLine(f.a)}`);
      out.push("");
    }
    out.push(`Siguiente paso: [${area.cta.label}](${abs(area.cta.href)}) · [${area.secondaryCta.label}](${abs(area.secondaryCta.href)})`, "");
  }

  out.push("## Proyectos", "");
  for (const p of [...groups.flatMap(g => g.list), ...rest]) {
    out.push(`### ${p.title}`, `Página: ${SITE}/proyectos/${p.slug}`);
    const meta = [p.category && `Categoría: ${oneLine(p.category)}`, p.status && `Estado: ${oneLine(p.status)}`].filter(Boolean).join(" · ");
    if (meta) out.push(meta);
    out.push("", oneLine(p.shortDescription), "");
    const body = plain(p.bodyHtml).replace(new RegExp(`^${p.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\n`), "");
    if (body) out.push(body, "");
  }

  if (finGroups?.length) {
    out.push("## Fines según los estatutos", `Página: ${SITE}/fines`, "");
    if (finesVision) out.push(oneLine(finesVision).replace(/^La Asociación/, "Inicia Foundation"), "");
    for (const g of finGroups) {
      out.push(`### ${g.letter}. ${g.title}`);
      for (const [n, text] of g.fines) out.push(`${n}. ${oneLine(text)}`);
      out.push("");
    }
  }

  out.push("## Cómo participar", ...HOW_TO.map(([l, h, n]) => link(l, h, n)), "");
  out.push("## Perfiles oficiales", link("Wikidata", WIKIDATA, "Q143517794"), ...socialLinks(settings).map(([l, u]) => link(l, u)), ...RELATED_SITES.map(([l, u, n]) => link(l, u, n)), "");
  return out.join("\n");
}
