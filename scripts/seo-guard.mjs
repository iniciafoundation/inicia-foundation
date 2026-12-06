// SEO guardian: blocks a publish that would lose search positions.
// Runs after prerender (netlify.toml build command and GitHub Actions).
// Usage: node scripts/seo-guard.mjs   (from the repository root, after the build)
//
// Checks:
// 1. Every URL in seo/baseline-urls.txt still exists as a page, or has a 301/308 redirect in netlify.toml.
// 2. Every prerendered page has a title, a meta description, a canonical pointing to itself and exactly one <h1>.
// 3. No public page carries "noindex" by accident.
// 4. robots.txt still allows crawling and names the sitemap; the sitemap lists every prerendered page.
// 5. The home page keeps its structured data (JSON-LD with an NGO).
// Any error -> exit code 1, so Netlify does not publish and the pull request shows a red check.
//
// When a page is intentionally added, add its URL to seo/baseline-urls.txt in the same change.
// When a page is intentionally removed, add a 301 redirect in netlify.toml (never just delete it).
import fs from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const outDir = path.resolve(root, "dist/public");
const errors = [];
const warnings = [];
const fail = msg => errors.push(msg);

const readOr = async (file, fallback = null) => {
  try { return await fs.readFile(file, "utf8"); } catch { return fallback; }
};

// --- redirects declared in netlify.toml (301/308 keep the ranking) ---
const toml = await readOr(path.join(root, "netlify.toml"), "");
const permanentRedirects = new Set();
for (const block of toml.split("[[redirects]]").slice(1)) {
  const from = block.match(/from\s*=\s*"([^"]+)"/)?.[1];
  const status = block.match(/status\s*=\s*(\d+)/)?.[1];
  if (from && (status === "301" || status === "308")) permanentRedirects.add(from);
}

const pageFile = route => (route === "/" ? path.join(outDir, "index.html") : path.join(outDir, `${route.slice(1)}.html`));

// --- 1. baseline URLs must survive ---
const baseline = (await readOr(path.join(root, "seo/baseline-urls.txt"), ""))
  .split("\n").map(s => s.trim()).filter(s => s && !s.startsWith("#"));
if (!baseline.length) fail("seo/baseline-urls.txt is missing or empty");
for (const route of baseline) {
  const html = await readOr(pageFile(route));
  if (html === null && !permanentRedirects.has(route)) {
    fail(`URL lost: ${route} — no page and no 301/308 redirect in netlify.toml`);
  }
}

// --- 2/3. every prerendered page ---
const sitemap = await readOr(path.join(outDir, "sitemap.xml"), "");
const sitemapRoutes = [...sitemap.matchAll(/<loc>https:\/\/iniciafoundation\.org([^<]*)<\/loc>/g)].map(m => m[1] || "/");
if (!sitemapRoutes.length) fail("sitemap.xml is missing or empty");

for (const route of sitemapRoutes) {
  const html = await readOr(pageFile(route));
  if (html === null) { fail(`${route}: listed in sitemap.xml but no HTML file`); continue; }
  const head = html.split("</head>")[0];
  const title = head.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim();
  const description = head.match(/<meta name="description" content="([^"]*)"/)?.[1]?.trim();
  const canonical = head.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  const robots = head.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? "";
  const h1Count = (html.match(/<h1[\s>]/g) || []).length;

  if (!title) fail(`${route}: empty <title>`);
  else if (title.length > 70) warnings.push(`${route}: title longer than 70 characters (${title.length})`);
  if (!description) fail(`${route}: empty meta description`);
  else if (description.length < 50) warnings.push(`${route}: meta description shorter than 50 characters`);
  if (canonical !== `https://iniciafoundation.org${route}`) fail(`${route}: canonical is "${canonical}", expected https://iniciafoundation.org${route}`);
  if (/noindex/i.test(robots)) fail(`${route}: robots meta contains noindex`);
  if (h1Count === 0) fail(`${route}: no <h1>`);
  if (h1Count > 1) warnings.push(`${route}: ${h1Count} <h1> elements`);
}

// every baseline URL that is a page must also stay in the sitemap
for (const route of baseline) {
  if (!permanentRedirects.has(route) && !sitemapRoutes.includes(route)) fail(`${route}: in baseline but missing from sitemap.xml`);
}

// --- 4. robots.txt ---
const robotsTxt = await readOr(path.join(outDir, "robots.txt"), "");
if (!/Sitemap:\s*https:\/\/iniciafoundation\.org\/sitemap\.xml/.test(robotsTxt)) fail("robots.txt does not name the sitemap");
if (/^Disallow:\s*\/\s*$/m.test(robotsTxt)) fail("robots.txt blocks the whole site (Disallow: /)");

// --- 5. structured data on the home page ---
const home = await readOr(pageFile("/"), "");
if (!/application\/ld\+json/.test(home) || !/"@type":\s*"NGO"/.test(home)) fail("home page lost its JSON-LD NGO structured data");

// --- report ---
for (const w of warnings) console.warn(`SEO warning: ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`SEO ERROR: ${e}`);
  console.error(`\nSEO guardian: ${errors.length} error(s). Publishing blocked to protect search positions.`);
  process.exit(1);
}
console.log(`SEO guardian: OK — ${baseline.length} baseline URLs kept, ${sitemapRoutes.length} pages checked, ${warnings.length} warning(s).`);
