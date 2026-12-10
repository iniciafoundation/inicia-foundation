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
