#!/bin/bash
# INICIA Foundation — pull the built site from GitHub branch "deploy-raiola"
# and sync it into the web folder. Run by cPanel cron every 5 minutes.
# Server copy: $HOME/deploy/deploy.sh   Config: $HOME/deploy/target.conf
#   TARGET=/home/nwawszxn/prueba.iniciaworld.com   (web folder)
#   MODE=staging | production                     (which htaccess to use)
set -u
CONF=$HOME/deploy/target.conf
[ -f "$CONF" ] && . "$CONF"
TARGET=${TARGET:-$HOME/prueba.iniciaworld.com}
MODE=${MODE:-staging}
REPO=$HOME/deploy/site
LOG=$HOME/deploy/deploy.log
URL=https://github.com/iniciafoundation/inicia-foundation.git   # public repo: no key needed

mkdir -p "$HOME/deploy"
exec 9>"$HOME/deploy/.lock"
flock -n 9 || exit 0

FORCE=""
if [ ! -d "$REPO/.git" ]; then
  git clone -q --depth 1 -b deploy-raiola "$URL" "$REPO" \
    || { echo "$(date '+%F %T') ERROR clone failed" >>"$LOG"; exit 1; }
  FORCE=1
fi
cd "$REPO" || exit 1
OLD=$(git rev-parse HEAD)
git fetch -q --depth 1 origin deploy-raiola || { echo "$(date '+%F %T') ERROR fetch failed" >>"$LOG"; exit 1; }
NEW=$(git rev-parse FETCH_HEAD)
# Every 5 minutes (this cron): let the account server retry any e-mail/sheet copy that Google did not take yet.
curl -s -m 20 "https://iniciafoundation.org/api/cuenta.php?a=health" >/dev/null 2>&1 || true
[ "$OLD" = "$NEW" ] && [ -z "$FORCE" ] && [ ! -f "$HOME/deploy/FORCE" ] && exit 0
rm -f "$HOME/deploy/FORCE"
git reset -q --hard FETCH_HEAD

# Safety checks: never publish an incomplete build.
PAGES=$(find . -path ./.git -prune -o -name '*.html' -print | wc -l)
if [ ! -f index.html ] || [ "$PAGES" -lt 40 ] || [ ! -f "_raiola/htaccess.$MODE" ]; then
  echo "$(date '+%F %T') SKIPPED: build incomplete (pages=$PAGES, mode=$MODE)" >>"$LOG"; exit 1
fi

rsync -a --delete \
  --exclude='.git' --exclude='_raiola' --exclude='.well-known/acme-challenge/' --exclude='.well-known/pki-validation/' --exclude='.htaccess' \
  --exclude='.user.ini' --exclude='php.ini' --exclude='google*.html' --exclude='BingSiteAuth.xml' \
  ./ "$TARGET/"
cp "_raiola/htaccess.$MODE" "$TARGET/.htaccess"
echo "$(date '+%F %T') OK $(git log -1 --format=%s) -> $TARGET ($MODE, $PAGES pages)" >>"$LOG"

# Self-update: the next run uses the deploy.sh shipped with the build (CRLF stripped), so server-side
# changes never need manual copying again. Only replaced when the new script passes a bash syntax check.
if [ -f _raiola/deploy.sh ] && ! cmp -s <(tr -d '\r' < _raiola/deploy.sh) "$HOME/deploy/deploy.sh"; then
  tr -d '\r' < _raiola/deploy.sh > "$HOME/deploy/deploy.sh.new" && bash -n "$HOME/deploy/deploy.sh.new" \
    && mv "$HOME/deploy/deploy.sh.new" "$HOME/deploy/deploy.sh" && chmod 755 "$HOME/deploy/deploy.sh" \
    && echo "$(date '+%F %T') deploy.sh updated from build" >>"$LOG"
fi
