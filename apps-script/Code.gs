/**
 * INICIA Foundation — website backend on Google Apps Script.
 *
 * - doPost: receives requests from the website forms, saves them in the Google Sheet
 *   (one tab per request type), emails the team and sends an automatic reply.
 * - doGet?action=content: returns the published news, fundraising goals and events
 *   that the website shows.
 *
 * Setup: see apps-script/README.md. Run setup() once, then deploy as a web app.
 */

const CONFIG = {
  NOTIFY_EMAIL: 'direccion@iniciafoundation.org',
  ORG_NAME: 'Inicia Foundation',
  SITE_URL: 'https://iniciafoundation.org',
  WHATSAPP: '+34 624 865 051',
  CACHE_SECONDS: 300,
  MAX_PER_EMAIL_10_MIN: 5,
  /** «We will study your request» confirmations go out this many minutes after the form (feels personal, not robotic). 0 = immediately. */
  REPLY_DELAY_MIN: 15,
  /** One address per direction (Google Groups of the domain, decided 15.12.2026). Each request also goes to its direction's
   *  address, so every area has its own mailbox; the President (NOTIFY_EMAIL) keeps receiving everything.
   *  All these mailboxes exist in Workspace (checked 15.12.2026); archivo@ keeps its copy of all domain mail. */
  DIRECTIONS_ON: true,
  DIRECTIONS: {
    voluntariado: 'voluntarios@iniciafoundation.org',
    organizacion: 'partnerships@iniciafoundation.org',
    donar: 'fundraising@iniciafoundation.org',
    ayuda: 'ayuda@iniciafoundation.org',
    aprender: 'projects@iniciafoundation.org',
    ensenar: 'projects@iniciafoundation.org',
    colabora_lab: 'projects@iniciafoundation.org',
    economia: 'projects@iniciafoundation.org',
    idea: 'projects@iniciafoundation.org',
    // Courses for young people in Castilla y León: their own mailboxes, separate from volunteers (copy to direccion@ is automatic).
    cursos_cyl: 'cursos@iniciafoundation.org',
    cursos_cyl_docente: 'docentes@iniciafoundation.org',
    otro: 'contacto@iniciafoundation.org',
  },
  /** SEPA Core direct debit for membership fees. */
  SEPA: {
    CREDITOR_ID: 'ES82000G05426242',
    CREDITOR_NAME: 'ASOCIACION INICIA FOUNDATION',
    CREDITOR_NAME_DISPLAY: 'ASOCIACIÓN INICIA FOUNDATION',
    CREDITOR_ADDRESS: 'Av. Manuel Llaneza 68, 33208 Gijón (Asturias), España',
    CREDITOR_IBAN: 'ES5030070100142159381827',
    CREDITOR_BIC: '', // confirm with the bank (e.g. BCOEESMM070) and write it here; optional in SEPA files
    FOLDER_NAME: 'INICIA — Socios SEPA (confidencial)',
    SHEET_NAME: 'INICIA — Socios SEPA (confidencial)',
  },
};

const COMMON_START = ['fecha', 'referencia', 'estado', 'responsable', 'notas', 'nombre', 'email', 'telefono', 'canal', 'ciudad', 'idioma', 'proyecto'];
const COMMON_END = ['pagina'];
/** Added later: kept at the end so existing rows stay aligned. */
const EXTRA_END = ['zona', 'plan', 'entidad', 'pago', 'mandato', 'ola', 'consentimiento', 'red', 'visibilidad', 'proyectos_interes'];

const REQUEST_TABS = {
  ayuda: { tab: 'Ayuda', fields: ['necesidad', 'personas', 'urgente', 'mensaje'] },
  voluntariado: { tab: 'Voluntariado', fields: ['areas', 'disponibilidad', 'modalidad', 'idiomas_habla', 'mayor_18', 'mensaje'] },
  organizacion: { tab: 'Organizaciones', fields: ['entidad', 'tipo_entidad', 'web', 'cargo', 'colaboracion', 'mensaje'] },
  donar: { tab: 'Donaciones y socios', fields: ['modo', 'que_dona', 'descripcion', 'entrega', 'cuota', 'cuota_otra', 'periodicidad'] },
  otro: { tab: 'Otras consultas', fields: ['tema', 'mensaje'] },
  // Programme forms (Spanish only). The tab is created automatically on the first request.
  aprender: { tab: 'Lab - Aprender', fields: ['situacion', 'dedicacion', 'habilidades', 'crecer', 'espera', 'formato', 'como_conocio', 'propuesta', 'mayor_18', 'novedades'], program: true },
  ensenar: { tab: 'Lab - Enseñar', fields: ['profesion', 'areas', 'experiencia', 'ensenaria', 'colaboracion', 'tiempo', 'formato', 'web', 'propuesta', 'mayor_18', 'novedades'], program: true },
  colabora_lab: { tab: 'Lab - Colaborar', fields: ['tipo_entidad', 'entidad', 'cargo', 'colaboracion', 'sector', 'mensaje', 'novedades'], program: true },
  economia: { tab: 'Economía social', fields: ['iniciativa', 'participacion', 'experiencia', 'propuesta', 'novedades'], program: true },
  idea: { tab: 'Ideas', fields: ['idea', 'tipo_idea', 'participar', 'novedades'], program: true },
  cursos_cyl: { tab: 'Cursos CyL - Participantes', fields: ['curso', 'aprender', 'edad', 'empadronado', 'garantia', 'situacion', 'estudios', 'equipo', 'horario', 'grupo', 'como_conocio', 'novedades'], program: true },
  cursos_cyl_docente: { tab: 'Cursos CyL - Formadores', fields: ['curso', 'perfil', 'nivel', 'titulacion', 'experiencia', 'disponibilidad', 'colaboracion', 'modalidad', 'como_conocio', 'novedades'], program: true },
};

/** Personal share links ("Tu ola"): one row per code, no personal data. */
const OLA_TAB = 'Ola';
const OLA_COLUMNS = ['codigo', 'visitas', 'unidos', 'creado', 'ultima_visita'];

const CONTENT_TABS = {
  Noticias: ['publicar', 'fecha', 'idioma', 'titulo', 'resumen', 'texto', 'imagen', 'enlace', 'proyecto', 'hashtags', 'redes'],
  Recaudacion: ['activo', 'proyecto', 'objetivo', 'recaudado', 'donantes', 'nota_es', 'nota_en', 'nota_ru', 'nota_uk'],
  Eventos: ['publicar', 'fecha', 'hora', 'idioma', 'titulo', 'lugar', 'enlace'],
  Asistente: ['publicar', 'idioma', 'pregunta', 'palabras_clave', 'respuesta', 'enlace'],
  /** «Oportunidades» in the personal area (Mi espacio): tasks, events and roles where people can help. «avisado» is filled by the script. */
  Oportunidades: ['publicar', 'fecha', 'titulo', 'descripcion', 'area', 'lugar', 'modalidad', 'idioma', 'enlace', 'avisado'],
};

/** Site settings editable without republishing the website (tab "Ajustes": clave | valor | nota). */
const SETTINGS = [
  ['social_facebook', 'https://www.facebook.com/iniciafoundation/', 'Enlace a la página de Facebook'],
  ['social_instagram', 'https://www.instagram.com/inicia_found', 'Enlace a Instagram'],
  ['social_linkedin', 'https://www.linkedin.com/in/iniciafoundation', 'Enlace a LinkedIn'],
  ['social_youtube', 'https://www.youtube.com/@IniciaFoundation', 'Enlace al canal de YouTube'],
  ['social_tiktok', '', 'Enlace a TikTok'],
  ['social_x', '', 'Enlace a X (Twitter)'],
  ['social_telegram', '', 'Enlace al canal de Telegram'],
  ['social_whatsapp_canal', '', 'Enlace al canal de WhatsApp'],
  ['whatsapp_comunidad_invitacion', 'https://chat.whatsapp.com/FSywocpGp400svrQFtCrbu', 'Comunidad de WhatsApp «IF»: avisos generales. No se muestra en los formularios.'],
  ['whatsapp_candidatos_voluntariado', '', 'Grupo PREVIO para nuevas candidaturas de voluntariado (no el grupo de voluntarios confirmados). Se muestra tras enviar el formulario de voluntariado. Vacío = no se muestra.'],
  ['whatsapp_socios', '', 'Espacio de WhatsApp de socios. Se muestra tras enviar el formulario de socio.'],
  ['whatsapp_cursos_cyl', '', 'Grupo de participantes de los cursos de Castilla y León. Se muestra tras enviar el formulario de participante.'],
  ['whatsapp_cursos_cyl_docente', '', 'Grupo de docentes de los cursos de Castilla y León. Se muestra tras enviar el formulario de docente.'],
  ['whatsapp_aprender', '', 'Grupo de participantes del Laboratorio (formulario «aprender»).'],
  ['whatsapp_ensenar', '', 'Grupo de mentores/formadores del Laboratorio (formulario «enseñar»).'],
  ['whatsapp_colabora_lab', '', 'Grupo de colaboradores del Laboratorio.'],
  ['whatsapp_economia', '', 'Grupo de economía social.'],
  ['whatsapp_idea', '', 'Grupo de «Tu idea».'],
  ['social_threads', '', 'Enlace a Threads'],
  ['social_bluesky', '', 'Enlace a Bluesky'],
  ['pago_bizum_codigo', '', 'Código Bizum ONG (5 cifras) que da el banco'],
  ['pago_tarjeta_enlace', '', 'Enlace de pago con tarjeta / Apple Pay / Google Pay (p. ej. Stripe Payment Link o TPV del banco)'],
  ['pago_paypal_enlace', '', 'Enlace de PayPal (p. ej. https://www.paypal.com/donate/?hosted_button_id=...)'],
  ['pago_teaming_enlace', '', 'Enlace al grupo de Teaming (1 €/mes)'],
  ['pago_otro_nombre', '', 'Nombre de otra plataforma de donación (p. ej. migranodearena)'],
  ['pago_otro_enlace', '', 'Enlace de esa plataforma'],
  ['video_inicio_youtube', '', 'Enlace a un vídeo de YouTube para la página de inicio'],
  ['analitica_ga4', '', 'ID de Google Analytics 4 (G-XXXXXXX)'],
  ['google_ads_conversion', '', 'ID de conversión de Google Ads (AW-XXXXXXX/etiqueta)'],
  ['aviso_banner', '', 'Texto corto para una franja de aviso arriba (vacío = sin franja)'],
  ['contador_mostrar', 'no', 'si = mostrar el contador de comunidad (socios, voluntarios, mentores, participantes) en «Sé nuestro altavoz». Cuenta las filas de las solicitudes, excepto las marcadas «Descartada».'],
  ['impacto_mostrar', 'no', 'si = mostrar en «Donar» los ejemplos «qué hace tu aportación» (filas impacto_1 a impacto_6). Usar solo cifras reales.'],
  ['impacto_1', '', 'Formato: importe|texto. Ejemplo: 10|una cesta básica de alimentos para una familia'],
  ['impacto_2', '', 'Importe|texto'],
  ['impacto_3', '', 'Importe|texto'],
  ['impacto_4', '', 'Importe|texto'],
  ['impacto_5', '', 'Importe|texto'],
  ['impacto_6', '', 'Importe|texto'],
];

const TYPE_NAMES = { ayuda: 'Necesita ayuda', voluntariado: 'Voluntariado', organizacion: 'Organización', donar: 'Apoyo / donación', otro: 'Otra consulta',
  aprender: 'Laboratorio · Quiero aprender', ensenar: 'Laboratorio · Quiero enseñar', colabora_lab: 'Laboratorio · Quiero colaborar', economia: 'Economía social', idea: 'Idea / propuesta',
  cursos_cyl: 'Cursos CyL · Participante', cursos_cyl_docente: 'Cursos CyL · Formador/a' };

/** Reply for the programme forms: no promised deadline, and an open invitation to send ideas. */
const PROGRAM_REPLY = {
  subject: 'Hemos recibido tu solicitud',
  body: (name, ref) => `Hola ${name}:\n\nGracias por tu interés en Inicia Foundation. Hemos recibido tu solicitud con la referencia ${ref}.\n\nNuestro equipo la estudiará y te escribiremos cuando encaje con alguna actividad o necesidad del programa.\n\nSi tienes propuestas para que el proyecto avance y llegue a más personas, o quieres añadir información, responde a este correo: todas las ideas son bienvenidas.\n\nUn saludo,\n${CONFIG.ORG_NAME}\n${CONFIG.SITE_URL}`,
};

/** Replies for the Castilla y León courses (participants and trainers). */
const COURSES_REPLY = {
  cursos_cyl: { subject: 'Hemos recibido tu solicitud', body: (name, ref) => `Hola ${name}:\n\nGracias por apuntarte a los cursos gratuitos de competencias digitales de Inicia Foundation. Hemos recibido tu solicitud con la referencia ${ref}.\n\nCuando se forme el grupo de tu curso te escribiremos con las fechas y el lugar.\n\nSi quieres añadir algo o traer a otras personas, responde a este correo.\n\nUn saludo,\n${CONFIG.ORG_NAME}\n${CONFIG.SITE_URL}` },
  cursos_cyl_docente: { subject: 'Hemos recibido tu candidatura', body: (name, ref) => `Hola ${name}:\n\nGracias por querer enseñar en los cursos de competencias digitales de Inicia Foundation. Hemos recibido tu candidatura con la referencia ${ref}.\n\nTe escribiremos para conocernos y contarte los siguientes pasos. Si lo tienes a mano, puedes responder a este correo adjuntando tu currículum.\n\nUn saludo,\n${CONFIG.ORG_NAME}\n${CONFIG.SITE_URL}` },
};

const AUTOREPLY = {
  es: { subject: 'Hemos recibido tu solicitud', body: (name, ref) => `Hola ${name}:\n\nGracias por escribir a ${CONFIG.ORG_NAME}. Hemos recibido tu solicitud con la referencia ${ref}.\n\nLa revisaremos y te responderemos por el medio que has elegido. Si es urgente, escríbenos por WhatsApp al ${CONFIG.WHATSAPP}.\n\nUn saludo,\n${CONFIG.ORG_NAME}\n${CONFIG.SITE_URL}` },
  en: { subject: 'We have received your request', body: (name, ref) => `Hello ${name},\n\nThank you for contacting ${CONFIG.ORG_NAME}. We have received your request, reference ${ref}.\n\nWe will review it and reply through the channel you chose. If it is urgent, write to us on WhatsApp at ${CONFIG.WHATSAPP}.\n\nKind regards,\n${CONFIG.ORG_NAME}\n${CONFIG.SITE_URL}` },
  ru: { subject: 'Мы получили вашу заявку', body: (name, ref) => `Здравствуйте, ${name}!\n\nСпасибо, что написали в ${CONFIG.ORG_NAME}. Мы получили вашу заявку, номер ${ref}.\n\nМы рассмотрим её и ответим удобным для вас способом. Если вопрос срочный, напишите нам в WhatsApp: ${CONFIG.WHATSAPP}.\n\nС уважением,\n${CONFIG.ORG_NAME}\n${CONFIG.SITE_URL}` },
  uk: { subject: 'Ми отримали вашу заявку', body: (name, ref) => `Вітаємо, ${name}!\n\nДякуємо, що написали до ${CONFIG.ORG_NAME}. Ми отримали вашу заявку, номер ${ref}.\n\nМи розглянемо її та відповімо зручним для вас способом. Якщо питання термінове, напишіть нам у WhatsApp: ${CONFIG.WHATSAPP}.\n\nЗ повагою,\n${CONFIG.ORG_NAME}\n${CONFIG.SITE_URL}` },
  ast: { subject: 'Recibimos la to solicitú', body: (name, ref) => `Hola ${name}:\n\nGracies por escribir a ${CONFIG.ORG_NAME}. Recibimos la to solicitú cola referencia ${ref}.\n\nVamos revisala y contestate pela vía qu'escoyisti. Si ye urxente, escríbinos per WhatsApp al ${CONFIG.WHATSAPP}.\n\nUn saludu,\n${CONFIG.ORG_NAME}\n${CONFIG.SITE_URL}` },
};

/* ---------- Setup ---------- */

function setup() {
  const props = PropertiesService.getScriptProperties();
  let ss;
  const existing = props.getProperty('SHEET_ID');
  if (existing) ss = SpreadsheetApp.openById(existing);
  else {
    ss = SpreadsheetApp.create('INICIA — Web: solicitudes y contenido');
    props.setProperty('SHEET_ID', ss.getId());
  }
  const status = SpreadsheetApp.newDataValidation().requireValueInList(['Nueva', 'En curso', 'Cerrada'], true).build();

  Object.keys(REQUEST_TABS).forEach(key => {
    const conf = REQUEST_TABS[key];
    const sheet = ensureSheet_(ss, conf.tab, unique_(COMMON_START.concat(conf.fields, COMMON_END, EXTRA_END)));
    sheet.getRange(2, 3, sheet.getMaxRows() - 1, 1).setDataValidation(status);
  });
  Object.keys(CONTENT_TABS).forEach(tab => {
    const sheet = ensureSheet_(ss, tab, CONTENT_TABS[tab]);
    sheet.getRange(2, 1, sheet.getMaxRows() - 1, 1).insertCheckboxes();
  });
  const settings = ensureSheet_(ss, 'Ajustes', ['clave', 'valor', 'nota']);
  if (settings.getLastRow() === 1) settings.getRange(2, 1, SETTINGS.length, 3).setValues(SETTINGS);
  else {
    // Settings added in later versions are appended; existing values are never touched.
    const known = settings.getRange(2, 1, settings.getLastRow() - 1, 1).getValues().map(r => String(r[0]).trim());
    const missing = SETTINGS.filter(row => known.indexOf(row[0]) === -1);
    if (missing.length) settings.getRange(settings.getLastRow() + 1, 1, missing.length, 3).setValues(missing);
  }
  ensureSheet_(ss, OLA_TAB, OLA_COLUMNS);
  settings.setColumnWidth(1, 200); settings.setColumnWidth(2, 380); settings.setColumnWidth(3, 420);
  const news = ss.getSheetByName('Noticias');
  if (news.getLastRow() === 1) news.appendRow([false, new Date(), 'es', 'Ejemplo: título de la noticia', 'Resumen de una o dos frases.', 'Texto completo (opcional).', '', '', '']);
  const first = ss.getSheets()[0];
  if (first.getName() === 'Hoja 1' || first.getName() === 'Sheet1') ss.deleteSheet(first);

  Logger.log('Hoja lista: ' + ss.getUrl());
  return ss.getUrl();
}

function ensureSheet_(ss, name, headers) {
  const sheet = ss.getSheetByName(name) || ss.insertSheet(name);
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold').setBackground('#0B1E3A').setFontColor('#F0D893');
  sheet.setFrozenRows(1);
  return sheet;
}

/** Adds any new column titles (e.g. zona, plan) to an existing tab without touching the data. */
function syncHeader_(sheet, columns) {
  const current = sheet.getRange(1, 1, 1, columns.length).getValues()[0];
  if (current.join('|') !== columns.join('|')) {
    sheet.getRange(1, 1, 1, columns.length).setValues([columns]).setFontWeight('bold').setBackground('#0B1E3A').setFontColor('#F0D893');
  }
}

function unique_(list) { return list.filter((item, i) => list.indexOf(item) === i); }

function sheet_() {
  const id = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  if (!id) throw new Error('Run setup() first');
  return SpreadsheetApp.openById(id);
}

/* ---------- Requests from the website ---------- */

function doPost(e) {
  try { sendDueReplies(); } catch (err) { console.error('sendDueReplies: ' + err); } // safety net, never blocks a request
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (data.website) return json_({ ok: true }); // honeypot
    const conf = REQUEST_TABS[data.tipo];
    if (!conf) return json_({ ok: false, error: 'tipo' });
    const email = String(data.email || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !String(data.nombre || '').trim()) return json_({ ok: false, error: 'contacto' });

    const cache = CacheService.getScriptCache();
    const key = 'rate_' + email.toLowerCase();
    const count = Number(cache.get(key) || 0);
    if (count >= CONFIG.MAX_PER_EMAIL_10_MIN) return json_({ ok: false, error: 'rate' });
    cache.put(key, String(count + 1), 600);

    const ref = clean_(data.referencia) || ('INI-' + Date.now());
    const values = Object.assign({}, data, { fecha: new Date(), referencia: ref, estado: 'Nueva', responsable: '', notas: '' });

    // Membership paid by SEPA direct debit: signed mandate (PDF) in the confidential sheet and folder.
    let mandate = null;
    if (data.tipo === 'donar' && data.modo === 'socio' && data.pago === 'sepa') {
      const problem = sepaProblem_(data);
      if (problem) return json_({ ok: false, error: problem });
      mandate = saveSepaMandate_(data, ref);
      values.mandato = mandate.ref;
    }
    // Partnership agreement signed online at /convenios: PDF in the agreements folder + register sheet.
    let convenio = null;
    if (data.tipo === 'organizacion' && data.convenio === 'si') {
      const problem = convenioProblem_(data);
      if (problem) return json_({ ok: false, error: problem });
      convenio = saveConvenio_(data, ref);
      values.mensaje = [clean_(data.mensaje), `Convenio ${convenio.ref}: ${convenio.pdfUrl}`].filter(Boolean).join('\n');
    }
    const columns = unique_(COMMON_START.concat(conf.fields, COMMON_END, EXTRA_END));
    const row = columns.map(column => column === 'fecha' ? values.fecha : clean_(values[column]));

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const ss = sheet_();
      const sheet = ss.getSheetByName(conf.tab) || ensureSheet_(ss, conf.tab, columns);
      syncHeader_(sheet, columns);
      sheet.appendRow(row);
    } finally { lock.releaseLock(); }

    notifyTeam_(data.tipo, columns, row, ref, mandate);
    if (isOlaCode_(data.ola)) olaAdd_(data.ola, 'unidos');
    if (mandate) sepaReply_(email, clean_(data.nombre), ref, mandate, data.idioma);
    if (convenio) convenioReply_(email, clean_(data.nombre), ref, convenio);
    else if (conf.program) programReply_(email, clean_(data.nombre), ref, data.tipo);
    else autoReply_(email, clean_(data.nombre), ref, data.idioma);
    return json_({ ok: true, referencia: ref, mandato: mandate ? mandate.ref : undefined });
  } catch (error) {
    console.error(error);
    return json_({ ok: false, error: 'server' });
  }
}

/**
 * Who else receives each type of request (private tab «Avisos», never published on the website).
 * Columns: tipo | correos | nota. «tipo» = voluntariado, organizacion, donar, ayuda, otro, aprender, ensenar,
 * colabora_lab, economia, idea — or «todos». «correos» = one or more addresses separated by commas.
 * The President's address (CONFIG.NOTIFY_EMAIL) always receives everything; these people get a copy.
 * The tab is created automatically with one empty row per type the first time it is needed.
 */
function routingEmails_(tipo) {
  const cache = CacheService.getScriptCache();
  const cached = cache.get('avisos_v1');
  let table = cached ? JSON.parse(cached) : null;
  if (!table) {
    const ss = sheet_();
    let tab = ss.getSheetByName('Avisos');
    if (!tab) {
      tab = ensureSheet_(ss, 'Avisos', ['tipo', 'correos', 'nota']);
      const types = Object.keys(TYPE_NAMES);
      tab.getRange(2, 1, types.length + 1, 3).setValues(
        [['todos', '', 'Copia de TODAS las solicitudes (además de ' + CONFIG.NOTIFY_EMAIL + ')']]
          .concat(types.map(t => [t, '', TYPE_NAMES[t] + ' — correos separados por comas'])));
      tab.setColumnWidth(1, 140); tab.setColumnWidth(2, 360); tab.setColumnWidth(3, 420);
    }
    table = {};
    const values = tab.getLastRow() > 1 ? tab.getRange(2, 1, tab.getLastRow() - 1, 2).getValues() : [];
    values.forEach(([t, mails]) => {
      const key = String(t || '').trim().toLowerCase();
      const list = String(mails || '').split(/[,;\s]+/).map(m => m.trim().toLowerCase()).filter(m => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m));
      if (key && list.length) table[key] = (table[key] || []).concat(list);
    });
    cache.put('avisos_v1', JSON.stringify(table), 300);
  }
  const direction = CONFIG.DIRECTIONS_ON && CONFIG.DIRECTIONS[tipo] ? [CONFIG.DIRECTIONS[tipo]] : [];
  const all = direction.concat(table.todos || [], table[tipo] || []);
  return all.filter((m, i) => all.indexOf(m) === i && m !== String(CONFIG.NOTIFY_EMAIL).toLowerCase());
}

function notifyTeam_(tipo, columns, row, ref, mandate) {
  const lines = columns.map((column, i) => row[i] ? `${column}: ${row[i]}` : '').filter(Boolean).join('\n');
  const urgent = row[columns.indexOf('urgente')] === 'sí' ? '[URGENTE] ' : '';
  // Derechos y Justicia volunteers are tagged so the area's coordination sees them first.
  const dj = tipo === 'voluntariado' && String(row[columns.indexOf('areas')] || '').indexOf('derechos') !== -1 ? '[DJ] ' : '';
  const sepa = mandate ? `\n\nMandato SEPA firmado: ${mandate.ref} · ${mandate.amount} € ${mandate.period}\nPDF: ${mandate.pdfUrl}\nRegistro de socios SEPA (confidencial): ${mandate.sheetUrl}` : '';
  let copies = [];
  // SEPA mandates (bank data, confidential register) are never copied to other people.
  if (!mandate) { try { copies = routingEmails_(tipo); } catch (e) { console.error('Avisos: ' + e); } } // routing must never block a request
  MailApp.sendEmail({
    to: CONFIG.NOTIFY_EMAIL,
    cc: copies.join(','),
    subject: `${urgent}${dj}Nueva solicitud web · ${TYPE_NAMES[tipo]}${mandate ? ' · SEPA' : ''} · ${ref}`,
    body: `${lines}${sepa}\n\nHoja de solicitudes: ${sheet_().getUrl()}`,
    name: 'Web INICIA',
    attachments: mandate ? [mandate.pdf] : [],
  });
  // Instant copy to the team's Telegram chat (only when the bot is configured, see Telegram.gs).
  tgTeam_(`${urgent}🆕 ${TYPE_NAMES[tipo]} · ${ref}\n${lines.slice(0, 3000)}`);
}

/** One line at the end of every confirmation e-mail: the shortest way to follow all our networks (page /redes). */
const FOLLOW_LINE = {
  es: 'Síguenos en todas nuestras redes',
  en: 'Follow us on all our networks',
  ru: 'Подписывайтесь на нас во всех соцсетях',
  uk: 'Підписуйтеся на нас в усіх соцмережах',
  ast: 'Síguinos en toles nueses redes',
};
function followLine_(lang) {
  return `\n\n${FOLLOW_LINE[lang] || FOLLOW_LINE.es}: ${CONFIG.SITE_URL}/redes?utm_source=email&utm_medium=confirmacion&utm_campaign=siguenos`;
}

function programReply_(email, name, ref, tipo) {
  const reply = COURSES_REPLY[tipo] || PROGRAM_REPLY;
  queueReply_({ to: email, subject: `${reply.subject} · ${ref}`, body: reply.body(name.split(' ')[0] || '', ref) + followLine_('es'), name: CONFIG.ORG_NAME, replyTo: CONFIG.NOTIFY_EMAIL });
}

function autoReply_(email, name, ref, lang) {
  const text = AUTOREPLY[lang] || AUTOREPLY.es;
  queueReply_({ to: email, subject: `${text.subject} · ${ref}`, body: text.body(name.split(' ')[0] || '', ref) + followLine_(lang), name: CONFIG.ORG_NAME, replyTo: CONFIG.NOTIFY_EMAIL });
}

/* ---------- Delayed confirmations (CONFIG.REPLY_DELAY_MIN) ----------
 * The team gets the request at once; the person gets «we will study it and contact you» ~15 minutes later.
 * Queue = Script Properties (key reply_<time>_<rand>), sent by a 5-minute trigger that installs itself.
 * Safety nets: every new request and every account e-mail also sends anything already due; if the queue
 * cannot be written, the reply is sent immediately (a confirmation is never lost). SEPA and agreement
 * confirmations (signed documents attached) stay immediate on purpose. */
function queueReply_(mail) {
  if (!(CONFIG.REPLY_DELAY_MIN > 0)) { MailApp.sendEmail(mail); return; }
  try {
    const due = Date.now() + CONFIG.REPLY_DELAY_MIN * 60000;
    PropertiesService.getScriptProperties().setProperty('reply_' + due + '_' + Math.random().toString(36).slice(2, 8), JSON.stringify(mail));
    ensureReplyTrigger_();
  } catch (e) {
    console.error('queueReply_: ' + e);
    MailApp.sendEmail(mail);
  }
}

function ensureReplyTrigger_() {
  const cache = CacheService.getScriptCache();
  if (cache.get('reply_trigger_ok')) return;
  if (!ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'sendDueReplies')) {
    ScriptApp.newTrigger('sendDueReplies').timeBased().everyMinutes(5).create();
  }
  cache.put('reply_trigger_ok', '1', 3600);
}

/** Trigger handler (every 5 min) and safety net: sends every queued confirmation whose time has come. */
function sendDueReplies() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return;
  try {
    const props = PropertiesService.getScriptProperties();
    const all = props.getProperties();
    const now = Date.now();
    Object.keys(all).filter(k => k.indexOf('reply_') === 0).sort().forEach(k => {
      const due = Number(k.split('_')[1]);
      if (!(due <= now)) return;
      let mail = null;
      try { mail = JSON.parse(all[k]); } catch (e) { props.deleteProperty(k); return; }
      try {
        MailApp.sendEmail(mail);
        props.deleteProperty(k);
      } catch (e) {
        console.error('sendDueReplies ' + k + ': ' + e);
        if (now - due > 2 * 86400000) props.deleteProperty(k); // give up after 2 days (quota/invalid address), never loop forever
      }
    });
  } finally { lock.releaseLock(); }
  try { sendOpportunityAlerts_(); } catch (e) { console.error('alerts: ' + e); }
  try { ensureStatusTrigger_(); } catch (e) { console.error('status trigger: ' + e); }
}

/** Stops formulas being injected through form fields and trims long text. */
function clean_(value) {
  if (value === undefined || value === null) return '';
  let text = String(value).trim().slice(0, 3000);
  if (/^[=+\-@]/.test(text)) text = "'" + text;
  return text;
}

/* ---------- Public content for the website ---------- */

function doGet(e) {
  const action = e && e.parameter && e.parameter.action;
  const ref = e && e.parameter && String(e.parameter.ref || '').toLowerCase();
  if (action === 'visita') {
    if (!isOlaCode_(ref)) return json_({ ok: false });
    // At most 60 counted visits per link every 10 minutes, so a single person cannot inflate a link.
    const cache = CacheService.getScriptCache();
    const key = 'v_' + ref;
    const count = Number(cache.get(key) || 0);
    if (count < 60) { cache.put(key, String(count + 1), 600); olaAdd_(ref, 'visitas'); }
    return json_({ ok: true });
  }
  if (action === 'ola') {
    if (!isOlaCode_(ref)) return json_({ ok: false });
    return json_(Object.assign({ ok: true }, olaRead_(ref)));
  }
  if (action === 'cuentaPull') return json_(cuentaPull_(e.parameter.id));
  if (action !== 'content') return json_({ ok: true, service: 'INICIA web' });
  const cache = CacheService.getScriptCache();
  const cached = cache.get('content');
  if (cached) return ContentService.createTextOutput(cached).setMimeType(ContentService.MimeType.JSON);
  const content = JSON.stringify(readContent_());
  cache.put('content', content, CONFIG.CACHE_SECONDS);
  return ContentService.createTextOutput(content).setMimeType(ContentService.MimeType.JSON);
}

function readContent_() {
  const ss = sheet_();
  const rows = name => {
    const sheet = ss.getSheetByName(name);
    if (!sheet || sheet.getLastRow() < 2) return [];
    const [headers, ...data] = sheet.getDataRange().getValues();
    return data.map(r => Object.fromEntries(headers.map((h, i) => [h, r[i]])));
  };
  // Dates typed as text («04/12/2026») are read day-first, as in Spain, so they never become 12 April.
  const iso = d => { if (d instanceof Date) return Utilities.formatDate(d, 'Europe/Madrid', 'yyyy-MM-dd'); const m = String(d || '').trim().match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/); return m ? `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}` : String(d || ''); };
  const today = iso(new Date());

  const news = rows('Noticias').filter(r => r.publicar === true && r.titulo)
    .map((r, i) => ({ id: `${iso(r.fecha)}-${i}`, fecha: iso(r.fecha), idioma: String(r.idioma || 'es'), titulo: String(r.titulo), resumen: String(r.resumen || ''), texto: String(r.texto || ''), imagen: driveImage_(r.imagen), enlace: String(r.enlace || ''), proyecto: String(r.proyecto || '') }))
    .sort((a, b) => b.fecha.localeCompare(a.fecha)).slice(0, 40);
  const fundraising = rows('Recaudacion').filter(r => r.activo === true && r.proyecto)
    .map(r => ({ proyecto: String(r.proyecto), objetivo: Number(r.objetivo) || 0, recaudado: Number(r.recaudado) || 0, donantes: Number(r.donantes) || 0, nota_es: String(r.nota_es || ''), nota_en: String(r.nota_en || ''), nota_ru: String(r.nota_ru || ''), nota_uk: String(r.nota_uk || '') }));
  const events = rows('Eventos').filter(r => r.publicar === true && r.titulo && iso(r.fecha) >= today)
    .map(r => ({ fecha: iso(r.fecha), hora: r.hora instanceof Date ? Utilities.formatDate(r.hora, 'Europe/Madrid', 'HH:mm') : String(r.hora || ''), idioma: String(r.idioma || 'todos'), titulo: String(r.titulo), lugar: String(r.lugar || ''), enlace: String(r.enlace || '') }))
    .sort((a, b) => a.fecha.localeCompare(b.fecha)).slice(0, 12);
  const faq = rows('Asistente').filter(r => r.publicar === true && r.pregunta && r.respuesta)
    .map(r => ({ idioma: String(r.idioma || 'es'), pregunta: String(r.pregunta).slice(0, 200), palabras_clave: String(r.palabras_clave || '').slice(0, 300), respuesta: String(r.respuesta).slice(0, 1200), enlace: String(r.enlace || '') })).slice(0, 80);
  const settings = {};
  rows('Ajustes').forEach(r => { const key = String(r.clave || '').trim(); const value = String(r.valor || '').trim(); if (/^[a-z0-9_]+$/.test(key) && value) settings[key] = value.slice(0, 500); });
  // Community figures (shown on the site only when "contador_mostrar" = "si"): rows of each tab, except discarded ones.
  const active = name => rows(name).filter(r => String(r.estado || '').toLowerCase() !== 'descartada');
  const comunidad = {
    socios: active('Donaciones y socios').filter(r => String(r.modo || '') === 'socio').length,
    voluntarios: active('Voluntariado').length,
    mentores: active(REQUEST_TABS.ensenar.tab).length,
    participantes: active(REQUEST_TABS.aprender.tab).length,
  };
  if (!ss.getSheetByName('Oportunidades')) ensureSheet_(ss, 'Oportunidades', CONTENT_TABS.Oportunidades);
  const opportunities = rows('Oportunidades').filter(r => r.publicar === true && r.titulo && (!r.fecha || iso(r.fecha) >= today))
    .map(r => ({ fecha: iso(r.fecha), titulo: String(r.titulo).slice(0, 160), descripcion: String(r.descripcion || '').slice(0, 800), area: String(r.area || '').toLowerCase().trim(),
      lugar: String(r.lugar || '').slice(0, 120), modalidad: String(r.modalidad || '').slice(0, 60), idioma: String(r.idioma || 'todos'), enlace: String(r.enlace || '') }))
    .slice(0, 40);
  const cupos = cursosCupos_(active(REQUEST_TABS.cursos_cyl.tab));
  return { news, fundraising, events, faq, settings, comunidad, cupos, opportunities, features: { sepa: true, programa: true, ola: true }, updated: new Date().toISOString() };
}

/** Places per course of «Competencias digitales CyL» (BDNS 938946). */
const CURSOS_CYL_PLAZAS = { 'Básico · Palencia': 25, 'Básico · Valladolid': 25, 'Avanzado · Valladolid': 20 };

/**
 * Occupancy indicator of each course. Only a level and a percentage rounded to tens are published, never the number
 * of applicants or any personal data. One person counts once per course; rows marked «Descartada» or «PRUEBA» are ignored.
 */
function cursosCupos_(solicitudes) {
  const validas = solicitudes.filter(r => String(r.estado || '').trim().toLowerCase() !== 'prueba');
  return Object.keys(CURSOS_CYL_PLAZAS).map(curso => {
    const emails = validas.filter(r => String(r.curso || '').indexOf(curso) !== -1).map((r, i) => String(r.email || i).trim().toLowerCase());
    const ratio = unique_(emails).length / CURSOS_CYL_PLAZAS[curso];
    const nivel = ratio >= 1 ? 'espera' : ratio >= 0.7 ? 'pocas' : 'abierto';
    const pct = ratio >= 1 ? 100 : Math.min(90, Math.ceil(ratio * 10) * 10);
    return { curso, nivel, pct };
  });
}

/** Turns a Google Drive share link into a direct image URL (the file must be shared "anyone with the link"). */
function driveImage_(value) {
  const text = String(value || '').trim();
  const match = text.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?id=)([\w-]+)/);
  return match ? `https://lh3.googleusercontent.com/d/${match[1]}` : text;
}

/** Clears the public content cache so changes in the sheet appear immediately. */
function refreshContent() { CacheService.getScriptCache().remove('content'); }

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/* ---------- SEPA direct debit (membership fees) ---------- */

const SEPA_COLUMNS = ['fecha_firma', 'mandato', 'estado', 'nombre', 'email', 'telefono', 'titular', 'nif_titular', 'direccion', 'cp', 'poblacion', 'pais',
  'iban', 'importe', 'periodicidad', 'plan', 'entidad', 'idioma', 'referencia_solicitud', 'firmado_en_dispositivo', 'dispositivo', 'pdf', 'ultimo_cobro', 'notas'];
const SEPA_PERIODS = { mensual: 'mensual', trimestral: 'trimestral', anual: 'anual' };

const SEPA_REPLY = {
  es: { subject: 'Tu orden de domiciliación SEPA', body: (name, m) => `Hola ${name}:\n\nGracias por hacerte socio/a de ${CONFIG.ORG_NAME}. Adjuntamos la orden de domiciliación SEPA que has firmado (referencia ${m.ref}).\n\nCuota: ${m.amount} € (${m.period}). Se cargará en la cuenta ${m.ibanMasked}. El cargo aparecerá en tu cuenta a nombre de ${CONFIG.SEPA.CREDITOR_NAME_DISPLAY}.\n\nPuedes darte de baja o cambiar la cuota cuando quieras respondiendo a este correo. Tienes derecho a solicitar a tu banco la devolución de un cargo en las 8 semanas siguientes.\n\nUn saludo,\n${CONFIG.ORG_NAME}\n${CONFIG.SITE_URL}` },
  en: { subject: 'Your SEPA direct debit mandate', body: (name, m) => `Hello ${name},\n\nThank you for becoming a member of ${CONFIG.ORG_NAME}. Attached is the SEPA direct debit mandate you signed (reference ${m.ref}).\n\nFee: €${m.amount} (${m.period}). It will be charged to the account ${m.ibanMasked} and will appear as ${CONFIG.SEPA.CREDITOR_NAME_DISPLAY}.\n\nYou can cancel or change your fee at any time by replying to this e-mail. You may ask your bank to refund a charge within 8 weeks.\n\nKind regards,\n${CONFIG.ORG_NAME}\n${CONFIG.SITE_URL}` },
  ru: { subject: 'Ваше поручение SEPA на списание', body: (name, m) => `Здравствуйте, ${name}!\n\nСпасибо, что стали членом ${CONFIG.ORG_NAME}. Во вложении — подписанное вами поручение SEPA на списание (номер ${m.ref}).\n\nВзнос: ${m.amount} € (${m.period}). Он будет списываться со счёта ${m.ibanMasked}; в выписке получатель — ${CONFIG.SEPA.CREDITOR_NAME_DISPLAY}.\n\nОтказаться от членства или изменить взнос можно в любой момент, ответив на это письмо. Вы вправе попросить банк вернуть списание в течение 8 недель.\n\nС уважением,\n${CONFIG.ORG_NAME}\n${CONFIG.SITE_URL}` },
  uk: { subject: 'Ваше доручення SEPA на списання', body: (name, m) => `Вітаємо, ${name}!\n\nДякуємо, що стали членом ${CONFIG.ORG_NAME}. У вкладенні — підписане вами доручення SEPA на списання (номер ${m.ref}).\n\nВнесок: ${m.amount} € (${m.period}). Він списуватиметься з рахунку ${m.ibanMasked}; у виписці отримувач — ${CONFIG.SEPA.CREDITOR_NAME_DISPLAY}.\n\nВідмовитися від членства або змінити внесок можна будь-коли, відповівши на цей лист. Ви маєте право попросити банк повернути списання протягом 8 тижнів.\n\nЗ повагою,\n${CONFIG.ORG_NAME}\n${CONFIG.SITE_URL}` },
  ast: { subject: 'La to orde de domiciliación SEPA', body: (name, m) => `Hola ${name}:\n\nGracies por facete sociu/a de ${CONFIG.ORG_NAME}. Axuntamos la orde de domiciliación SEPA que robesti (referencia ${m.ref}).\n\nCuota: ${m.amount} € (${m.period}). Va cargase na cuenta ${m.ibanMasked} a nome de ${CONFIG.SEPA.CREDITOR_NAME_DISPLAY}.\n\nPuedes date de baxa o camudar la cuota cuando quieras contestando a esti corréu. Tienes derechu a pidir al to bancu la devolución d'un cargu nes 8 selmanes siguientes.\n\nUn saludu,\n${CONFIG.ORG_NAME}\n${CONFIG.SITE_URL}` },
};

/** ISO 13616 check of an IBAN (letters, length 15–34, mod 97). */
function isValidIban_(value) {
  const iban = String(value || '').replace(/[\s-]/g, '').toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(iban)) return false;
  if (iban.slice(0, 2) === 'ES' && iban.length !== 24) return false;
  const rearranged = iban.slice(4) + iban.slice(0, 4);
  let remainder = 0;
  for (const char of rearranged) {
    const digits = /\d/.test(char) ? char : String(char.charCodeAt(0) - 55);
    for (const digit of digits) remainder = (remainder * 10 + Number(digit)) % 97;
  }
  return remainder === 1;
}

function sepaProblem_(data) {
  if (!isValidIban_(data.sepa_iban)) return 'iban';
  if (!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(String(data.sepa_firma || '')) || String(data.sepa_firma).length > 400000) return 'firma';
  if (data.sepa_acepto !== 'sí' && data.sepa_acepto !== true) return 'mandato';
  const amount = Number(data.sepa_importe);
  if (!(amount >= 1 && amount <= 10000)) return 'importe';
  for (const key of ['sepa_titular', 'sepa_direccion', 'sepa_cp', 'sepa_poblacion', 'sepa_pais']) if (!String(data[key] || '').trim()) return 'datos';
  return '';
}

const escapeHtml_ = value => String(value === undefined || value === null ? '' : value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const formatIban_ = value => String(value || '').replace(/[\s-]/g, '').toUpperCase().replace(/(.{4})/g, '$1 ').trim();
const maskIban_ = value => { const iban = String(value || '').replace(/\s/g, ''); return iban.slice(0, 4) + ' **** **** ' + iban.slice(-4); };

/** Printable mandate (Spanish legal text, the version that binds) with the hand-written signature. */
function buildMandateHtml_(m) {
  const S = CONFIG.SEPA;
  const row = (label, value) => `<tr><th>${escapeHtml_(label)}</th><td>${value}</td></tr>`;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    body{font-family:Arial,Helvetica,sans-serif;color:#1b2433;font-size:11px;margin:28px}
    h1{font-size:16px;color:#0b1e3a;margin:0 0 4px} h2{font-size:12px;color:#0b1e3a;margin:16px 0 6px;text-transform:uppercase;letter-spacing:.04em}
    table{width:100%;border-collapse:collapse} th{width:38%;text-align:left;font-weight:bold;padding:4px 6px;background:#f2eee4;border:1px solid #d9d2c0} td{padding:4px 6px;border:1px solid #d9d2c0}
    .legal{margin-top:12px;font-size:10px;line-height:1.45;color:#3a4556} .sig{margin-top:8px;border:1px solid #d9d2c0;height:110px;text-align:center} .sig img{height:105px}
    .muted{color:#6b7280;font-size:9px;margin-top:14px}
  </style></head><body>
  <h1>Orden de domiciliación de adeudo directo SEPA</h1>
  <div>SEPA Direct Debit Mandate · Esquema básico (Core) · Pago recurrente</div>
  <h2>Referencia de la orden de domiciliación</h2>
  <table>${row('Referencia', `<b>${escapeHtml_(m.ref)}</b>`)}</table>
  <h2>Acreedor</h2>
  <table>${row('Identificador del acreedor', escapeHtml_(S.CREDITOR_ID))}${row('Nombre del acreedor', escapeHtml_(S.CREDITOR_NAME_DISPLAY))}${row('Dirección', escapeHtml_(S.CREDITOR_ADDRESS))}</table>
  <h2>Deudor (titular de la cuenta)</h2>
  <table>${row('Nombre', escapeHtml_(m.holder))}${m.nif ? row('DNI / NIE / NIF', escapeHtml_(m.nif)) : ''}${row('Dirección', escapeHtml_(m.address))}${row('Código postal y población', escapeHtml_(m.postcode + ' ' + m.town))}${row('País', escapeHtml_(m.country))}${row('IBAN', `<b>${escapeHtml_(formatIban_(m.iban))}</b>`)}</table>
  <h2>Pago</h2>
  <table>${row('Tipo de pago', 'Pago recurrente')}${row('Concepto', escapeHtml_(m.concept))}${row('Importe', escapeHtml_(m.amount + ' € · ' + m.period))}</table>
  <p class="legal">Mediante la firma de esta orden de domiciliación, el deudor autoriza (A) al acreedor a enviar instrucciones a la entidad del deudor para adeudar su cuenta y (B) a la entidad para efectuar los adeudos en su cuenta siguiendo las instrucciones del acreedor. Como parte de sus derechos, el deudor está legitimado al reembolso por su entidad en los términos y condiciones del contrato suscrito con la misma. La solicitud de reembolso deberá efectuarse dentro de las ocho semanas que siguen a la fecha de adeudo en cuenta. Puede obtener información adicional sobre sus derechos en su entidad financiera.</p>
  <h2>Fecha, localidad y firma del deudor</h2>
  <table>${row('Fecha y hora de la firma', escapeHtml_(m.signedAt))}${row('Localidad', escapeHtml_(m.town))}</table>
  <div class="sig"><img src="${m.signature}" alt="Firma"></div>
  <p class="muted">Firmada electrónicamente en ${escapeHtml_(CONFIG.SITE_URL)} por el titular de la cuenta (firma manuscrita en pantalla, aceptación expresa de la orden). Solicitud ${escapeHtml_(m.request)}. Email del firmante: ${escapeHtml_(m.email)}.</p>
  </body></html>`;
}

/** Confidential spreadsheet and Drive folder for mandates, created on first use in the script owner's Drive. */
function sepaStore_() {
  const props = PropertiesService.getScriptProperties();
  let folder;
  const folderId = props.getProperty('SEPA_FOLDER_ID');
  if (folderId) folder = DriveApp.getFolderById(folderId);
  else { folder = DriveApp.createFolder(CONFIG.SEPA.FOLDER_NAME); props.setProperty('SEPA_FOLDER_ID', folder.getId()); }
  let ss;
  const sheetId = props.getProperty('SEPA_SHEET_ID');
  if (sheetId) ss = SpreadsheetApp.openById(sheetId);
  else {
    ss = SpreadsheetApp.create(CONFIG.SEPA.SHEET_NAME);
    DriveApp.getFileById(ss.getId()).moveTo(folder);
    props.setProperty('SEPA_SHEET_ID', ss.getId());
    const sheet = ss.getSheets()[0].setName('Socios SEPA');
    ensureSheet_(ss, 'Socios SEPA', SEPA_COLUMNS);
    sheet.getRange(2, 3, sheet.getMaxRows() - 1, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['activo', 'baja', 'devuelto', 'pausado'], true).build());
    ensureSheet_(ss, 'Remesas', ['fecha_creacion', 'fecha_cargo', 'recibos', 'total_eur', 'fichero']);
    installSepaMenu_(ss);
  }
  return { folder, ss, sheet: ss.getSheetByName('Socios SEPA') };
}

function saveSepaMandate_(data, requestRef) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const props = PropertiesService.getScriptProperties();
    const next = Number(props.getProperty('SEPA_COUNTER') || 0) + 1;
    props.setProperty('SEPA_COUNTER', String(next));
    const ref = 'INI-SEPA-' + ('0000' + next).slice(-5);
    const now = new Date();
    const store = sepaStore_();
    const period = SEPA_PERIODS[data.sepa_periodicidad] || 'mensual';
    const m = {
      ref, request: requestRef, email: clean_(data.email), holder: clean_(data.sepa_titular), nif: clean_(data.sepa_nif), address: clean_(data.sepa_direccion),
      postcode: clean_(data.sepa_cp), town: clean_(data.sepa_poblacion), country: clean_(data.sepa_pais), iban: String(data.sepa_iban).replace(/[\s-]/g, '').toUpperCase(),
      amount: Number(data.sepa_importe).toFixed(2).replace(/\.00$/, ''), period, concept: `Cuota de socio/a ${CONFIG.ORG_NAME} (${clean_(data.plan)})`,
      signedAt: Utilities.formatDate(now, 'Europe/Madrid', "dd/MM/yyyy HH:mm:ss 'h' (z)"), signature: String(data.sepa_firma),
    };
    const pdf = HtmlService.createHtmlOutput(buildMandateHtml_(m)).getBlob().getAs('application/pdf').setName(`${ref} - ${m.holder}.pdf`);
    const file = store.folder.createFile(pdf);
    const values = {
      fecha_firma: now, mandato: ref, estado: 'activo', nombre: clean_(data.nombre), email: m.email, telefono: clean_(data.telefono), titular: m.holder, nif_titular: m.nif,
      direccion: m.address, cp: m.postcode, poblacion: m.town, pais: m.country, iban: formatIban_(m.iban), importe: Number(m.amount), periodicidad: period, plan: clean_(data.plan),
      entidad: clean_(data.entidad), idioma: clean_(data.idioma), referencia_solicitud: requestRef, firmado_en_dispositivo: clean_(data.sepa_firmado_en), dispositivo: clean_(data.sepa_dispositivo),
      pdf: file.getUrl(), ultimo_cobro: '', notas: '',
    };
    syncHeader_(store.sheet, SEPA_COLUMNS);
    store.sheet.appendRow(SEPA_COLUMNS.map(column => values[column]));
    return { ref, amount: m.amount, period, ibanMasked: maskIban_(m.iban), pdf: file.getBlob(), pdfUrl: file.getUrl(), sheetUrl: store.ss.getUrl() };
  } finally { lock.releaseLock(); }
}

function sepaReply_(email, name, requestRef, mandate, lang) {
  const text = SEPA_REPLY[lang] || SEPA_REPLY.es;
  MailApp.sendEmail({ to: email, subject: `${text.subject} · ${mandate.ref}`, body: text.body(name.split(' ')[0] || '', mandate) + followLine_(lang) + `\n\n(${requestRef})`, name: CONFIG.ORG_NAME, replyTo: CONFIG.NOTIFY_EMAIL, attachments: [mandate.pdf] });
}

/* ---------- Monthly SEPA file (remesa) for the bank ---------- */

/** Menu "INICIA" in the confidential spreadsheet (installable trigger, because this script is not bound to it). */
function installSepaMenu_(ss) {
  const exists = ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'onSepaOpen' && t.getTriggerSourceId() === ss.getId());
  if (!exists) ScriptApp.newTrigger('onSepaOpen').forSpreadsheet(ss).onOpen().create();
}

function onSepaOpen() {
  SpreadsheetApp.getUi().createMenu('INICIA').addItem('Generar remesa SEPA…', 'generarRemesaSEPA').addToUi();
}

/** Run once from the editor to create the confidential sheet, folder and menu before the first member signs. */
function setupSepa() {
  const store = sepaStore_();
  installSepaMenu_(store.ss);
  Logger.log('Registro SEPA: ' + store.ss.getUrl() + '\nCarpeta: ' + store.folder.getUrl());
}

/** Whether a member with this frequency is charged in the month of the collection date. */
function isDueThisMonth_(period, signedDate, collectionDate) {
  if (period === 'mensual') return true;
  const months = (collectionDate.getFullYear() - signedDate.getFullYear()) * 12 + collectionDate.getMonth() - signedDate.getMonth();
  if (months < 0) return false;
  if (period === 'trimestral') return months % 3 === 0;
  if (period === 'anual') return months % 12 === 0;
  return true;
}

/** ISO 20022 pain.008.001.02 (SEPA Core) — the XML format Spanish banks accept for "Cuaderno 19.14 XML". */
function buildPain008_(cfg, txs, collectionDate, now, messageId) {
  const x = value => escapeHtml_(value).replace(/'/g, '&apos;');
  // SEPA allows only a basic Latin character set in names and texts.
  const latin = value => String(value || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9 /\-?:().,'+]/g, ' ').replace(/\s+/g, ' ').trim();
  const total = txs.reduce((sum, t) => sum + Math.round(t.amount * 100), 0) / 100;
  const day = Utilities.formatDate(collectionDate, 'Europe/Madrid', 'yyyy-MM-dd');
  const created = Utilities.formatDate(now, 'Europe/Madrid', "yyyy-MM-dd'T'HH:mm:ss");
  const agent = cfg.CREDITOR_BIC ? `<CdtrAgt><FinInstnId><BIC>${x(cfg.CREDITOR_BIC)}</BIC></FinInstnId></CdtrAgt>` : '<CdtrAgt><FinInstnId><Othr><Id>NOTPROVIDED</Id></Othr></FinInstnId></CdtrAgt>';
  const items = txs.map(t => `
      <DrctDbtTxInf>
        <PmtId><EndToEndId>${x(t.endToEnd)}</EndToEndId></PmtId>
        <InstdAmt Ccy="EUR">${t.amount.toFixed(2)}</InstdAmt>
        <DrctDbtTx><MndtRltdInf><MndtId>${x(t.mandate)}</MndtId><DtOfSgntr>${Utilities.formatDate(t.signed, 'Europe/Madrid', 'yyyy-MM-dd')}</DtOfSgntr></MndtRltdInf></DrctDbtTx>
        <DbtrAgt><FinInstnId><Othr><Id>NOTPROVIDED</Id></Othr></FinInstnId></DbtrAgt>
        <Dbtr><Nm>${x(latin(t.name).slice(0, 70))}</Nm></Dbtr>
        <DbtrAcct><Id><IBAN>${x(t.iban)}</IBAN></Id></DbtrAcct>
        <RmtInf><Ustrd>${x(latin(t.text).slice(0, 140))}</Ustrd></RmtInf>
      </DrctDbtTxInf>`).join('');
  return `<?xml version="1.0" encoding="UTF-8"?>
<Document xmlns="urn:iso:std:iso:20022:tech:xsd:pain.008.001.02" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <CstmrDrctDbtInitn>
    <GrpHdr>
      <MsgId>${x(messageId)}</MsgId>
      <CreDtTm>${created}</CreDtTm>
      <NbOfTxs>${txs.length}</NbOfTxs>
      <CtrlSum>${total.toFixed(2)}</CtrlSum>
      <InitgPty><Nm>${x(latin(cfg.CREDITOR_NAME))}</Nm><Id><OrgId><Othr><Id>${x(cfg.CREDITOR_ID)}</Id></Othr></OrgId></Id></InitgPty>
    </GrpHdr>
    <PmtInf>
      <PmtInfId>${x(messageId)}-1</PmtInfId>
      <PmtMtd>DD</PmtMtd>
      <BtchBookg>true</BtchBookg>
      <NbOfTxs>${txs.length}</NbOfTxs>
      <CtrlSum>${total.toFixed(2)}</CtrlSum>
      <PmtTpInf><SvcLvl><Cd>SEPA</Cd></SvcLvl><LclInstrm><Cd>CORE</Cd></LclInstrm><SeqTp>RCUR</SeqTp></PmtTpInf>
      <ReqdColltnDt>${day}</ReqdColltnDt>
      <Cdtr><Nm>${x(latin(cfg.CREDITOR_NAME))}</Nm></Cdtr>
      <CdtrAcct><Id><IBAN>${x(cfg.CREDITOR_IBAN)}</IBAN></Id><Ccy>EUR</Ccy></CdtrAcct>
      ${agent}
      <ChrgBr>SLEV</ChrgBr>
      <CdtrSchmeId><Id><PrvtId><Othr><Id>${x(cfg.CREDITOR_ID)}</Id><SchmeNm><Prtry>SEPA</Prtry></SchmeNm></Othr></PrvtId></Id></CdtrSchmeId>${items}
    </PmtInf>
  </CstmrDrctDbtInitn>
</Document>
`;
}

/** Menu action: asks for the collection date and saves the XML file for Ruralvía in the confidential folder. */
function generarRemesaSEPA() {
  const ui = SpreadsheetApp.getUi();
  const answer = ui.prompt('Remesa SEPA', 'Fecha de cargo (AAAA-MM-DD). Debe ser al menos 2–3 días hábiles después de subir el fichero al banco:', ui.ButtonSet.OK_CANCEL);
  if (answer.getSelectedButton() !== ui.Button.OK) return;
  const match = answer.getResponseText().trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return ui.alert('Formato de fecha no válido. Ejemplo: 2026-12-05');
  const collection = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12);
  const result = createRemesa_(collection);
  ui.alert(result.count ? `Remesa creada: ${result.count} recibos, ${result.total.toFixed(2)} €.\n\nFichero en Google Drive:\n${result.url}\n\nDescárgalo y súbelo en Ruralvía → Remesas de adeudos SEPA.` : 'No hay socios activos con cobro en ese mes.');
}

function createRemesa_(collection) {
  const store = sepaStore_();
  const sheet = store.sheet;
  const [headers, ...rows] = sheet.getDataRange().getValues();
  const col = name => headers.indexOf(name);
  const month = Utilities.formatDate(collection, 'Europe/Madrid', 'yyyy-MM');
  const txs = [];
  rows.forEach((r, i) => {
    if (String(r[col('estado')]).trim() !== 'activo') return;
    const signed = r[col('fecha_firma')] instanceof Date ? r[col('fecha_firma')] : new Date(r[col('fecha_firma')]);
    if (!isDueThisMonth_(String(r[col('periodicidad')]), signed, collection)) return;
    const iban = String(r[col('iban')]).replace(/\s/g, '');
    const amount = Number(r[col('importe')]);
    if (!isValidIban_(iban) || !(amount > 0)) return;
    txs.push({ row: i + 2, mandate: String(r[col('mandato')]), signed, name: String(r[col('titular')]), iban, amount, endToEnd: `${r[col('mandato')]}-${month}`, text: `Cuota socio ${CONFIG.ORG_NAME} ${month} ${r[col('mandato')]}` });
  });
  if (!txs.length) return { count: 0, total: 0 };
  const now = new Date();
  const messageId = 'INICIA-' + Utilities.formatDate(now, 'Europe/Madrid', 'yyyyMMddHHmmss');
  const xml = buildPain008_(CONFIG.SEPA, txs, collection, now, messageId);
  const file = store.folder.createFile(Utilities.newBlob(xml, 'application/xml', `Remesa SEPA ${Utilities.formatDate(collection, 'Europe/Madrid', 'yyyy-MM-dd')} (${txs.length} recibos).xml`));
  const total = txs.reduce((sum, t) => sum + t.amount, 0);
  txs.forEach(t => sheet.getRange(t.row, col('ultimo_cobro') + 1).setValue(collection));
  store.ss.getSheetByName('Remesas').appendRow([now, collection, txs.length, total, file.getUrl()]);
  return { count: txs.length, total, url: file.getUrl() };
}

/* ---------- Tu ola: personal share links ---------- */

function isOlaCode_(value) { return /^[a-z0-9]{8}$/.test(String(value || '')); }

function olaSheet_() {
  const ss = sheet_();
  return ss.getSheetByName(OLA_TAB) || ensureSheet_(ss, OLA_TAB, OLA_COLUMNS);
}

/** Adds 1 to "visitas" or "unidos" for a code, creating its row the first time. */
function olaAdd_(code, field) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = olaSheet_();
    const col = OLA_COLUMNS.indexOf(field) + 1;
    const found = sheet.getRange('A:A').createTextFinder(code).matchEntireCell(true).findNext();
    if (found) {
      const cell = sheet.getRange(found.getRow(), col);
      cell.setValue(Number(cell.getValue() || 0) + 1);
      if (field === 'visitas') sheet.getRange(found.getRow(), 5).setValue(new Date());
    } else {
      sheet.appendRow([code, field === 'visitas' ? 1 : 0, field === 'unidos' ? 1 : 0, new Date(), field === 'visitas' ? new Date() : '']);
    }
  } finally { lock.releaseLock(); }
}

function olaRead_(code) {
  const found = olaSheet_().getRange('A:A').createTextFinder(code).matchEntireCell(true).findNext();
  if (!found) return { visitas: 0, unidos: 0 };
  const row = olaSheet_().getRange(found.getRow(), 1, 1, 3).getValues()[0];
  return { visitas: Number(row[1]) || 0, unidos: Number(row[2]) || 0 };
}


/* ---------- Partnership agreements signed online (/convenios) ---------- */
// Binding Spanish clauses. Source of truth: client/src/lib/convenios.ts (CONVENIO_CLAUSES / CONVENIO_COMMON) —
// change both together in the same pull request.
const CONVENIO_TEXT = {
  marco: { title: 'Convenio marco de colaboración', clauses: [
    'Las partes colaborarán en actividades, proyectos y acciones de interés común relacionados con los fines de ambas entidades, que se concretarán en cada caso por escrito.',
    'Cada parte podrá difundir la colaboración y usar el nombre y el logotipo de la otra solo para informar de las acciones conjuntas, previa conformidad por escrito (correo electrónico) de la otra parte.',
    'Este convenio no genera obligaciones económicas ni exclusividad. Cualquier aportación económica se pactará en un documento específico.'] },
  proyectos: { title: 'Socios en proyectos y convocatorias', clauses: [
    'Las partes manifiestan su intención de presentarse conjuntamente, como coordinadora o socia, a convocatorias públicas o privadas de financiación cuyo objeto encaje con sus fines.',
    'La participación en cada convocatoria, el reparto de tareas y de presupuesto y las responsabilidades se acordarán por escrito antes de presentar cada solicitud.',
    'Las partes podrán emitir cartas de apoyo o de intención para las solicitudes que acuerden.'] },
  red: { title: 'Red de derivación y apoyo mutuo', clauses: [
    'Las partes podrán derivarse personas y familias para que reciban la atención que mejor se ajuste a su necesidad, siempre con su consentimiento informado.',
    'Solo se compartirán los datos personales imprescindibles, de forma segura y conforme al Reglamento (UE) 2016/679 y a la Ley Orgánica 3/2018.',
    'Cada parte es responsable de la atención que presta y de sus propios tratamientos de datos.'] },
  voluntariado: { title: 'Voluntariado corporativo', clauses: [
    'La entidad colaboradora promoverá la participación voluntaria de su personal en actividades de Inicia Foundation, que serán siempre libres, gratuitas y compatibles con su jornada.',
    'Las personas voluntarias se incorporarán al programa de voluntariado de Inicia Foundation conforme a la Ley 45/2015, de Voluntariado, con sus derechos, deberes y seguro.',
    'Las actividades, fechas y número de participantes se acordarán por escrito para cada acción.'] },
  recursos: { title: 'Cesión de espacios y recursos', clauses: [
    'La entidad colaboradora podrá ceder de forma gratuita y temporal espacios, equipos, vehículos o materiales para actividades concretas de Inicia Foundation.',
    'Cada cesión (objeto, fechas, condiciones de uso, seguro y devolución) se detallará por escrito antes de su inicio.',
    'Inicia Foundation hará un uso diligente de lo cedido y lo destinará exclusivamente a la actividad acordada.'] },
  mecenazgo: { title: 'Patrocinio, mecenazgo y RSC', clauses: [
    'La entidad colaboradora podrá apoyar proyectos de Inicia Foundation mediante aportaciones económicas o en especie, cuyo importe, destino y plazo se fijarán por escrito.',
    'Inicia Foundation destinará cada aportación al proyecto acordado, informará de su uso y dará la visibilidad pactada.',
    'Inicia Foundation ha solicitado la declaración de utilidad pública. Hasta que se resuelva, las aportaciones no generan los beneficios fiscales de la Ley 49/2002; Inicia Foundation lo comunicará en cuanto cambie.'] },
  practicas: { title: 'Prácticas y formación', clauses: [
    'Las partes colaborarán para que estudiantes de la entidad formativa realicen prácticas o proyectos de aprendizaje en Inicia Foundation.',
    'Cada estancia de prácticas se formalizará con el convenio o anexo específico que exija la entidad formativa, con tutor/a designado por cada parte.',
    'Las prácticas tendrán carácter formativo y no generarán relación laboral.'] },
};
const CONVENIO_COMMON = [
  'Duración: dos años desde la firma de ambas partes, prorrogables tácitamente por periodos anuales.',
  'Cualquiera de las partes podrá resolverlo comunicándolo por escrito con un mes de antelación, sin perjuicio de terminar las actividades en curso.',
  'Protección de datos: cada parte tratará los datos personales conforme al RGPD y a la LOPDGDD. Los datos de contacto de este convenio se usarán solo para su gestión.',
  'El convenio se perfecciona con la firma de ambas partes. Se firma electrónicamente: la entidad colaboradora firma en iniciafoundation.org y Inicia Foundation contrafirma y remite la copia final.'];
const CONVENIO_INICIA = 'ASOCIACIÓN Inicia Foundation, CIF G05426242, inscrita en el Registro de Asociaciones del Principado de Asturias con el n.º 13148, representada por su Presidente, Oleksii Vdovenko';
const CONVENIO_COLUMNS = ['fecha_firma', 'convenio', 'estado', 'formas', 'entidad', 'tipo_entidad', 'cif', 'direccion', 'representante', 'cargo', 'email', 'telefono', 'web',
  'mensaje', 'idioma', 'referencia_solicitud', 'firmado_en_dispositivo', 'dispositivo', 'pdf', 'fecha_contrafirma', 'pdf_final', 'notas'];

function convenioProblem_(data) {
  if (!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(String(data.convenio_firma || '')) || String(data.convenio_firma).length > 400000) return 'firma';
  if (data.convenio_acepto !== 'si') return 'acepto';
  const forms = String(data.convenio_formas || '').split(',').filter(Boolean);
  if (!forms.length || forms.some(k => !CONVENIO_TEXT[k])) return 'formas';
  for (const key of ['entidad', 'convenio_cif', 'convenio_direccion', 'nombre', 'cargo']) if (!String(data[key] || '').trim()) return 'datos';
  return '';
}

function convenioStore_() {
  const props = PropertiesService.getScriptProperties();
  let folder;
  const folderId = props.getProperty('CONVENIOS_FOLDER_ID');
  if (folderId) folder = DriveApp.getFolderById(folderId);
  else { folder = DriveApp.createFolder('INICIA — Convenios firmados online'); props.setProperty('CONVENIOS_FOLDER_ID', folder.getId()); }
  let ss;
  const sheetId = props.getProperty('CONVENIOS_SHEET_ID');
  if (sheetId) ss = SpreadsheetApp.openById(sheetId);
  else {
    ss = SpreadsheetApp.create('INICIA — Registro de convenios');
    DriveApp.getFileById(ss.getId()).moveTo(folder);
    props.setProperty('CONVENIOS_SHEET_ID', ss.getId());
    ss.getSheets()[0].setName('Convenios');
    ensureSheet_(ss, 'Convenios', CONVENIO_COLUMNS);
    const sheet = ss.getSheetByName('Convenios');
    sheet.getRange(2, 3, sheet.getMaxRows() - 1, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['firmado por la entidad', 'contrafirmado', 'rechazado', 'resuelto'], true).build());
  }
  return { folder, ss, sheet: ss.getSheetByName('Convenios') };
}

function buildConvenioHtml_(c) {
  const row = (label, value) => `<tr><th>${escapeHtml_(label)}</th><td>${escapeHtml_(value)}</td></tr>`;
  const forms = c.forms.map((k, i) => `<h2>${i + 1}. ${escapeHtml_(CONVENIO_TEXT[k].title)}</h2><ol>${CONVENIO_TEXT[k].clauses.map(x => `<li>${escapeHtml_(x)}</li>`).join('')}</ol>`).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    body{font-family:Arial,Helvetica,sans-serif;color:#1b2433;font-size:11px;margin:28px;line-height:1.45}
    h1{font-size:16px;color:#0b1e3a;margin:0 0 4px} h2{font-size:12px;color:#0b1e3a;margin:14px 0 4px;text-transform:uppercase;letter-spacing:.04em}
    table{width:100%;border-collapse:collapse;margin-top:6px} th{width:34%;text-align:left;padding:4px 6px;background:#f2eee4;border:1px solid #d9d2c0} td{padding:4px 6px;border:1px solid #d9d2c0}
    ol{margin:4px 0 0 18px;padding:0} .sig{margin-top:8px;border:1px solid #d9d2c0;height:110px;text-align:center} .sig img{height:105px} .muted{color:#6b7280;font-size:9px;margin-top:14px}
  </style></head><body>
  <h1>Convenio de colaboración</h1><div>Referencia <b>${escapeHtml_(c.ref)}</b></div>
  <h2>Partes</h2><p>De una parte, ${escapeHtml_(CONVENIO_INICIA)}.</p>
  <p>De otra parte, ${escapeHtml_(c.entity)} (${escapeHtml_(c.type)}), con CIF/NIF ${escapeHtml_(c.cif)} y domicilio en ${escapeHtml_(c.address)}, representada por ${escapeHtml_(c.rep)}, en calidad de ${escapeHtml_(c.role)}.</p>
  <p>Ambas partes se reconocen capacidad para suscribir el presente convenio y acuerdan las siguientes formas de colaboración:</p>
  ${forms}
  <h2>Cláusulas comunes</h2><ol>${CONVENIO_COMMON.map(x => `<li>${escapeHtml_(x)}</li>`).join('')}</ol>
  <h2>Firma de la entidad colaboradora</h2>
  <table>${row('Firmante', c.rep + ' · ' + c.role)}${row('Fecha y hora', c.signedAt)}${row('Correo electrónico', c.email)}</table>
  <div class="sig"><img src="${c.signature}" alt="Firma"></div>
  <h2>Firma de Inicia Foundation</h2><p>Pendiente de contrafirma por el Presidente, Oleksii Vdovenko.</p>
  <p class="muted">Firmado electrónicamente en ${escapeHtml_(CONFIG.SITE_URL)}/convenios (firma manuscrita en pantalla y aceptación expresa del texto). Firma electrónica simple conforme al Reglamento (UE) 910/2014. Solicitud ${escapeHtml_(c.request)}.</p>
  </body></html>`;
}

function saveConvenio_(data, requestRef) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const props = PropertiesService.getScriptProperties();
    const next = Number(props.getProperty('CONVENIO_COUNTER') || 0) + 1;
    props.setProperty('CONVENIO_COUNTER', String(next));
    const now = new Date();
    const ref = 'INI-CONV-' + Utilities.formatDate(now, 'Europe/Madrid', 'yyyy') + '-' + ('000' + next).slice(-4);
    const store = convenioStore_();
    const c = {
      ref, request: requestRef, forms: String(data.convenio_formas).split(',').filter(Boolean), entity: clean_(data.entidad), type: clean_(data.tipo_entidad),
      cif: clean_(data.convenio_cif), address: clean_(data.convenio_direccion), rep: clean_(data.nombre), role: clean_(data.cargo), email: clean_(data.email),
      signedAt: Utilities.formatDate(now, 'Europe/Madrid', "dd/MM/yyyy HH:mm:ss 'h' (z)"), signature: String(data.convenio_firma),
    };
    const pdf = HtmlService.createHtmlOutput(buildConvenioHtml_(c)).getBlob().getAs('application/pdf').setName(`${ref} - ${c.entity}.pdf`);
    const file = store.folder.createFile(pdf);
    const values = {
      fecha_firma: now, convenio: ref, estado: 'firmado por la entidad', formas: c.forms.map(k => CONVENIO_TEXT[k].title).join('; '), entidad: c.entity, tipo_entidad: c.type,
      cif: c.cif, direccion: c.address, representante: c.rep, cargo: c.role, email: c.email, telefono: clean_(data.telefono), web: clean_(data.web), mensaje: clean_(data.mensaje),
      idioma: clean_(data.idioma), referencia_solicitud: requestRef, firmado_en_dispositivo: clean_(data.convenio_firmado_en), dispositivo: clean_(data.convenio_dispositivo),
      pdf: file.getUrl(), fecha_contrafirma: '', pdf_final: '', notas: '',
    };
    syncHeader_(store.sheet, CONVENIO_COLUMNS);
    store.sheet.appendRow(CONVENIO_COLUMNS.map(column => values[column]));
    MailApp.sendEmail({ to: CONFIG.NOTIFY_EMAIL, subject: `Convenio firmado online · ${c.entity} · ${ref}`, name: CONFIG.ORG_NAME,
      body: `${c.entity} (${c.type}) ha firmado online: ${values.formas}.\nFirmante: ${c.rep}, ${c.role} · ${c.email}\n\nPDF: ${file.getUrl()}\nRegistro de convenios: ${store.ss.getUrl()}\n\nPendiente: revisar y contrafirmar (firma del Presidente) y remitir la copia final a la entidad.`,
      attachments: [file.getBlob()] });
    return { ref, pdf: file.getBlob(), pdfUrl: file.getUrl() };
  } finally { lock.releaseLock(); }
}

function convenioReply_(email, name, requestRef, c) {
  MailApp.sendEmail({ to: email, subject: `Convenio de colaboración con ${CONFIG.ORG_NAME} · ${c.ref}`, name: CONFIG.ORG_NAME, replyTo: CONFIG.NOTIFY_EMAIL, attachments: [c.pdf],
    body: `Hola ${name.split(' ')[0] || ''}:\n\nGracias por querer colaborar con ${CONFIG.ORG_NAME}. Adjuntamos el convenio que acabas de firmar en nombre de tu entidad (referencia ${c.ref}).\n\nLo revisaremos y te enviaremos la copia final con nuestra contrafirma. Si necesitas cambiar algo, responde a este correo.\n\nUn saludo,\n${CONFIG.ORG_NAME}\n${CONFIG.SITE_URL}\n\n(${requestRef})` + followLine_('es') });
}

/* ---------- Cuenta Inicia (accounts on the Raiola server, page /cuenta) ----------
 * The account server queues each e-mail / sheet copy / CV with a random one-time id and pings this script with it.
 * This script PULLS the item from the server (so nobody can make it send arbitrary mail), does the work as the
 * organisation (mail from Google Workspace, row in tab «Cuentas», CV into a confidential Drive folder) and marks it done. */
const CUENTA_OUTBOX = CONFIG.SITE_URL + '/api/cuenta-outbox.php';
const CUENTA_COLUMNS = ['id', 'n_miembro', 'alta', 'actualizada', 'estado', 'nombre', 'email', 'telefono', 'ciudad', 'pais', 'idioma_web', 'idiomas',
  'roles', 'areas', 'habilidades', 'intereses', 'disponibilidad', 'experiencia', 'motivacion', 'enlaces', 'sobre_mi', 'redes', 'usuario_redes',
  'newsletter', 'fotos', 'compartir_socios', 'cv', 'edad', 'avisos'];

function cuentaPull_(id) {
  try { ensureReplyTrigger_(); } catch (e) { console.error('reply trigger: ' + e); } // also runs alerts and status e-mails every 5 min
  id = String(id || '');
  if (!/^[A-Za-z0-9_-]{40,60}$/.test(id)) return { ok: false };
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { ok: false, error: 'busy' };
  try {
    const res = UrlFetchApp.fetch(CUENTA_OUTBOX + '?id=' + encodeURIComponent(id), { muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) return { ok: false, error: 'pull ' + res.getResponseCode() };
    const item = JSON.parse(res.getContentText());
    const p = item.payload || {};
    if (item.kind === 'mail') {
      MailApp.sendEmail({ to: p.to, subject: p.subject, body: p.text, htmlBody: p.html, name: CONFIG.ORG_NAME, replyTo: 'info@iniciafoundation.org' });
    } else if (item.kind === 'sync') {
      cuentaSync_(p);
    } else if (item.kind === 'cv') {
      // The CV stays on the organisation's server; the team gets a private download link by e-mail and in «Cuentas».
      cuentaSync_({ id: p.user_id, email: p.email, cv: p.url, onlyCv: true });
      const tipo = String(p.roles || '').indexOf('voluntariado') !== -1 ? 'voluntariado' : 'otro';
      let copies = [];
      try { copies = routingEmails_(tipo); } catch (e) { console.error('Avisos: ' + e); }
      MailApp.sendEmail({ to: CONFIG.NOTIFY_EMAIL, cc: copies.join(','), subject: 'CV recibido · cuenta Inicia · ' + (p.display_name || p.email),
        body: (p.display_name || '') + ' <' + p.email + '> ha enviado su CV desde su cuenta Inicia.\n\nEnlace privado (no reenviar fuera del equipo): ' + p.url + '\nPestaña «Cuentas»: ' + sheet_().getUrl(),
        name: 'Web INICIA' }); // no attachment: Gmail may refuse some files, the private link always works
    } else if (item.kind === 'status') {
      // The person's own requests/donations (by e-mail) and volunteer hours (by account id), as the team sees them in the sheet.
      const res = UrlFetchApp.fetch(CUENTA_OUTBOX + '?id=' + encodeURIComponent(id) + '&result=1', { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
        payload: JSON.stringify(cuentaStatus_(p.email, p.user_id)) });
      if (res.getResponseCode() !== 200) throw new Error('result ' + res.getResponseCode());
      return { ok: true }; // the result call already closed the item
    } else if (item.kind === 'hours') {
      cuentaHours_(p);
    } else if (item.kind === 'certificado') {
      cuentaCertificate_(p);
    } else if (item.kind === 'receipt') {
      MailApp.sendEmail({ to: CONFIG.DIRECTIONS.donar || CONFIG.NOTIFY_EMAIL, cc: CONFIG.NOTIFY_EMAIL, replyTo: p.email, name: 'Web INICIA',
        subject: 'Petición de justificante de donación · ' + (p.name || p.email) + (p.ref ? ' · ' + p.ref : ''),
        body: (p.name || '') + ' <' + p.email + '> pide un justificante de su donación desde su cuenta Inicia.\nReferencia: ' + (p.ref || '—') + '\nNota: ' + (p.note || '—') +
          '\n\nComprobar el ingreso antes de emitirlo. Un certificado con efectos fiscales (Ley 49/2002, modelo 182) solo procede si la entidad está acogida a ese régimen.' });
    } else return { ok: false, error: 'kind' };
    UrlFetchApp.fetch(CUENTA_OUTBOX + '?id=' + encodeURIComponent(id) + '&done=1', { muteHttpExceptions: true });
    return { ok: true };
  } catch (err) {
    console.error('cuentaPull: ' + err);
    // Tell the server what failed (visible in its outbox) and free the item for a retry.
    try { UrlFetchApp.fetch(CUENTA_OUTBOX + '?id=' + encodeURIComponent(id) + '&error=' + encodeURIComponent(String(err).slice(0, 250)), { muteHttpExceptions: true }); } catch (e) { /* ignore */ }
    return { ok: false, error: String(err).slice(0, 200) };
  } finally { lock.releaseLock(); }
}

/** One row per account in the private tab «Cuentas» of the requests sheet (updated in place, never duplicated). */
function cuentaSync_(p) {
  const ss = sheet_();
  const tab = ss.getSheetByName('Cuentas') ? ss.getSheetByName('Cuentas') : ensureSheet_(ss, 'Cuentas', CUENTA_COLUMNS);
  syncHeader_(tab, CUENTA_COLUMNS);
  const ids = tab.getLastRow() > 1 ? tab.getRange(2, 1, tab.getLastRow() - 1, 1).getValues().map(r => String(r[0])) : [];
  const at = ids.indexOf(String(p.id));
  const now = Utilities.formatDate(new Date(), 'Europe/Madrid', 'dd/MM/yyyy HH:mm');
  const rowNum = at === -1 ? tab.getLastRow() + 1 : at + 2;
  const old = at === -1 ? [] : tab.getRange(rowNum, 1, 1, CUENTA_COLUMNS.length).getValues()[0];
  const list = v => Array.isArray(v) ? v.join(', ') : (v || '');
  const yes = v => v ? 'sí' : 'no';
  let row;
  if (p.purge) {
    // Account erased after 30 days: personal data leave the sheet too; only the id and the fact remain.
    row = CUENTA_COLUMNS.map((c, i) => c === 'id' ? p.id : c === 'estado' ? 'borrada definitivamente' : c === 'actualizada' ? now : (c === 'alta' || c === 'n_miembro' ? (old[i] || '') : ''));
  } else if (p.onlyCv) {
    row = CUENTA_COLUMNS.map((c, i) => c === 'cv' ? p.cv : c === 'actualizada' ? now : c === 'id' ? p.id : c === 'email' ? (old[i] || p.email) : (old[i] || ''));
  } else {
    const v = { id: p.id, n_miembro: p.member_no || '', alta: old[2] || now, actualizada: now, estado: p.estado, nombre: p.display_name, email: p.email, telefono: p.phone,
      ciudad: p.city, pais: p.country, idioma_web: p.lang, idiomas: p.languages, roles: list(p.roles), areas: list(p.areas), habilidades: p.skills,
      intereses: p.interests, disponibilidad: p.availability, experiencia: p.experience, motivacion: p.motivation, enlaces: p.links, sobre_mi: p.bio,
      redes: list(p.networks), usuario_redes: p.social_handle, newsletter: yes(p.newsletter), fotos: yes(p.fotos), compartir_socios: yes(p.compartir_socios), cv: old[CUENTA_COLUMNS.indexOf('cv')] || '', edad: p.age_band === '14_17' ? '14–17 (menor)' : '18+', avisos: yes(p.avisos) };
    row = CUENTA_COLUMNS.map(c => clean_(v[c] === undefined ? '' : String(v[c])));
  }
  tab.getRange(rowNum, 1, 1, CUENTA_COLUMNS.length).setValues([row]);
  if (at === -1 && !p.purge && !p.onlyCv) {
    const tipo = (p.roles || []).indexOf('voluntariado') !== -1 ? 'voluntariado' : 'otro';
    let copies = [];
    try { copies = routingEmails_(tipo); } catch (e) { console.error('Avisos: ' + e); }
    const lines = CUENTA_COLUMNS.map((c, i) => row[i] ? c + ': ' + row[i] : '').filter(Boolean).join('\n');
    MailApp.sendEmail({ to: CONFIG.NOTIFY_EMAIL, cc: copies.join(','), subject: (p.age_band === '14_17' ? '[MENOR 14–17] ' : '') + 'Nueva cuenta Inicia · nº ' + (p.member_no || '') + ' · ' + (p.display_name || ''),
      body: lines + '\n\nPestaña «Cuentas»: ' + ss.getUrl(), name: 'Web INICIA' });
    tgTeam_('👤 Nueva cuenta Inicia nº ' + (p.member_no || '') + ' · ' + (p.display_name || '') + ' · ' + list(p.roles));
  }
}

/* ---------- «Mi espacio» (personal area) ---------- */

const HORAS_COLUMNS = ['id', 'registrado', 'cuenta_id', 'n_miembro', 'nombre', 'email', 'fecha', 'horas', 'actividad', 'estado', 'validado_por', 'notas'];
const CERT_COLUMNS = ['codigo', 'fecha', 'cuenta_id', 'nombre', 'email', 'horas', 'pdf'];

/** Requests and donations of one e-mail across every request tab + that account's hours. Only what the person may see. */
function cuentaStatus_(email, userId) {
  const ss = sheet_();
  const mail = String(email || '').toLowerCase().trim();
  const iso = d => d instanceof Date ? Utilities.formatDate(d, 'Europe/Madrid', 'yyyy-MM-dd') : String(d || '').slice(0, 10);
  const requests = [];
  Object.keys(REQUEST_TABS).forEach(tipo => {
    const tab = ss.getSheetByName(REQUEST_TABS[tipo].tab);
    if (!tab || tab.getLastRow() < 2) return;
    const [head, ...rows] = tab.getDataRange().getValues();
    const col = k => head.indexOf(k);
    rows.forEach(r => {
      if (String(r[col('email')] || '').toLowerCase().trim() !== mail) return;
      requests.push({ ref: String(r[col('referencia')] || ''), tipo, fecha: iso(r[col('fecha')]), estado: String(r[col('estado')] || 'Nueva'),
        proyecto: col('proyecto') >= 0 ? String(r[col('proyecto')] || '') : '', modo: col('modo') >= 0 ? String(r[col('modo')] || '') : '' });
    });
  });
  requests.sort((a, b) => b.fecha.localeCompare(a.fecha));
  const hours = [];
  const h = ss.getSheetByName('Horas');
  if (h && h.getLastRow() > 1) h.getRange(2, 1, h.getLastRow() - 1, HORAS_COLUMNS.length).getValues()
    .forEach(r => { if (String(r[2]) === String(userId)) hours.push({ id: Number(r[0]), estado: String(r[9] || 'Pendiente') }); });
  return { requests: requests.slice(0, 200), hours };
}

/** Volunteer hours logged by the person: one row in «Horas»; the team writes «Validada» or «Rechazada» in «estado». */
function cuentaHours_(p) {
  const ss = sheet_();
  const tab = ss.getSheetByName('Horas') || ensureSheet_(ss, 'Horas', HORAS_COLUMNS);
  if (tab.getLastRow() === 1) tab.getRange('J2:J1000').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Pendiente', 'Validada', 'Rechazada'], true).build());
  if (p.delete) {
    const ids = tab.getLastRow() > 1 ? tab.getRange(2, 1, tab.getLastRow() - 1, 3).getValues() : [];
    const at = ids.findIndex(r => Number(r[0]) === Number(p.id) && String(r[2]) === String(p.user_id));
    if (at !== -1 && String(tab.getRange(at + 2, 10).getValue() || 'Pendiente') === 'Pendiente') tab.deleteRow(at + 2);
    return;
  }
  tab.appendRow([p.id, new Date(), p.user_id, p.member_no || '', p.name || '', p.email, p.day, p.hours, p.activity, 'Pendiente', '', '']);
  tgTeam_('⏱ Horas de voluntariado para validar · ' + (p.name || p.email) + ' · ' + p.hours + ' h · ' + p.day + ' · ' + p.activity);
}

const CERT_TEXT = {
  es: { subject: 'Tu certificado de voluntariado · Inicia Foundation', title: 'CERTIFICADO DE VOLUNTARIADO', body: (n, h, d1, d2) => `Inicia Foundation certifica que <b>${n}</b> ha colaborado como persona voluntaria en las actividades de la entidad, con un total de <b>${h} horas</b> validadas entre el ${d1} y el ${d2}.`, list: 'Actividades', mail: n => `Hola ${n}:\n\nTe enviamos tu certificado de voluntariado con las horas validadas por el equipo. Muchas gracias por tu tiempo y tu compromiso.\n\nInicia Foundation`, none: n => `Hola ${n}:\n\nTodavía no hay horas de voluntariado validadas en tu cuenta. En cuanto el equipo las revise podrás pedir tu certificado.\n\nInicia Foundation` },
  en: { subject: 'Your volunteering certificate · Inicia Foundation', title: 'VOLUNTEERING CERTIFICATE', body: (n, h, d1, d2) => `Inicia Foundation certifies that <b>${n}</b> has volunteered in the organisation's activities, with a total of <b>${h} hours</b> validated between ${d1} and ${d2}.`, list: 'Activities', mail: n => `Hello ${n},\n\nHere is your volunteering certificate with the hours validated by the team. Thank you very much for your time and commitment.\n\nInicia Foundation`, none: n => `Hello ${n},\n\nThere are no validated volunteering hours in your account yet. As soon as the team reviews them you will be able to request your certificate.\n\nInicia Foundation` },
  ru: { subject: 'Ваш сертификат волонтёра · Inicia Foundation', title: 'СЕРТИФИКАТ ВОЛОНТЁРА', body: (n, h, d1, d2) => `Inicia Foundation подтверждает, что <b>${n}</b> участвовал(а) как волонтёр в деятельности организации: всего <b>${h} ч.</b>, подтверждённых в период с ${d1} по ${d2}.`, list: 'Деятельность', mail: n => `Здравствуйте, ${n}!\n\nНаправляем вам сертификат волонтёра с часами, подтверждёнными командой. Большое спасибо за ваше время и участие.\n\nInicia Foundation`, none: n => `Здравствуйте, ${n}!\n\nВ вашем аккаунте пока нет подтверждённых волонтёрских часов. Как только команда их проверит, вы сможете запросить сертификат.\n\nInicia Foundation` },
  uk: { subject: 'Ваш сертифікат волонтера · Inicia Foundation', title: 'СЕРТИФІКАТ ВОЛОНТЕРА', body: (n, h, d1, d2) => `Inicia Foundation підтверджує, що <b>${n}</b> брав(ла) участь як волонтер у діяльності організації: загалом <b>${h} год</b>, підтверджених у період з ${d1} по ${d2}.`, list: 'Діяльність', mail: n => `Вітаємо, ${n}!\n\nНадсилаємо вам сертифікат волонтера з годинами, підтвердженими командою. Щиро дякуємо за ваш час і участь.\n\nInicia Foundation`, none: n => `Вітаємо, ${n}!\n\nУ вашому акаунті поки немає підтверджених волонтерських годин. Щойно команда їх перевірить, ви зможете запросити сертифікат.\n\nInicia Foundation` },
};

/** PDF certificate built ONLY from the hours validated in «Horas» (the server's copy is never trusted for this). */
function cuentaCertificate_(p) {
  const t = CERT_TEXT[p.lang] || CERT_TEXT.es;
  const name = p.name || p.email;
  const ss = sheet_();
  const tab = ss.getSheetByName('Horas');
  const rows = tab && tab.getLastRow() > 1 ? tab.getRange(2, 1, tab.getLastRow() - 1, HORAS_COLUMNS.length).getValues()
    .filter(r => String(r[2]) === String(p.user_id) && String(r[9]) === 'Validada') : [];
  const fmt = d => d instanceof Date ? Utilities.formatDate(d, 'Europe/Madrid', 'dd/MM/yyyy') : String(d).split('-').reverse().join('/');
  if (!rows.length) { MailApp.sendEmail({ to: p.email, subject: t.subject, body: t.none(name), name: CONFIG.ORG_NAME, replyTo: CONFIG.DIRECTIONS.voluntariado || CONFIG.NOTIFY_EMAIL }); return; }
  rows.sort((a, b) => String(a[6]).localeCompare(String(b[6])));
  const total = rows.reduce((s, r) => s + Number(r[7] || 0), 0);
  const code = 'CV-' + Utilities.formatDate(new Date(), 'Europe/Madrid', 'yyyyMMdd') + '-' + Math.random().toString(36).slice(2, 7).toUpperCase();
  const esc = v => String(v).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const html = `<div style="font-family:Arial,sans-serif;color:#1b2430;padding:40px;border:6px double #CFA449">
    <p style="color:#0B3A60;font-size:13px;letter-spacing:3px">INICIA FOUNDATION · ASOCIACIÓN INICIA FOUNDATION · NIF G05426242</p>
    <h1 style="color:#0B3A60;font-size:26px;margin:24px 0">${t.title}</h1>
    <p style="font-size:15px;line-height:1.7">${t.body(esc(name), total, fmt(rows[0][6]), fmt(rows[rows.length - 1][6]))}</p>
    <h3 style="color:#0B3A60;margin-top:24px">${t.list}</h3>
    <table style="width:100%;border-collapse:collapse;font-size:12px">${rows.map(r => `<tr><td style="border-bottom:1px solid #ddd;padding:4px">${fmt(r[6])}</td><td style="border-bottom:1px solid #ddd;padding:4px">${esc(r[8])}</td><td style="border-bottom:1px solid #ddd;padding:4px;text-align:right">${Number(r[7])} h</td></tr>`).join('')}</table>
    <p style="margin-top:32px;font-size:13px">Gijón, ${Utilities.formatDate(new Date(), 'Europe/Madrid', 'dd/MM/yyyy')}</p>
    <p style="font-size:13px"><b>Inicia Foundation</b><br>Av. Manuel Llaneza 68, 33208 Gijón (Asturias) · iniciafoundation.org</p>
    <p style="margin-top:24px;font-size:11px;color:#667">Código de verificación: ${code} · info@iniciafoundation.org</p></div>`;
  const pdf = HtmlService.createHtmlOutput(html).getBlob().getAs('application/pdf').setName(`${code} - ${name}.pdf`);
  const folders = DriveApp.getFoldersByName('INICIA — Certificados de voluntariado');
  const folder = folders.hasNext() ? folders.next() : DriveApp.createFolder('INICIA — Certificados de voluntariado');
  const file = folder.createFile(pdf);
  const reg = ss.getSheetByName('Certificados') || ensureSheet_(ss, 'Certificados', CERT_COLUMNS);
  reg.appendRow([code, new Date(), p.user_id, name, p.email, total, file.getUrl()]);
  MailApp.sendEmail({ to: p.email, bcc: CONFIG.NOTIFY_EMAIL, subject: t.subject, body: t.mail(name), attachments: [pdf], name: CONFIG.ORG_NAME, replyTo: CONFIG.DIRECTIONS.voluntariado || CONFIG.NOTIFY_EMAIL });
}

/* ---------- Status e-mails: when the team changes «estado» of a request, the person is told (and sees it in Mi espacio) ---------- */

const STATUS_TEXT = {
  es: { subject: ref => `Tu solicitud ${ref}: estado actualizado`, body: (n, ref, st) => `Hola ${n}:\n\nEl estado de tu solicitud ${ref} es ahora: ${st}.\n\nPuedes seguirla en tu cuenta: ${CONFIG.SITE_URL}/cuenta\n\nInicia Foundation`, st: { 'En curso': 'en curso', 'Cerrada': 'cerrada' } },
  en: { subject: ref => `Your request ${ref}: status updated`, body: (n, ref, st) => `Hello ${n},\n\nThe status of your request ${ref} is now: ${st}.\n\nYou can follow it in your account: ${CONFIG.SITE_URL}/en/cuenta\n\nInicia Foundation`, st: { 'En curso': 'in progress', 'Cerrada': 'closed' } },
  ru: { subject: ref => `Ваша заявка ${ref}: статус обновлён`, body: (n, ref, st) => `Здравствуйте, ${n}!\n\nСтатус вашей заявки ${ref}: ${st}.\n\nСледить за ней можно в аккаунте: ${CONFIG.SITE_URL}/ru/cuenta\n\nInicia Foundation`, st: { 'En curso': 'в работе', 'Cerrada': 'закрыта' } },
  uk: { subject: ref => `Ваша заявка ${ref}: статус оновлено`, body: (n, ref, st) => `Вітаємо, ${n}!\n\nСтатус вашої заявки ${ref}: ${st}.\n\nСтежити за нею можна в акаунті: ${CONFIG.SITE_URL}/uk/cuenta\n\nInicia Foundation`, st: { 'En curso': 'в роботі', 'Cerrada': 'закрита' } },
};

function ensureStatusTrigger_() {
  const cache = CacheService.getScriptCache();
  if (cache.get('status_trigger_ok')) return;
  if (!ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'onRequestStatusEdit')) ScriptApp.newTrigger('onRequestStatusEdit').forSpreadsheet(sheet_()).onEdit().create();
  cache.put('status_trigger_ok', '1', 21600);
}

/** Installable onEdit trigger of the requests sheet. Only the «estado» column of request tabs; «Nueva» is never announced. */
function onRequestStatusEdit(e) {
  try {
    if (!e || !e.range || e.range.getNumRows() !== 1 || e.range.getNumColumns() !== 1) return;
    const sheet = e.range.getSheet();
    const tipo = Object.keys(REQUEST_TABS).find(k => REQUEST_TABS[k].tab === sheet.getName());
    if (!tipo || e.range.getRow() < 2) return;
    const head = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    if (head[e.range.getColumn() - 1] !== 'estado') return;
    const estado = String(e.value || '').trim();
    if (!estado || estado === 'Nueva' || estado === String(e.oldValue || '')) return;
    const row = sheet.getRange(e.range.getRow(), 1, 1, head.length).getValues()[0];
    const get = k => row[head.indexOf(k)];
    const email = String(get('email') || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || get('mandato')) return; // SEPA rows: bank matters are handled personally
    const t = STATUS_TEXT[String(get('idioma') || 'es')] || STATUS_TEXT.es;
    const name = String(get('nombre') || '').split(' ')[0];
    MailApp.sendEmail({ to: email, subject: t.subject(get('referencia')), body: t.body(name, get('referencia'), t.st[estado] || estado), name: CONFIG.ORG_NAME, replyTo: CONFIG.DIRECTIONS[tipo] || CONFIG.NOTIFY_EMAIL });
  } catch (err) { console.error('onRequestStatusEdit: ' + err); }
}

/* ---------- Alerts: a new opportunity is e-mailed to accounts that asked for alerts in that area ---------- */

function sendOpportunityAlerts_() {
  const ss = sheet_();
  const tab = ss.getSheetByName('Oportunidades');
  const acc = ss.getSheetByName('Cuentas');
  if (!tab || tab.getLastRow() < 2 || !acc || acc.getLastRow() < 2) return;
  const head = tab.getRange(1, 1, 1, tab.getLastColumn()).getValues()[0];
  const col = k => head.indexOf(k);
  if (col('avisado') < 0) return;
  const data = tab.getRange(2, 1, tab.getLastRow() - 1, head.length).getValues();
  const ah = acc.getRange(1, 1, 1, acc.getLastColumn()).getValues()[0];
  const people = acc.getRange(2, 1, acc.getLastRow() - 1, ah.length).getValues()
    .filter(r => r[ah.indexOf('avisos')] === 'sí' && !/borrad|baja/.test(String(r[ah.indexOf('estado')])) && r[ah.indexOf('email')]);
  data.forEach((r, i) => {
    if (r[col('publicar')] !== true || r[col('avisado')] || !r[col('titulo')]) return;
    const area = String(r[col('area')] || '').toLowerCase().trim();
    const to = people.filter(p => !area || String(p[ah.indexOf('areas')]).toLowerCase().indexOf(area) !== -1).map(p => String(p[ah.indexOf('email')]));
    const text = `${r[col('titulo')]}\n\n${r[col('descripcion')] || ''}${r[col('lugar')] ? '\n\n📍 ' + r[col('lugar')] : ''}${r[col('modalidad')] ? ' · ' + r[col('modalidad')] : ''}\n\n👉 ${CONFIG.SITE_URL}/cuenta#oportunidades\n\n—\nRecibes este aviso porque lo activaste en tu cuenta Inicia. Puedes desactivarlo en ${CONFIG.SITE_URL}/cuenta`;
    for (let k = 0; k < to.length; k += 40) MailApp.sendEmail({ to: CONFIG.NOTIFY_EMAIL, bcc: to.slice(k, k + 40).join(','), subject: 'Nueva oportunidad en Inicia: ' + String(r[col('titulo')]).slice(0, 80), body: text, name: CONFIG.ORG_NAME, replyTo: CONFIG.DIRECTIONS.voluntariado || CONFIG.NOTIFY_EMAIL });
    tab.getRange(i + 2, col('avisado') + 1).setValue(new Date());
  });
}
