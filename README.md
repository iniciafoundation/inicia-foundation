# inicia-foundation

Multilingual public site of INICIA Foundation — iniciafoundation.org

Source code of the public site (React + Vite, folder `client/`). Static build in `dist/public`.

## Build
    pnpm install --frozen-lockfile
    pnpm exec vite build && node scripts/prerender.mjs && node scripts/seo-guard.mjs
    pnpm exec vitest run

## Publishing
Merging to `main` builds and publishes the site automatically (see `.github/workflows/deploy-raiola.yml` and `deploy/raiola/README.md`). Work on a branch and open a pull request; merge only after review.

## Rules
- Secrets (passwords, keys, tokens), account names and server paths never go into this repository. They live in the private INICIA documentation.
- `netlify/`, `netlify.toml` and `server/` are legacy tracks that do not run on the public site; they are kept until their removal is approved.
