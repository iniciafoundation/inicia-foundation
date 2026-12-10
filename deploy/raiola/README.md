# Deploy to Raiola (cPanel, iniciaworld.com account)

Test copy: https://prueba.iniciaworld.com (docroot /home/nwawszxn/prueba.iniciaworld.com), noindex.

Build (same as Netlify):
    pnpm install --frozen-lockfile
    VITE_DEPLOY_TARGET=netlify pnpm exec vite build && node scripts/prerender.mjs && node scripts/seo-guard.mjs
    cp deploy/raiola/htaccess.staging dist/public/.htaccess      # or htaccess.production for the real domain

Upload dist/public to the docroot (File Manager upload + extract, or cPanel Git deploy).

htaccess.* = translation of netlify.toml (redirects, 410 /legal/*, security headers, cache, pretty URLs).
Not available on Raiola: Netlify Functions (/api/auth, /api/trpc, /api/evidence, /api/health) = private /admin portal only.
Public site works fully (forms and content go to Google Apps Script).

## Automatic publishing (since 10.12.2026)
1. Push/merge to `main` → GitHub Action `.github/workflows/deploy-raiola.yml` builds and force-pushes the static output to branch `deploy-raiola` (with `_raiola/` = htaccess variants + deploy.sh).
2. Raiola cron (every 5 min) runs `$HOME/deploy/deploy.sh`: pulls `deploy-raiola` with read-only deploy key `~/.ssh/inicia_deploy` (GitHub › Settings › Deploy keys «Raiola cPanel (solo lectura)»), checks the build (index.html, ≥40 pages) and rsyncs it to TARGET.
3. Where to publish: `$HOME/deploy/target.conf` (TARGET=…, MODE=staging|production). Log: `$HOME/deploy/deploy.log`. Force a redeploy: create empty file `$HOME/deploy/FORCE`.
After the domain move: set TARGET to the iniciafoundation.org folder and MODE=production.
