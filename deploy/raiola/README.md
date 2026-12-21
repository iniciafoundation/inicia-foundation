# Publishing the site

1. Merge to `main` → GitHub Action `.github/workflows/deploy-raiola.yml` builds the site (build + prerender + SEO guard) and publishes the static output to the branch `deploy-raiola`.
2. The web server picks that branch up on a schedule, checks the build and syncs it into the web folder.
3. `htaccess.production` / `htaccess.staging` hold the server rules (redirects, security headers, cache, pretty URLs). The staging variant keeps the site out of search engines.

Server access, account, folders, schedule, logs and recovery steps are **not** documented in this public repository. They are in the private INICIA documentation (Google Drive › 00 INICIA — Sistema de trabajo).

Never put passwords, keys, account names, server paths or tokens in this repository.
