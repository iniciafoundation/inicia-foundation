// Prerender public pages to static HTML after `vite build`.
// Usage: node scripts/prerender.mjs  (run from the repository root)
import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";
import { buildLlmsTxt, buildLlmsFullTxt } from "./llms.mjs";

const root = process.cwd();
const outDir = path.resolve(root, "dist/public");
const serverDir = path.resolve(root, "dist/prerender");

// 1) Build the server-side entry with the same Vite config (aliases, Tailwind, React).
await build({
  configFile: path.resolve(root, "vite.config.ts"),
  logLevel: "warn",
  build: {
    ssr: path.resolve(root, "client/src/entry-server.tsx"),
    outDir: serverDir,
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: { output: { format: "esm", entryFileNames: "entry-server.mjs" } },
  },
  ssr: { noExternal: true },
});

const { render, getSiteMetadata, fitTitle, SHEETS_ENDPOINT, AREA_ROUTES, ESSAY_ROUTES, MANIFESTO_ROUTE, AREAS, CONTACT, DEFAULT_SETTINGS, FIN_GROUPS, FINES_VISION } = await import(pathToFileURL(path.join(serverDir, "entry-server.mjs")).href);

// 2) Public project catalogue, in Spanish.
const seed = JSON.parse(await fs.readFile(path.resolve(root, "scripts/data/public-catalog.json"), "utf8"));
const statusEs = { development: "En desarrollo", preparation: "En preparación", implemented: "Programa implementado" };
const translationsEs = new Map(seed.translations.filter(t => t.locale === "es").map(t => [t.projectId, t]));
const projects = seed.projects
  .filter(p => p.visibility === "published")
  .map(p => {
    const t = translationsEs.get(p.id);
    return { ...p, title: t?.title || p.title, category: t?.category || p.category, shortDescription: t?.shortDescription || p.shortDescription, bodyHtml: t?.bodyHtml || p.bodyHtml, status: statusEs[p.status] ?? p.status };
  });

// Static project files for the browser (/data/projects-xx.json): public pages read these instead of calling the API.
const statusLabels = {
  es: statusEs,
  en: { development: "In development", preparation: "In preparation", implemented: "Implemented programme" },
  ru: { development: "В разработке", preparation: "В подготовке", implemented: "Реализованная программа" },
  uk: { development: "У розробці", preparation: "У підготовці", implemented: "Реалізована програма" },
};
await fs.mkdir(path.join(outDir, "data"), { recursive: true });
const projectsByLang = {};
for (const lang of ["es", "en", "ru", "uk"]) {
  const byProject = new Map(seed.translations.filter(t => t.locale === lang).map(t => [t.projectId, t]));
  const list = seed.projects.filter(p => p.visibility === "published").map(p => {
    const t = byProject.get(p.id);
    return { ...p, title: t?.title || p.title, category: t?.category || p.category, shortDescription: t?.shortDescription || p.shortDescription, bodyHtml: t?.bodyHtml || p.bodyHtml, status: statusLabels[lang][p.status] ?? p.status, statusKey: p.status };
  });
  projectsByLang[lang] = list;
  await fs.writeFile(path.join(outDir, "data", `projects-${lang}.json`), JSON.stringify(list));
}

// News, fundraising and settings from the Google Sheet. If it cannot be reached,
// pages are still prerendered and the browser loads this content as before.
let content;
try {
  const response = await fetch(`${SHEETS_ENDPOINT}?action=content`, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  content = { news: data.news ?? [], fundraising: data.fundraising ?? [], events: data.events ?? [], faq: data.faq ?? [], settings: data.settings ?? {} };
  console.log(`Sheet content: ${content.news.length} news items`);
} catch (error) {
  console.warn(`Sheet content not prerendered (${error.message}); it will load in the browser.`);
}

const projectBySlug = new Map(projects.map(p => [p.slug, p]));
const plainText = value => String(value).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

const routes = [
  "/", "/mision", "/fines", "/ideologia", "/proyectos", "/alianzas", "/colaborar", "/contacto", "/donar",
  "/noticias", "/laboratorio", "/economia-social", "/ideas", "/altavoz", "/redes", "/ucrania", "/red", "/cuenta", "/convenios", "/transparencia", "/identidad", "/aviso-legal", "/privacidad", "/cookies",
  ...projects.map(p => `/proyectos/${p.slug}`),
  ...AREA_ROUTES,
  ...ESSAY_ROUTES,
  MANIFESTO_ROUTE,
];

// 3) Keep the empty app shell for routes that are not prerendered (login, admin, 404).
const template = await fs.readFile(path.join(outDir, "index.html"), "utf8");
await fs.writeFile(path.join(outDir, "spa.html"), template);

const escapeAttr = value => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const escapeText = value => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const json = value => JSON.stringify(value).replace(/</g, "\\u003c");

/** <link rel=preload> for the first image marked fetchpriority="high" in the page. */
function heroPreload(body) {
  const img = body.match(/<img\b[^>]*fetchPriority="high"[^>]*>/i)?.[0];
  if (!img) return "";
  const attr = name => img.match(new RegExp(`\\s${name}="([^"]*)"`, "i"))?.[1];
  const src = attr("src"); const srcset = attr("srcSet"); const sizes = attr("sizes");
  if (!src) return "";
  return `  <link rel="preload" as="image" href="${src}"${srcset ? ` imagesrcset="${srcset}"` : ""}${sizes ? ` imagesizes="${sizes}"` : ""} fetchpriority="high" />\n  `;
}

// 4) Every page in every language with its own address: /mision (es), /en/mision, /ru/mision, /uk/mision.
//    Each page names all its language versions (hreflang), so Google shows the right one to each person.
const LANGS = ["es", "en", "ru", "uk"];
const SITE = "https://iniciafoundation.org";
const urlFor = (lang, route) => (lang === "es" ? route : `/${lang}${route === "/" ? "" : route}`);
const hreflang = route => LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${SITE}${urlFor(l, route)}" />`).join("\n  ")
  + `\n  <link rel="alternate" hreflang="x-default" href="${SITE}${route}" />`;
const firstMatch = (body, re) => { const m = body.match(re); return m ? plainText(m[1]) : ""; };
const allUrls = [];

let count = 0;
for (const lang of LANGS) {
  const langProjects = projectsByLang[lang];
  const langBySlug = new Map(langProjects.map(p => [p.slug, p]));
  for (const route of routes) {
    const url = urlFor(lang, route);
    const body = await render(url, { projects: langProjects, content, locale: lang });
    const meta = { ...getSiteMetadata(route, lang) };
    const project = route.startsWith("/proyectos/") ? langBySlug.get(route.slice("/proyectos/".length)) : undefined;
    if (project) {
      meta.title = fitTitle(project.title);
      meta.description = plainText(project.shortDescription).slice(0, 300);
    } else if (lang !== "es" && !route.startsWith("/areas/") && route !== MANIFESTO_ROUTE) {
      // (Area pages and the manifesto have their own translated title and description.)
      // Title and description in the page's own language: its main heading and first paragraph.
      const h1 = firstMatch(body, /<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
      const afterH1 = body.split(/<\/h1>/i)[1] ?? "";
      const para = firstMatch(afterH1, /<p\b[^>]*>([\s\S]{60,}?)<\/p>/i);
      if (h1) meta.title = fitTitle(h1);
      if (para) meta.description = para.slice(0, 300);
    }
    const canonical = `${SITE}${url}`;
    const html = template
      .replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeText(meta.title)}</title>`)
      .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeAttr(meta.description)}" />`)
      .replace(/<meta name="robots" content="[^"]*"\s*\/?>/, `<meta name="robots" content="${escapeAttr(meta.robots)}" />`)
      .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}" />\n  ${hreflang(route)}`)
      .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`)
      .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeAttr(meta.title)}" />`)
      .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escapeAttr(meta.description)}" />`)
      // Start downloading the page's hero photo right away (it is the largest element on screen).
      .replace("</head>", heroPreload(body) + "</head>")
      .replace('<div id="root"></div>', `<div id="root">${body}</div><script>window.__INICIA_PRERENDER__=${json({ projects: langProjects, content: content ?? null, locale: lang })}</script>`);
    if (!html.includes(body)) throw new Error(`Could not inject prerendered HTML for ${url}`);
    // "/mision" -> mision.html, "/en" -> en.html, "/en/mision" -> en/mision.html (served without the .html by .htaccess).
    const file = url === "/" ? path.join(outDir, "index.html") : path.join(outDir, `${url.slice(1)}.html`);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, html);
    allUrls.push([url, route]);
    count += 1;
  }
}

// Real "page not found": The web server serves 404.html with HTTP status 404 for unknown addresses.
{
  const body = await render("/404", { projects, content });
  const meta = getSiteMetadata("/404");
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeText(meta.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeAttr(meta.description)}" />`)
    .replace(/<meta name="robots" content="[^"]*"\s*\/?>/, `<meta name="robots" content="${escapeAttr(meta.robots)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>\s*/, "")
    .replace('<div id="root"></div>', `<div id="root">${body}</div><script>window.__INICIA_PRERENDER__=${json({ projects, content: content ?? null })}</script>`);
  if (!html.includes(body)) throw new Error("Could not inject prerendered HTML for 404");
  await fs.writeFile(path.join(outDir, "404.html"), html);
}

// Sitemap with every prerendered public page (legal pages are lower priority).
const today = new Date().toISOString().slice(0, 10);
const priority = route => (route === "/" ? "1.0" : ["/aviso-legal", "/privacidad", "/cookies"].includes(route) ? "0.3" : route.startsWith("/proyectos/") ? "0.7" : "0.8");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allUrls.map(([url, route]) => `  <url><loc>https://iniciafoundation.org${url}</loc><lastmod>${today}</lastmod><priority>${priority(route)}</priority></url>`).join("\n")}\n</urlset>\n`;
await fs.writeFile(path.join(outDir, "sitemap.xml"), sitemap);

// llms.txt (summary) and llms-full.txt (complete text) for AI assistants, from the same data as the pages.
{
  const settings = { ...DEFAULT_SETTINGS, ...(content?.settings ?? {}) };
  const llmsData = { areas: AREAS, projects, contact: CONTACT, settings, finGroups: FIN_GROUPS, finesVision: FINES_VISION, updated: today };
  await fs.writeFile(path.join(outDir, "llms.txt"), buildLlmsTxt(llmsData));
  await fs.writeFile(path.join(outDir, "llms-full.txt"), buildLlmsFullTxt(llmsData));
}

await fs.rm(serverDir, { recursive: true, force: true });
console.log(`Prerendered ${count} pages into dist/public`);
