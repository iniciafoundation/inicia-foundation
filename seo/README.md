# SEO guardian

`seo/baseline-urls.txt` lists every public URL Google already knows. `scripts/seo-guard.mjs` runs after the build
(build command and GitHub Actions) and blocks publishing if a URL disappears without a 301/308 redirect,
or a page loses its title, description, canonical or H1, or gets `noindex` by accident.

- New public page → add its URL to `seo/baseline-urls.txt` in the same change.
- Page removed or renamed → add a 301 redirect in `deploy/raiola/htaccess.production`; never just delete it.
- Strategy and keywords per area: Drive doc «INICIA — Estrategia de promoción web y redes 2026-2027», section 13.
