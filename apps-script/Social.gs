/**
 * INICIA — Social hub: one news row → every network. Same Apps Script project as Code.gs / Telegram.gs. Free.
 *
 * Source: tab «Noticias» of the website sheet. A row is posted once, when publicar = TRUE and its date is on or after
 * the hub start day (SOCIAL_FROM, set by socialSetup). Optional columns read if present: redes (comma list to limit
 * networks, e.g. "telegram,facebook"), hashtags.
 * Every attempt is logged in the tab «Publicaciones» (one row per news, one column per network: ok / error / —).
 *
 * Channels (each one switches on by itself when its Script property exists — nothing to change in code):
 *  - Telegram channel ............ TELEGRAM_TOKEN + TELEGRAM_CHANNEL (see Telegram.gs)
 *  - Bluesky ..................... BLUESKY_HANDLE + BLUESKY_APP_PASSWORD (bsky.app → Settings → App passwords)
 *  - Mastodon .................... MASTODON_URL (e.g. https://mastodon.social) + MASTODON_TOKEN (Preferences → Development)
 *  - Make.com webhook(s) ......... SOCIAL_WEBHOOKS = one or more URLs separated by spaces. One Make scenario
 *                                  (Webhook → Router) posts to Facebook Page, Instagram, LinkedIn Company Page, Threads,
 *                                  X, Pinterest… Any future network = one more route in Make, no code here.
 *  - Networks without an API (WhatsApp Channel, TikTok, YouTube community posts): a ready-to-paste text is sent to the
 *    team Telegram group (and by email) so publishing there takes one tap.
 * Run socialSetup() once (creates the 15-minute trigger). socialTest() posts nothing: it only shows what would be sent.
 */

const SOCIAL_LOG_COLUMNS = ['fecha_envio', 'id', 'titulo', 'telegram', 'bluesky', 'mastodon', 'webhook', 'manual', 'email'];

/** Adds UTM tags to our own links so Google Analytics shows which network brings visitors, donors and volunteers. */
function socialUtm_(url, network) {
  if (!/iniciafoundation\.org/.test(url)) return url;
  return url + (url.includes('?') ? '&' : '?') + `utm_source=${network}&utm_medium=social&utm_campaign=noticias`;
}

function socialProps_() { return PropertiesService.getScriptProperties(); }

function socialSetup() {
  const props = socialProps_();
  if (!props.getProperty('SOCIAL_FROM')) props.setProperty('SOCIAL_FROM', props.getProperty('TG_NEWS_FROM') || Utilities.formatDate(new Date(), 'Europe/Madrid', 'yyyy-MM-dd'));
  ScriptApp.getProjectTriggers().filter(t => ['socialPublish', 'tgPublishNews'].includes(t.getHandlerFunction())).forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('socialPublish').timeBased().everyMinutes(15).create();
  ensureSheet_(sheet_(), 'Publicaciones', SOCIAL_LOG_COLUMNS);
  // Optional columns in «Noticias»: hashtags and redes (limit a news item to some networks).
  const news = sheet_().getSheetByName('Noticias');
  if (news) { const head = news.getRange(1, 1, 1, news.getLastColumn()).getValues()[0]; ['hashtags', 'redes'].filter(c => !head.includes(c)).forEach(c => news.getRange(1, news.getLastColumn() + 1).setValue(c)); }
  return 'OK · publica noticias desde ' + props.getProperty('SOCIAL_FROM') + ' · redes activas: ' + socialActive_().join(', ');
}

function socialActive_() {
  const p = socialProps_();
  return [
    p.getProperty('TELEGRAM_TOKEN') && p.getProperty('TELEGRAM_CHANNEL') ? 'telegram' : '',
    p.getProperty('BLUESKY_HANDLE') && p.getProperty('BLUESKY_APP_PASSWORD') ? 'bluesky' : '',
    p.getProperty('MASTODON_URL') && p.getProperty('MASTODON_TOKEN') ? 'mastodon' : '',
    p.getProperty('SOCIAL_WEBHOOKS') ? 'webhook' : '',
    'manual',
    'email', // newsletter to accounts that accepted news (tab «Cuentas», column newsletter = sí)
  ].filter(Boolean);
}

/** News rows not yet posted, as plain objects ready for every network. */
function socialPending_() {
  const sheet = sheet_().getSheetByName('Noticias');
  if (!sheet || sheet.getLastRow() < 2) return [];
  const from = socialProps_().getProperty('SOCIAL_FROM') || '9999';
  const today = Utilities.formatDate(new Date(), 'Europe/Madrid', 'yyyy-MM-dd');
  const recent = Utilities.formatDate(new Date(Date.now() - 3 * 86400000), 'Europe/Madrid', 'yyyy-MM-dd');
  const log = sheet_().getSheetByName('Publicaciones');
  const done = log && log.getLastRow() > 1 ? log.getRange(2, 2, log.getLastRow() - 1, 1).getValues().map(r => String(r[0])) : [];
  const [headers, ...rows] = sheet.getDataRange().getValues();
  const get = (r, k) => { const i = headers.indexOf(k); return i < 0 ? '' : r[i]; };
  return rows.filter(r => get(r, 'publicar') === true && get(r, 'titulo')).map(r => {
    const raw = get(r, 'fecha');
    const dmy = String(raw || '').trim().match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/); // text dates are day-first («04/12/2026»)
    const fecha = raw instanceof Date ? Utilities.formatDate(raw, 'Europe/Madrid', 'yyyy-MM-dd') : dmy ? `${dmy[3]}-${dmy[2].padStart(2, '0')}-${dmy[1].padStart(2, '0')}` : String(raw || '');
    const titulo = String(get(r, 'titulo')).trim();
    const resumen = String(get(r, 'resumen') || '').trim() || String(get(r, 'texto') || '').trim().slice(0, 400);
    const enlace = String(get(r, 'enlace') || '').trim() || 'https://iniciafoundation.org/noticias';
    const tags = String(get(r, 'hashtags') || '#IniciaFoundation').trim();
    const short = (titulo + '\n\n' + resumen).slice(0, 300 - enlace.length - tags.length - 4).replace(/\s+\S*$/, '…');
    return {
      id: fecha + '|' + titulo.slice(0, 80), fecha, idioma: String(get(r, 'idioma') || 'es'), titulo, resumen, texto: String(get(r, 'texto') || ''),
      enlace, imagen: driveImage_(get(r, 'imagen')), proyecto: String(get(r, 'proyecto') || ''), hashtags: tags,
      redes: String(get(r, 'redes') || '').toLowerCase().split(/[,\s]+/).filter(Boolean),
      texto_corto: `${short}\n${enlace}\n${tags}`,
      texto_largo: `${titulo}\n\n${resumen}\n\n👉 ${enlace}\n\n${tags}`,
    };
  }).filter(n => n.fecha >= from && n.fecha <= today && n.fecha >= recent && !done.includes(n.id)); // future-dated news wait for their day; old ones are never posted late
}

/** Every 15 minutes (trigger from socialSetup / tgSetup). */
function socialPublish() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return;
  try {
    const items = socialPending_();
    if (!items.length) return;
    const log = sheet_().getSheetByName('Publicaciones') || ensureSheet_(sheet_(), 'Publicaciones', SOCIAL_LOG_COLUMNS);
    syncHeader_(log, SOCIAL_LOG_COLUMNS);
    const active = socialActive_();
    items.forEach(n => {
      const want = k => active.includes(k) && (!n.redes.length || n.redes.includes(k) || k === 'webhook' || k === 'manual');
      const run = (k, fn) => { if (!want(k)) return '—'; try { return fn() ? 'ok' : 'error'; } catch (e) { console.warn(k, e); return 'error: ' + String(e).slice(0, 80); } };
      log.appendRow([new Date(), n.id, n.titulo,
        run('telegram', () => socialTelegram_(n)), run('bluesky', () => socialBluesky_(n)), run('mastodon', () => socialMastodon_(n)),
        run('webhook', () => socialWebhook_(n)), run('manual', () => socialManual_(n)), run('email', () => socialNewsletter_(n))]);
    });
  } finally { lock.releaseLock(); }
}

function socialTelegram_(n) {
  const channel = socialProps_().getProperty('TELEGRAM_CHANNEL');
  const esc = v => String(v || '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const link = socialUtm_(n.enlace, 'telegram');
  const caption = `<b>${esc(n.titulo)}</b>\n\n${esc(n.resumen)}\n\n<a href="${esc(link)}">👉 ${n.enlace.includes('iniciafoundation.org') ? 'Leer más' : 'Más información'}</a>\n${esc(n.hashtags)}`;
  const res = n.imagen ? tgApi_('sendPhoto', { chat_id: channel, photo: n.imagen, caption: caption.slice(0, 1024), parse_mode: 'HTML' }) : tgApi_('sendMessage', { chat_id: channel, text: caption, parse_mode: 'HTML' });
  return res && res.ok;
}

function socialBluesky_(n) {
  const p = socialProps_();
  const session = JSON.parse(UrlFetchApp.fetch('https://bsky.social/xrpc/com.atproto.server.createSession', { method: 'post', contentType: 'application/json',
    payload: JSON.stringify({ identifier: p.getProperty('BLUESKY_HANDLE'), password: p.getProperty('BLUESKY_APP_PASSWORD') }) }).getContentText());
  const text = (n.titulo + '\n\n' + n.resumen).slice(0, 280).replace(/\s+\S*$/, '…');
  const record = { $type: 'app.bsky.feed.post', text, createdAt: new Date().toISOString(), langs: [n.idioma.slice(0, 2)],
    embed: { $type: 'app.bsky.embed.external', external: { uri: socialUtm_(n.enlace, 'bluesky'), title: n.titulo.slice(0, 200), description: n.resumen.slice(0, 300) } } };
  const res = UrlFetchApp.fetch('https://bsky.social/xrpc/com.atproto.repo.createRecord', { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + session.accessJwt }, payload: JSON.stringify({ repo: session.did, collection: 'app.bsky.feed.post', record }) });
  return res.getResponseCode() === 200;
}

function socialMastodon_(n) {
  const p = socialProps_();
  const res = UrlFetchApp.fetch(p.getProperty('MASTODON_URL').replace(/\/$/, '') + '/api/v1/statuses', { method: 'post', muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + p.getProperty('MASTODON_TOKEN') }, payload: { status: n.texto_largo.replace(n.enlace, socialUtm_(n.enlace, 'mastodon')).slice(0, 500), language: n.idioma.slice(0, 2) } });
  return res.getResponseCode() === 200;
}

/** Make.com / Zapier / n8n: receives the news as JSON and fans it out to Facebook, Instagram, LinkedIn and any future network. */
function socialWebhook_(n) {
  const urls = String(socialProps_().getProperty('SOCIAL_WEBHOOKS') || '').split(/\s+/).filter(u => /^https:\/\//.test(u));
  let ok = urls.length > 0;
  urls.forEach(url => { const res = UrlFetchApp.fetch(url, { method: 'post', contentType: 'application/json', payload: JSON.stringify(Object.assign({}, n, { enlaces: { facebook: socialUtm_(n.enlace, 'facebook'), instagram: socialUtm_(n.enlace, 'instagram'), linkedin: socialUtm_(n.enlace, 'linkedin'), threads: socialUtm_(n.enlace, 'threads'), x: socialUtm_(n.enlace, 'x') } })), muteHttpExceptions: true }); ok = ok && res.getResponseCode() < 300; });
  return ok;
}

/** Networks without a public API: ready-to-paste text for the team (Telegram group + email). */
function socialManual_(n) {
  const text = `📣 Para publicar a mano (Canal de WhatsApp, TikTok, comunidad de YouTube):\n\n${n.texto_largo.replace(n.enlace, socialUtm_(n.enlace, 'whatsapp'))}${n.imagen ? '\n\nImagen: ' + n.imagen : ''}`;
  tgTeam_(text);
  MailApp.sendEmail({ to: CONFIG.NOTIFY_EMAIL, subject: `Noticia lista para redes sin API · ${n.titulo.slice(0, 60)}`, body: text, name: 'Web INICIA' });
  return true;
}

/** E-mail to everyone who accepted news in their Inicia account (consent recorded on our server; can be withdrawn in /cuenta).
 *  Sent in blind copy, 40 per message, within the daily Workspace quota. */
function socialNewsletter_(n) {
  const acc = sheet_().getSheetByName('Cuentas');
  if (!acc || acc.getLastRow() < 2) return true;
  const head = acc.getRange(1, 1, 1, acc.getLastColumn()).getValues()[0];
  const to = acc.getRange(2, 1, acc.getLastRow() - 1, head.length).getValues()
    .filter(r => r[head.indexOf('newsletter')] === 'sí' && !/borrad|baja/.test(String(r[head.indexOf('estado')])) && r[head.indexOf('email')])
    .map(r => String(r[head.indexOf('email')]));
  if (!to.length) return true;
  if (MailApp.getRemainingDailyQuota() < to.length + 50) throw new Error('cuota diaria de correo insuficiente');
  const link = socialUtm_(n.enlace, 'newsletter');
  const body = `${n.titulo}\n\n${n.resumen}\n\n👉 ${link}\n\n—\nRecibes este correo porque aceptaste las noticias de Inicia Foundation en tu cuenta. Puedes darte de baja en cualquier momento en ${CONFIG.SITE_URL}/cuenta`;
  for (let k = 0; k < to.length; k += 40) MailApp.sendEmail({ to: CONFIG.NOTIFY_EMAIL, bcc: to.slice(k, k + 40).join(','), subject: n.titulo.slice(0, 120), body, name: CONFIG.ORG_NAME, replyTo: 'info@iniciafoundation.org' });
  return true;
}

/** Dry run: lists pending news and what each active network would receive. Posts nothing. */
function socialTest() {
  const items = socialPending_();
  console.log('Redes activas: ' + socialActive_().join(', '));
  items.forEach(n => console.log(JSON.stringify({ id: n.id, texto_corto: n.texto_corto, imagen: n.imagen, redes: n.redes }, null, 1)));
  return items.length + ' noticias pendientes';
}
