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
export GIT_SSH_COMMAND="ssh -i $HOME/.ssh/inicia_deploy -o IdentitiesOnly=yes -o StrictHostKeyChecking=yes"

mkdir -p "$HOME/deploy"
exec 9>"$HOME/deploy/.lock"
flock -n 9 || exit 0

FORCE=""
if [ ! -d "$REPO/.git" ]; then
  git clone -q --depth 1 -b deploy-raiola git@github.com:iniciafoundation/inicia-foundation.git "$REPO" \
    || { echo "$(date '+%F %T') ERROR clone failed" >>"$LOG"; exit 1; }
  FORCE=1
fi
cd "$REPO" || exit 1
OLD=$(git rev-parse HEAD)
git fetch -q --depth 1 origin deploy-raiola || { echo "$(date '+%F %T') ERROR fetch failed" >>"$LOG"; exit 1; }
NEW=$(git rev-parse FETCH_HEAD)
[ "$OLD" = "$NEW" ] && [ -z "$FORCE" ] && [ ! -f "$HOME/deploy/FORCE" ] && exit 0
rm -f "$HOME/deploy/FORCE"
git reset -q --hard FETCH_HEAD

# Safety checks: never publish an incomplete build.
PAGES=$(find . -path ./.git -prune -o -name '*.html' -print | wc -l)
if [ ! -f index.html ] || [ "$PAGES" -lt 40 ] || [ ! -f "_raiola/htaccess.$MODE" ]; then
  echo "$(date '+%F %T') SKIPPED: build incomplete (pages=$PAGES, mode=$MODE)" >>"$LOG"; exit 1
fi

rsync -a --delete \
  --exclude='.git' --exclude='_raiola' --exclude='.well-known' --exclude='.htaccess' \
  --exclude='.user.ini' --exclude='php.ini' --exclude='google*.html' --exclude='BingSiteAuth.xml' \
  ./ "$TARGET/"
cp "_raiola/htaccess.$MODE" "$TARGET/.htaccess"
echo "$(date '+%F %T') OK $(git log -1 --format=%s) -> $TARGET ($MODE, $PAGES pages)" >>"$LOG"
