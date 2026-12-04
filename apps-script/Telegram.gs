/**
 * INICIA — Telegram (channel + bot), part of the same Apps Script project as Code.gs. Free, no server.
 *
 * One-time setup (the President does steps 1–3 himself; tokens are secrets and are never typed by Claude):
 *  1. Telegram → @BotFather → /newbot → name «Inicia Foundation», username e.g. IniciaFoundationBot → copy the token.
 *  2. Create the public channel (e.g. @iniciafoundation) and the private team group; add the bot as administrator of both.
 *  3. Apps Script → Project Settings → Script properties: TELEGRAM_TOKEN = <token>, TELEGRAM_CHANNEL = @iniciafoundation.
 *  4. Write any message in the team group, then run tgSetup() once: it finds the team group, stores TELEGRAM_TEAM_CHAT,
 *     sets the bot menu and creates the triggers (bot every minute, news every 15 minutes).
 *  5. In the sheet tab «Ajustes»: social_telegram = https://t.me/iniciafoundation (and telegram_grupo_<slug> per project).
 *
 * What it does:
 *  - Publishes to the channel every news item of the tab «Noticias» with publicar = TRUE dated from the setup day on
 *    (one source → website + Telegram; Buffer covers FB/IG/LinkedIn).
 *  - Bot menu in ES / EN / UK / RU: projects, join, donate, agreements, ask a question.
 *  - Any free text written to the bot reaches the team group; replying to that message in the group answers the person.
 *  - Every web form (volunteering, donations, signed agreements…) is copied to the team group (see notifyTeam_ in Code.gs).
 * Uses polling (getUpdates) instead of a webhook: Apps Script web apps answer webhooks with a redirect, which makes
 * Telegram resend updates; polling avoids duplicates.
 */

const TG_SITE = 'https://iniciafoundation.org';
const TG_TEXT = {
  es: { hello: '¡Hola! Somos Inicia Foundation. ¿En qué te ayudamos?', projects: '🌱 Proyectos', join: '🤝 Participar', donate: '💛 Donar', agreements: '📝 Convenios para entidades', ask: '💬 Hacer una pregunta', askText: 'Escribe tu pregunta en un mensaje y el equipo te responderá aquí.', got: 'Gracias, lo hemos recibido. Te responderemos aquí.', lang: '🌐 Idioma' },
  en: { hello: 'Hi! We are Inicia Foundation. How can we help?', projects: '🌱 Projects', join: '🤝 Get involved', donate: '💛 Donate', agreements: '📝 Agreements for organisations', ask: '💬 Ask a question', askText: 'Write your question in a message and the team will answer here.', got: 'Thank you, we have received it. We will answer here.', lang: '🌐 Language' },
  uk: { hello: 'Вітаємо! Ми — Inicia Foundation. Чим допомогти?', projects: '🌱 Проєкти', join: '🤝 Долучитися', donate: '💛 Підтримати', agreements: '📝 Угоди для організацій', ask: '💬 Поставити питання', askText: 'Напишіть питання одним повідомленням — команда відповість тут.', got: 'Дякуємо, ми отримали ваше повідомлення. Відповімо тут.', lang: '🌐 Мова' },
  ru: { hello: 'Здравствуйте! Мы — Inicia Foundation. Чем помочь?', projects: '🌱 Проекты', join: '🤝 Участвовать', donate: '💛 Поддержать', agreements: '📝 Соглашения для организаций', ask: '💬 Задать вопрос', askText: 'Напишите вопрос одним сообщением — команда ответит здесь.', got: 'Спасибо, мы получили сообщение. Ответим здесь.', lang: '🌐 Язык' },
};
/** Site link in the person's language (the site reads ?lang=). */
function tgUrl_(path, lang, extra) { return `${TG_SITE}${path}?lang=${lang}${extra ? '&' + extra : ''}`; }

function tgProps_() { return PropertiesService.getScriptProperties(); }
function tgToken_() { return tgProps_().getProperty('TELEGRAM_TOKEN') || ''; }

function tgApi_(method, payload) {
  const token = tgToken_();
  if (!token) return null;
  const res = UrlFetchApp.fetch(`https://api.telegram.org/bot${token}/${method}`, { method: 'post', contentType: 'application/json', payload: JSON.stringify(payload || {}), muteHttpExceptions: true });
  const body = JSON.parse(res.getContentText() || '{}');
  if (!body.ok) console.warn(method, res.getContentText().slice(0, 300));
  return body;
}

/** Message to the private team group; silent no-op until the bot is configured. */
function tgTeam_(text) {
  const chat = tgProps_().getProperty('TELEGRAM_TEAM_CHAT');
  if (!chat || !tgToken_()) return;
  try { tgApi_('sendMessage', { chat_id: chat, text: String(text).slice(0, 4000), disable_web_page_preview: true }); } catch (e) { console.warn(e); }
}

function tgSetup() {
  const props = tgProps_();
  if (!tgToken_()) throw new Error('Falta TELEGRAM_TOKEN en las propiedades del script.');
  tgApi_('deleteWebhook', {});
  if (!props.getProperty('TELEGRAM_TEAM_CHAT')) {
    const updates = (tgApi_('getUpdates', { timeout: 0 }) || {}).result || [];
    const group = updates.map(u => (u.message || u.my_chat_member || {}).chat).filter(c => c && (c.type === 'group' || c.type === 'supergroup')).pop();
    if (group) props.setProperty('TELEGRAM_TEAM_CHAT', String(group.id));
  }
  if (!props.getProperty('TG_NEWS_FROM')) props.setProperty('TG_NEWS_FROM', Utilities.formatDate(new Date(), 'Europe/Madrid', 'yyyy-MM-dd'));
  Object.keys(TG_TEXT).forEach(lang => tgApi_('setMyCommands', { language_code: lang === 'es' ? '' : lang, commands: [
    { command: 'start', description: TG_TEXT[lang].hello.slice(0, 60) }, { command: 'proyectos', description: TG_TEXT[lang].projects }, { command: 'donar', description: TG_TEXT[lang].donate }, { command: 'pregunta', description: TG_TEXT[lang].ask }] }));
  ScriptApp.getProjectTriggers().filter(t => ['tgPoll', 'tgPublishNews'].includes(t.getHandlerFunction())).forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('tgPoll').timeBased().everyMinutes(1).create();
  ScriptApp.newTrigger('tgPublishNews').timeBased().everyMinutes(15).create();
  tgTeam_('✅ Bot de Inicia Foundation conectado a este grupo: aquí llegarán las solicitudes de la web y las preguntas del bot. Para contestar a una persona, responde a su mensaje.');
  return 'OK · grupo del equipo: ' + (props.getProperty('TELEGRAM_TEAM_CHAT') || 'no encontrado: escribe un mensaje en el grupo y vuelve a ejecutar tgSetup()');
}

function tgLang_(code) { const c = String(code || '').slice(0, 2); return TG_TEXT[c] ? c : (c === 'be' || c === 'kk' ? 'ru' : 'es'); }

function tgMenu_(chatId, lang) {
  const t = TG_TEXT[lang];
  tgApi_('sendMessage', { chat_id: chatId, text: t.hello, reply_markup: { inline_keyboard: [
    [{ text: t.projects, url: tgUrl_('/proyectos', lang) }, { text: t.join, url: tgUrl_('/contacto', lang, 'tipo=voluntariado&origen=telegram') }],
    [{ text: t.donate, url: tgUrl_('/donar', lang, 'origen=telegram') }, { text: t.agreements, url: tgUrl_('/convenios', lang) }],
    [{ text: t.ask, callback_data: `ask:${lang}` }, { text: t.lang, callback_data: 'lang' }]] } });
}

/** Runs every minute: answers the bot and relays questions/answers between people and the team group. */
function tgPoll() {
  if (!tgToken_()) return;
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return;
  try {
    const props = tgProps_();
    const team = props.getProperty('TELEGRAM_TEAM_CHAT');
    const offset = Number(props.getProperty('TG_OFFSET') || 0);
    const updates = (tgApi_('getUpdates', { offset, timeout: 0, allowed_updates: ['message', 'callback_query'] }) || {}).result || [];
    updates.forEach(u => {
      props.setProperty('TG_OFFSET', String(u.update_id + 1));
      if (u.callback_query) {
        const q = u.callback_query, chatId = q.message.chat.id;
        tgApi_('answerCallbackQuery', { callback_query_id: q.id });
        if (q.data === 'lang') tgApi_('sendMessage', { chat_id: chatId, text: '🌐', reply_markup: { inline_keyboard: [Object.keys(TG_TEXT).map(l => ({ text: l.toUpperCase(), callback_data: `menu:${l}` }))] } });
        else if (q.data.startsWith('menu:')) tgMenu_(chatId, tgLang_(q.data.slice(5)));
        else if (q.data.startsWith('ask:')) tgApi_('sendMessage', { chat_id: chatId, text: TG_TEXT[tgLang_(q.data.slice(4))].askText });
        return;
      }
      const m = u.message;
      if (!m || !m.chat) return;
      const chatId = String(m.chat.id), text = String(m.text || m.caption || '').trim();
      // Team group: a reply to a relayed message goes back to that person.
      if (team && chatId === team) {
        const tag = m.reply_to_message && String(m.reply_to_message.text || '').match(/#u(-?\d+)/);
        if (tag && text) tgApi_('sendMessage', { chat_id: tag[1], text });
        return;
      }
      if (m.chat.type !== 'private') return;
      const lang = tgLang_(m.from && m.from.language_code);
      if (!text || /^\/(start|menu|proyectos|donar)\b/.test(text)) {
        if (/^\/proyectos/.test(text)) tgApi_('sendMessage', { chat_id: chatId, text: tgUrl_('/proyectos', lang) });
        else if (/^\/donar/.test(text)) tgApi_('sendMessage', { chat_id: chatId, text: tgUrl_('/donar', lang, 'origen=telegram') });
        else tgMenu_(chatId, lang);
        return;
      }
      if (/^\/pregunta/.test(text)) { tgApi_('sendMessage', { chat_id: chatId, text: TG_TEXT[lang].askText }); return; }
      const who = [m.from.first_name, m.from.last_name].filter(Boolean).join(' ') + (m.from.username ? ` @${m.from.username}` : '');
      tgTeam_(`💬 Pregunta por Telegram · ${who} · ${lang.toUpperCase()} #u${chatId}\n\n${text}\n\n↩️ Responde a este mensaje para contestar.`);
      tgApi_('sendMessage', { chat_id: chatId, text: TG_TEXT[lang].got });
    });
  } finally { lock.releaseLock(); }
}

/** Runs every 15 minutes: posts new published news (tab «Noticias») to the channel, once each. */
function tgPublishNews() {
  const props = tgProps_(), channel = props.getProperty('TELEGRAM_CHANNEL');
  if (!channel || !tgToken_()) return;
  const sheet = sheet_().getSheetByName('Noticias');
  if (!sheet || sheet.getLastRow() < 2) return;
  const from = props.getProperty('TG_NEWS_FROM') || '9999';
  const sent = JSON.parse(props.getProperty('TG_NEWS_SENT') || '[]');
  const [headers, ...rows] = sheet.getDataRange().getValues();
  const col = name => headers.indexOf(name);
  const esc = v => String(v || '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  rows.forEach(r => {
    if (r[col('publicar')] !== true || !r[col('titulo')]) return;
    const date = r[col('fecha')] instanceof Date ? Utilities.formatDate(r[col('fecha')], 'Europe/Madrid', 'yyyy-MM-dd') : String(r[col('fecha')] || '');
    const id = date + '|' + String(r[col('titulo')]).slice(0, 80);
    if (date < from || sent.includes(id)) return;
    const link = String(r[col('enlace')] || '') || `${TG_SITE}/noticias`;
    const caption = `<b>${esc(r[col('titulo')])}</b>\n\n${esc(r[col('resumen')] || String(r[col('texto')] || '').slice(0, 600))}\n\n<a href="${esc(link)}">${link.includes('iniciafoundation.org') ? 'Leer más' : 'Más información'}</a>`;
    const image = driveImage_(r[col('imagen')]);
    const ok = image ? tgApi_('sendPhoto', { chat_id: channel, photo: image, caption: caption.slice(0, 1024), parse_mode: 'HTML' }) : tgApi_('sendMessage', { chat_id: channel, text: caption, parse_mode: 'HTML' });
    if (ok && ok.ok) sent.push(id);
  });
  props.setProperty('TG_NEWS_SENT', JSON.stringify(sent.slice(-300)));
}
