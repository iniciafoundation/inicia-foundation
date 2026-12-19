import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { Award, BadgeCheck, Bell, CalendarClock, Clock, Copy, FileText, Gift, HandCoins, HeartHandshake, Inbox, Link2, Medal, Rocket, Share2, Sparkles, Star, Trash2, Trophy, Users } from "lucide-react";
import { useSiteContent, type Opportunity } from "@/lib/content";
import { makeReference, sendRequest } from "@/lib/requests";
import type { Locale } from "@/lib/i18n";

/**
 * «Mi espacio» — the personal area of a Cuenta Inicia, mixing what works in large organisations:
 * the volunteer portal of Red Cross (opportunities, logged hours, certificate), the donor area of UNICEF / Amnesty
 * (my donations, receipts, alerts) and LinkedIn (profile, badges, invitations).
 * Data: /api/cuenta.php (own server) + the organisation's sheet (status of requests, validated hours, opportunities).
 */

type Req = { ref: string; tipo: string; fecha: string; estado: string; proyecto?: string; modo?: string };
type Hour = { id: number; day: string; hours: number; activity: string; status: string };
type Dash = { requests: Req[]; hours: Hour[]; referrals: number; ref_code: string; status_at: string | null; refreshing: boolean };
type U = { email: string; display_name: string; phone: string; city: string; skills: string; bio: string; areas: string[]; networks: string[]; member_no: number | null; consents: Record<string, boolean>; age_band: string; created_at?: string };

type Lang = "es" | "en" | "ru" | "uk";

/** «Espacio Inicia»: donations by personal code, volunteer points and rewards, time bank and draws.
 *  Separate app of the organisation; opens already signed in through «Entrar con Inicia» (no second account). */
const ESPACIO = "https://inicia-bank.onrender.com/v1/auth/sso/start?to=";
const ESPACIO_COPY: Record<Lang, { title: string; intro: string; cards: [string, string, string][] }> = {
  es: { title: "Más en tu espacio", intro: "Con tu misma cuenta, sin registrarte otra vez.", cards: [
    ["donate", "Donar", "Tu código de donante para Bizum o transferencia y el historial de tus donaciones."],
    ["volunteer", "Puntos y recompensas", "Cada hora validada suma 10 puntos. Canjéalos por formación, certificados y más."],
    ["time", "Banco de tiempo", "Ofrece lo que sabes hacer y pide ayuda: una hora vale una hora."],
    ["draws", "Sorteos", "Participa en los sorteos de Inicia Foundation."]] },
  en: { title: "More in your space", intro: "Same account, no need to sign up again.", cards: [
    ["donate", "Donate", "Your donor code for Bizum or bank transfer and your donation history."],
    ["volunteer", "Points and rewards", "Each validated hour adds 10 points. Exchange them for training, certificates and more."],
    ["time", "Time bank", "Offer what you can do and ask for help: one hour is worth one hour."],
    ["draws", "Draws", "Take part in Inicia Foundation draws."]] },
  ru: { title: "Ещё в вашем пространстве", intro: "Тот же аккаунт, без новой регистрации.", cards: [
    ["donate", "Пожертвовать", "Ваш код донора для Bizum или перевода и история пожертвований."],
    ["volunteer", "Баллы и награды", "Каждый подтверждённый час — 10 баллов. Обменивайте их на обучение, сертификаты и другое."],
    ["time", "Банк времени", "Предлагайте то, что умеете, и просите помощи: час равен часу."],
    ["draws", "Розыгрыши", "Участвуйте в розыгрышах Inicia Foundation."]] },
  uk: { title: "Ще у вашому просторі", intro: "Той самий акаунт, без нової реєстрації.", cards: [
    ["donate", "Пожертвувати", "Ваш код донора для Bizum або переказу та історія пожертв."],
    ["volunteer", "Бали й нагороди", "Кожна підтверджена година — 10 балів. Обмінюйте їх на навчання, сертифікати тощо."],
    ["time", "Банк часу", "Пропонуйте те, що вмієте, і просіть допомоги: година дорівнює годині."],
    ["draws", "Розіграші", "Беріть участь у розіграшах Inicia Foundation."]] },
};
const ESPACIO_ICONS: Record<string, typeof HandCoins> = { donate: HandCoins, volunteer: Medal, time: Clock, draws: Gift };
const C = {
  es: { title: "Mi espacio", level: "Nivel", next: (n: string, h: number) => `Te faltan ${h} h validadas para «${n}»`, top: "Has alcanzado el nivel más alto. ¡Gracias!",
    levels: ["Recién llegado/a", "Colaborador/a", "Activista", "Embajador/a Inicia"], badges: "Insignias", locked: "Por conseguir",
    badgeNames: { welcome: "Bienvenida", profile: "Perfil completo", first: "Primera solicitud", h10: "10 horas", h50: "50 horas", h100: "100 horas", ambassador: "Embajador/a digital", connected: "Conectado/a", donor: "Donante" },
    tabs: { requests: "Mis solicitudes", opps: "Oportunidades", hours: "Mis horas", donations: "Mis donaciones", invite: "Invita", alerts: "Avisos" },
    reqEmpty: "Todavía no hay solicitudes con tu correo. Cuando envíes un formulario de la web, aparecerá aquí con su estado.", updating: "Actualizando estados…", updated: "Actualizado",
    steps: ["Recibida", "En curso", "Cerrada"], tipos: { ayuda: "Ayuda", voluntariado: "Voluntariado", organizacion: "Organización", donar: "Donación / socio", otro: "Consulta", aprender: "Laboratorio · Aprender", ensenar: "Laboratorio · Enseñar", colabora_lab: "Laboratorio · Colaborar", cursos_cyl: "Cursos CyL · Participante", cursos_cyl_docente: "Cursos CyL · Formador/a", economia: "Economía social", idea: "Idea" } as Record<string, string>,
    oppsEmpty: "Ahora mismo no hay oportunidades publicadas. Activa los avisos y te escribiremos cuando haya una de tus áreas.", interested: "Me interesa", sent: "¡Enviado! El equipo lo verá en tu solicitud.", forYou: "Para tus áreas",
    hoursIntro: "Apunta el tiempo que dedicas como voluntario/a. El equipo lo valida y con las horas validadas puedes pedir tu certificado en PDF.",
    day: "Fecha", hours: "Horas", activity: "Qué hiciste", add: "Añadir horas", validated: "validadas", pending: "pendientes", status: { pendiente: "Pendiente", validada: "Validada", rechazada: "No validada" } as Record<string, string>,
    cert: "Pedir certificado (PDF)", certSent: "Te enviaremos el certificado por correo con las horas validadas.", hoursEmpty: "Aún no has apuntado horas.",
    donEmpty: "No vemos donaciones ni cuotas con tu correo.", donate: "Hacer una donación", receipt: "Pedir justificante", receiptSent: "Petición enviada: el equipo revisará el ingreso y te escribirá.",
    receiptNote: "Los justificantes los emite el equipo después de comprobar el ingreso.",
    inviteIntro: "Comparte tu enlace personal. Cuando alguien cree su cuenta con él, sumará a tu contador. Con 3 personas consigues la insignia «Embajador/a digital».",
    copied: "Enlace copiado", copy: "Copiar enlace", share: "Compartir", invited: "personas se han unido con tu enlace", shareText: "Me he unido a Inicia Foundation. Si quieres colaborar o necesitas apoyo, crea tu cuenta aquí:",
    alertsIntro: "Elige qué quieres recibir por correo. Puedes cambiarlo cuando quieras.", alertOpps: "Avisos de nuevas oportunidades en mis áreas", alertNews: "Noticias de Inicia Foundation",
    telegram: "Únete también a la comunidad en Telegram para recibir avisos al momento.", errors: { day: "Revisa la fecha (no puede ser futura).", hours: "Indica entre 0,5 y 12 horas y qué hiciste.", rate: "Demasiadas peticiones hoy. Inténtalo mañana.", server: "Algo ha fallado. Inténtalo de nuevo." } as Record<string, string> },
  en: { title: "My space", level: "Level", next: (n: string, h: number) => `${h} more validated hours to reach «${n}»`, top: "You have reached the highest level. Thank you!",
    levels: ["Newcomer", "Collaborator", "Activist", "Inicia Ambassador"], badges: "Badges", locked: "To earn",
    badgeNames: { welcome: "Welcome", profile: "Complete profile", first: "First request", h10: "10 hours", h50: "50 hours", h100: "100 hours", ambassador: "Digital ambassador", connected: "Connected", donor: "Donor" },
    tabs: { requests: "My requests", opps: "Opportunities", hours: "My hours", donations: "My donations", invite: "Invite", alerts: "Alerts" },
    reqEmpty: "There are no requests with your e-mail yet. When you send a form on the website, it will appear here with its status.", updating: "Updating statuses…", updated: "Updated",
    steps: ["Received", "In progress", "Closed"], tipos: { ayuda: "Help", voluntariado: "Volunteering", organizacion: "Organisation", donar: "Donation / member", otro: "Enquiry", aprender: "Lab · Learn", ensenar: "Lab · Teach", colabora_lab: "Lab · Collaborate", cursos_cyl: "Courses CyL · Participant", cursos_cyl_docente: "Courses CyL · Trainer", economia: "Social economy", idea: "Idea" } as Record<string, string>,
    oppsEmpty: "There are no opportunities published right now. Turn on alerts and we will write to you when there is one in your areas.", interested: "I'm interested", sent: "Sent! The team will see it in your request.", forYou: "For your areas",
    hoursIntro: "Log the time you give as a volunteer. The team validates it, and with validated hours you can request your PDF certificate.",
    day: "Date", hours: "Hours", activity: "What you did", add: "Add hours", validated: "validated", pending: "pending", status: { pendiente: "Pending", validada: "Validated", rechazada: "Not validated" } as Record<string, string>,
    cert: "Request certificate (PDF)", certSent: "We will e-mail you the certificate with your validated hours.", hoursEmpty: "You have not logged any hours yet.",
    donEmpty: "We don't see donations or membership fees with your e-mail.", donate: "Make a donation", receipt: "Request a receipt", receiptSent: "Request sent: the team will check the payment and write to you.",
    receiptNote: "Receipts are issued by the team after checking the payment.",
    inviteIntro: "Share your personal link. When someone creates their account with it, it adds to your counter. With 3 people you earn the «Digital ambassador» badge.",
    copied: "Link copied", copy: "Copy link", share: "Share", invited: "people have joined with your link", shareText: "I've joined Inicia Foundation. If you want to help or need support, create your account here:",
    alertsIntro: "Choose what you want to receive by e-mail. You can change it at any time.", alertOpps: "Alerts about new opportunities in my areas", alertNews: "Inicia Foundation news",
    telegram: "Also join the Telegram community to get alerts instantly.", errors: { day: "Check the date (it cannot be in the future).", hours: "Enter between 0.5 and 12 hours and what you did.", rate: "Too many requests today. Try tomorrow.", server: "Something went wrong. Try again." } as Record<string, string> },
  ru: { title: "Моё пространство", level: "Уровень", next: (n: string, h: number) => `До уровня «${n}» осталось ${h} подтверждённых ч.`, top: "Вы достигли высшего уровня. Спасибо!",
    levels: ["Новичок", "Участник", "Активист", "Посол Inicia"], badges: "Значки", locked: "Ещё впереди",
    badgeNames: { welcome: "Добро пожаловать", profile: "Профиль заполнен", first: "Первая заявка", h10: "10 часов", h50: "50 часов", h100: "100 часов", ambassador: "Цифровой посол", connected: "На связи", donor: "Донор" },
    tabs: { requests: "Мои заявки", opps: "Возможности", hours: "Мои часы", donations: "Мои пожертвования", invite: "Пригласить", alerts: "Уведомления" },
    reqEmpty: "Заявок с вашей почтой пока нет. Когда вы отправите форму на сайте, она появится здесь со статусом.", updating: "Обновляем статусы…", updated: "Обновлено",
    steps: ["Получена", "В работе", "Закрыта"], tipos: { ayuda: "Помощь", voluntariado: "Волонтёрство", organizacion: "Организация", donar: "Пожертвование / членство", otro: "Вопрос", aprender: "Лаборатория · Учиться", ensenar: "Лаборатория · Учить", colabora_lab: "Лаборатория · Сотрудничать", cursos_cyl: "Курсы CyL · Участник", cursos_cyl_docente: "Курсы CyL · Преподаватель", economia: "Социальная экономика", idea: "Идея" } as Record<string, string>,
    oppsEmpty: "Сейчас опубликованных возможностей нет. Включите уведомления, и мы напишем, когда появится что-то по вашим направлениям.", interested: "Мне интересно", sent: "Отправлено! Команда увидит это в вашей заявке.", forYou: "По вашим направлениям",
    hoursIntro: "Отмечайте время, которое вы уделяете волонтёрству. Команда подтверждает часы, и по подтверждённым часам можно запросить сертификат в PDF.",
    day: "Дата", hours: "Часы", activity: "Что вы делали", add: "Добавить часы", validated: "подтверждено", pending: "на проверке", status: { pendiente: "На проверке", validada: "Подтверждено", rechazada: "Не подтверждено" } as Record<string, string>,
    cert: "Запросить сертификат (PDF)", certSent: "Мы пришлём сертификат с подтверждёнными часами на почту.", hoursEmpty: "Вы ещё не отметили часы.",
    donEmpty: "Пожертвований или членских взносов с вашей почтой не найдено.", donate: "Сделать пожертвование", receipt: "Запросить подтверждение", receiptSent: "Запрос отправлен: команда проверит поступление и напишет вам.",
    receiptNote: "Подтверждения выдаёт команда после проверки поступления.",
    inviteIntro: "Поделитесь личной ссылкой. Когда кто-то создаст аккаунт по ней, это отразится в вашем счётчике. За 3 человек вы получите значок «Цифровой посол».",
    copied: "Ссылка скопирована", copy: "Скопировать ссылку", share: "Поделиться", invited: "человек присоединились по вашей ссылке", shareText: "Я присоединился(-ась) к Inicia Foundation. Если хотите помогать или нужна поддержка, создайте аккаунт здесь:",
    alertsIntro: "Выберите, что получать по почте. Изменить можно в любой момент.", alertOpps: "Уведомления о новых возможностях по моим направлениям", alertNews: "Новости Inicia Foundation",
    telegram: "Присоединяйтесь и к сообществу в Telegram, чтобы получать уведомления сразу.", errors: { day: "Проверьте дату (она не может быть в будущем).", hours: "Укажите от 0,5 до 12 часов и что вы делали.", rate: "Слишком много запросов сегодня. Попробуйте завтра.", server: "Что-то пошло не так. Попробуйте ещё раз." } as Record<string, string> },
  uk: { title: "Мій простір", level: "Рівень", next: (n: string, h: number) => `До рівня «${n}» залишилося ${h} підтверджених год`, top: "Ви досягли найвищого рівня. Дякуємо!",
    levels: ["Новачок", "Учасник", "Активіст", "Посол Inicia"], badges: "Значки", locked: "Ще попереду",
    badgeNames: { welcome: "Ласкаво просимо", profile: "Профіль заповнено", first: "Перша заявка", h10: "10 годин", h50: "50 годин", h100: "100 годин", ambassador: "Цифровий посол", connected: "На зв’язку", donor: "Донор" },
    tabs: { requests: "Мої заявки", opps: "Можливості", hours: "Мої години", donations: "Мої пожертви", invite: "Запросити", alerts: "Сповіщення" },
    reqEmpty: "Заявок із вашою поштою поки немає. Коли ви надішлете форму на сайті, вона з’явиться тут зі статусом.", updating: "Оновлюємо статуси…", updated: "Оновлено",
    steps: ["Отримано", "У роботі", "Закрито"], tipos: { ayuda: "Допомога", voluntariado: "Волонтерство", organizacion: "Організація", donar: "Пожертва / членство", otro: "Питання", aprender: "Лабораторія · Навчатися", ensenar: "Лабораторія · Навчати", colabora_lab: "Лабораторія · Співпрацювати", cursos_cyl: "Курси CyL · Учасник", cursos_cyl_docente: "Курси CyL · Викладач", economia: "Соціальна економіка", idea: "Ідея" } as Record<string, string>,
    oppsEmpty: "Зараз опублікованих можливостей немає. Увімкніть сповіщення, і ми напишемо, коли з’явиться щось за вашими напрямами.", interested: "Мені цікаво", sent: "Надіслано! Команда побачить це у вашій заявці.", forYou: "За вашими напрямами",
    hoursIntro: "Позначайте час, який ви приділяєте волонтерству. Команда підтверджує години, і за підтвердженими годинами можна запросити сертифікат у PDF.",
    day: "Дата", hours: "Години", activity: "Що ви робили", add: "Додати години", validated: "підтверджено", pending: "на перевірці", status: { pendiente: "На перевірці", validada: "Підтверджено", rechazada: "Не підтверджено" } as Record<string, string>,
    cert: "Запросити сертифікат (PDF)", certSent: "Ми надішлемо сертифікат із підтвердженими годинами на пошту.", hoursEmpty: "Ви ще не позначили години.",
    donEmpty: "Пожертв або членських внесків із вашою поштою не знайдено.", donate: "Зробити пожертву", receipt: "Запросити підтвердження", receiptSent: "Запит надіслано: команда перевірить надходження й напише вам.",
    receiptNote: "Підтвердження видає команда після перевірки надходження.",
    inviteIntro: "Поділіться особистим посиланням. Коли хтось створить акаунт за ним, це відобразиться у вашому лічильнику. За 3 людей ви отримаєте значок «Цифровий посол».",
    copied: "Посилання скопійовано", copy: "Скопіювати посилання", share: "Поділитися", invited: "людей приєдналися за вашим посиланням", shareText: "Я приєднався(-лася) до Inicia Foundation. Якщо хочете допомагати або потрібна підтримка, створіть акаунт тут:",
    alertsIntro: "Оберіть, що отримувати поштою. Змінити можна будь-коли.", alertOpps: "Сповіщення про нові можливості за моїми напрямами", alertNews: "Новини Inicia Foundation",
    telegram: "Долучайтеся й до спільноти в Telegram, щоб отримувати сповіщення одразу.", errors: { day: "Перевірте дату (вона не може бути в майбутньому).", hours: "Вкажіть від 0,5 до 12 годин і що ви робили.", rate: "Забагато запитів сьогодні. Спробуйте завтра.", server: "Щось пішло не так. Спробуйте ще раз." } as Record<string, string> },
};

async function call<T>(action: string, body?: unknown): Promise<T & { ok?: boolean; error?: string }> {
  try {
    const res = await fetch(`/api/cuenta.php?a=${action}`, { method: body === undefined ? "GET" : "POST", credentials: "same-origin", headers: { "X-Inicia": "1", ...(body === undefined ? {} : { "Content-Type": "application/json" }) }, body: body === undefined ? undefined : JSON.stringify(body) });
    return await res.json();
  } catch { return { ok: false, error: "server" } as T & { ok: boolean; error: string }; }
}

const box = "rounded-3xl border border-[#D6B25E]/20 bg-[#0C1320] p-6 md:p-8";
const inp = "mt-1 w-full rounded-xl border border-[#D6B25E]/25 bg-[#0A1424] px-3 py-2.5 text-[#EEE7D7] focus:border-[#D6B25E] focus:outline-none";
const stepIndex = (estado: string) => (/cerrad/i.test(estado) ? 2 : /curso|revis/i.test(estado) ? 1 : 0);

export function MiEspacio({ user, locale, onUser, telegram }: { user: U; locale: Locale; onUser: (u: any) => void; telegram: string }) {
  const lang: Lang = (["es", "en", "ru", "uk"].includes(locale) ? locale : "es") as Lang;
  const t = C[lang];
  const [dash, setDash] = useState<Dash | null>(null);
  const [tab, setTab] = useState<keyof typeof C.es.tabs>(() => (typeof window !== "undefined" && window.location.hash === "#oportunidades" ? "opps" : "requests"));
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const [h, setH] = useState({ day: new Date().toISOString().slice(0, 10), hours: "2", activity: "" });
  const [sentOpp, setSentOpp] = useState<string[]>([]);
  const content = useSiteContent();
  const opps: Opportunity[] = content.data.opportunities ?? [];

  const load = async () => { const r = await call<Dash>("dashboard"); if (r.ok) setDash(r as Dash); return r; };
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    load().then(r => { if ((r as Dash).refreshing) timer = setTimeout(load, 6000); }); // fresh statuses arrive from the sheet in a few seconds
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const validated = (dash?.hours ?? []).filter(x => x.status === "validada").reduce((s, x) => s + Number(x.hours), 0);
  const pendingH = (dash?.hours ?? []).filter(x => x.status === "pendiente").reduce((s, x) => s + Number(x.hours), 0);
  const requests = dash?.requests ?? [];
  const donations = requests.filter(r => r.tipo === "donar");
  const refs = dash?.referrals ?? 0;
  const profileDone = Boolean(user.phone && user.city && user.skills && user.areas.length);

  // Levels and badges (computed from real activity only).
  const levelIdx = validated >= 50 || refs >= 5 ? 3 : validated >= 20 ? 2 : requests.length > 0 || validated > 0 ? 1 : 0;
  const nextGoal = levelIdx === 0 ? null : levelIdx === 1 ? 20 - validated : levelIdx === 2 ? 50 - validated : null;
  const badges: [keyof typeof t.badgeNames, boolean, typeof Star][] = [
    ["welcome", true, Sparkles], ["profile", profileDone, BadgeCheck], ["first", requests.length > 0, Inbox], ["h10", validated >= 10, Clock],
    ["h50", validated >= 50, Medal], ["h100", validated >= 100, Trophy], ["ambassador", refs >= 3, Rocket], ["connected", user.networks.length >= 3, Share2], ["donor", donations.length > 0, HeartHandshake],
  ];

  const refLink = dash?.ref_code ? `https://iniciafoundation.org${lang === "es" ? "" : `/${lang}`}/cuenta?modo=crear&ref=${dash.ref_code}` : "";
  const myOpps = useMemo(() => opps.filter(o => o.idioma === "todos" || o.idioma === lang || !o.idioma), [opps, lang]);
  const isMine = (o: Opportunity) => !o.area || user.areas.includes(o.area);

  const err = (code?: string) => setNote({ ok: false, text: t.errors[code ?? "server"] ?? t.errors.server });

  async function addHours(e: FormEvent) {
    e.preventDefault(); setNote(null);
    const r = await call<Dash>("hours_add", { day: h.day, hours: Number(String(h.hours).replace(",", ".")), activity: h.activity });
    if (r.ok) { setDash(r as Dash); setH({ ...h, activity: "" }); } else err(r.error);
  }
  async function delHours(id: number) { const r = await call<Dash>("hours_del", { id }); if (r.ok) setDash(r as Dash); }
  async function certificate() { const r = await call("certificate", { lang }); setNote(r.ok ? { ok: true, text: t.certSent } : { ok: false, text: t.errors[r.error ?? "server"] ?? t.errors.server }); }
  async function receipt(ref: string) { const r = await call("receipt", { ref }); setNote(r.ok ? { ok: true, text: t.receiptSent } : { ok: false, text: t.errors[r.error ?? "server"] ?? t.errors.server }); }
  async function interested(o: Opportunity) {
    try {
      await sendRequest({ referencia: makeReference(), tipo: "voluntariado", nombre: user.display_name, email: user.email, telefono: user.phone, ciudad: user.city, idioma: lang,
        proyecto: `Oportunidad: ${o.titulo}`, mensaje: `Interés desde Mi espacio (cuenta nº ${user.member_no ?? ""}) en la oportunidad «${o.titulo}» (${o.fecha || "sin fecha"}).`, mayor_18: user.age_band === "14_17" ? "no" : "sí", pagina: "/cuenta#oportunidades" });
      setSentOpp(s => [...s, o.titulo]);
    } catch { err("server"); }
  }
  async function toggle(type: "opportunity_alerts" | "newsletter", granted: boolean) {
    const r = await call<{ user: unknown }>("consent", { type, granted });
    if (r.ok && r.user) onUser(r.user);
  }
  const copy = async () => { try { await navigator.clipboard.writeText(refLink); setNote({ ok: true, text: t.copied }); } catch { /* ignore */ } };
  const share = async () => { try { if (navigator.share) await navigator.share({ title: "Inicia Foundation", text: t.shareText, url: refLink }); else await copy(); } catch { /* cancelled */ } };

  const Tab = ({ k, icon, children }: { k: keyof typeof C.es.tabs; icon: ReactNode; children: ReactNode }) =>
    <button type="button" role="tab" aria-selected={tab === k} onClick={() => { setTab(k); setNote(null); }} className={`inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-bold ring-1 transition ${tab === k ? "bg-[#D6B25E] text-[#120D05] ring-[#D6B25E]" : "text-slate-200 ring-[#D6B25E]/30 hover:ring-[#D6B25E]"}`}>{icon}{children}</button>;

  return <section aria-label={t.title} className="space-y-6">
    {/* Level and badges */}
    <div className={`${box} bg-gradient-to-br from-[#0C1320] via-[#101B2E] to-[#1A1426]`}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4"><div className="rounded-2xl bg-[#D6B25E]/15 p-3 text-[#F0D893]"><Award className="h-9 w-9" /></div>
          <div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#D6B25E]">{t.level} {levelIdx + 1}/4</p><p className="font-serif text-3xl">{t.levels[levelIdx]}</p>
            <p className="mt-1 text-sm text-slate-400">{nextGoal !== null && nextGoal > 0 ? t.next(t.levels[levelIdx + 1], Math.ceil(nextGoal)) : levelIdx === 3 ? t.top : ""}</p></div></div>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div><p className="font-serif text-3xl text-[#F0D893]">{validated}</p><p className="text-[11px] uppercase tracking-wider text-slate-400">h {t.validated}</p></div>
          <div><p className="font-serif text-3xl text-[#F0D893]">{requests.length}</p><p className="text-[11px] uppercase tracking-wider text-slate-400">{t.tabs.requests}</p></div>
          <div><p className="font-serif text-3xl text-[#F0D893]">{refs}</p><p className="text-[11px] uppercase tracking-wider text-slate-400">{t.tabs.invite}</p></div>
        </div>
      </div>
      <p className="mt-6 text-xs font-bold uppercase tracking-[.16em] text-[#D6B25E]">{t.badges}</p>
      <ul className="mt-3 flex flex-wrap gap-2">{badges.map(([k, on, Icon]) => <li key={k} title={on ? t.badgeNames[k] : `${t.badgeNames[k]} · ${t.locked}`} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ${on ? "bg-[#D6B25E]/15 text-[#F0D893] ring-[#D6B25E]/60" : "text-slate-400 ring-slate-700 grayscale"}`}><Icon className="h-3.5 w-3.5" />{t.badgeNames[k]}</li>)}</ul>
    </div>

    {/* «Espacio Inicia» — same account, opens signed in */}
    <div className={box}>
      <p className="text-xs font-bold uppercase tracking-[.16em] text-[#D6B25E]">{ESPACIO_COPY[lang].title}</p>
      <p className="mt-1 text-sm text-slate-400">{ESPACIO_COPY[lang].intro}</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">{ESPACIO_COPY[lang].cards.map(([k, name, text]) => { const Icon = ESPACIO_ICONS[k];
        return <li key={k}><a href={ESPACIO + k} className="flex h-full gap-3 rounded-2xl bg-[#0A1424] p-4 ring-1 ring-[#D6B25E]/20 transition hover:ring-[#D6B25E]">
          <Icon className="mt-0.5 h-6 w-6 shrink-0 text-[#F0D893]" /><span><span className="block font-bold text-slate-100">{name}</span><span className="mt-1 block text-sm text-slate-400">{text}</span></span></a></li>; })}</ul>
    </div>

    <div role="tablist" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
      <Tab k="requests" icon={<Inbox className="h-4 w-4" />}>{t.tabs.requests}</Tab>
      <Tab k="opps" icon={<Sparkles className="h-4 w-4" />}>{t.tabs.opps}{myOpps.length > 0 && <span className="rounded-full bg-[#120D05]/20 px-1.5 text-xs">{myOpps.length}</span>}</Tab>
      <Tab k="hours" icon={<Clock className="h-4 w-4" />}>{t.tabs.hours}</Tab>
      <Tab k="donations" icon={<HandCoins className="h-4 w-4" />}>{t.tabs.donations}</Tab>
      <Tab k="invite" icon={<Users className="h-4 w-4" />}>{t.tabs.invite}</Tab>
      <Tab k="alerts" icon={<Bell className="h-4 w-4" />}>{t.tabs.alerts}</Tab>
    </div>
    {note && <p role="status" className={`rounded-xl px-4 py-3 text-sm ${note.ok ? "bg-emerald-900/40 text-emerald-200" : "bg-red-900/40 text-red-200"}`}>{note.text}</p>}

    {tab === "requests" && <div className={box}>
      <p className="mb-4 text-xs text-slate-400">{dash?.refreshing ? t.updating : dash?.status_at ? `${t.updated}: ${new Date(dash.status_at).toLocaleString(lang)}` : ""}</p>
      {requests.length === 0 ? <p className="text-slate-300">{t.reqEmpty}</p> : <ul className="space-y-4">{requests.map(r => { const i = stepIndex(r.estado); return <li key={r.ref + r.fecha} className="rounded-2xl bg-[#0A1424] p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2"><p className="font-semibold">{t.tipos[r.tipo] ?? r.tipo}{r.proyecto ? ` · ${r.proyecto}` : ""}</p><p className="text-xs text-slate-400">{r.ref} · {r.fecha}</p></div>
        <ol className="mt-3 grid grid-cols-3 gap-2">{t.steps.map((s, k) => <li key={s} className="text-center"><div className={`h-1.5 rounded-full ${k <= i ? "bg-[#D6B25E]" : "bg-slate-700"}`} /><p className={`mt-1 text-[11px] font-semibold ${k <= i ? "text-[#F0D893]" : "text-slate-400"}`}>{s}</p></li>)}</ol>
      </li>; })}</ul>}
    </div>}

    {tab === "opps" && <div id="oportunidades" className={box}>
      {myOpps.length === 0 ? <p className="text-slate-300">{t.oppsEmpty}</p> : <ul className="grid gap-4 md:grid-cols-2">{[...myOpps].sort((a, b) => Number(isMine(b)) - Number(isMine(a))).map(o => <li key={o.titulo + o.fecha} className="flex flex-col rounded-2xl bg-[#0A1424] p-5 ring-1 ring-[#D6B25E]/15">
        {isMine(o) && user.areas.length > 0 && <span className="mb-2 w-fit rounded-full bg-[#D6B25E]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#F0D893]">{t.forYou}</span>}
        <p className="font-serif text-xl">{o.titulo}</p>
        <p className="mt-1 text-xs text-slate-400">{[o.fecha, o.lugar, o.modalidad].filter(Boolean).join(" · ")}</p>
        {o.descripcion && <p className="mt-3 text-sm leading-6 text-slate-300">{o.descripcion}</p>}
        <div className="mt-4 flex flex-wrap gap-3">{sentOpp.includes(o.titulo) ? <p className="text-sm font-semibold text-emerald-300">{t.sent}</p>
          : <button type="button" onClick={() => interested(o)} className="inline-flex items-center gap-2 rounded-full bg-[#D6B25E] px-4 py-2 text-sm font-bold text-[#120D05]"><HeartHandshake className="h-4 w-4" />{t.interested}</button>}
          {o.enlace && <a href={o.enlace} className="text-sm font-semibold text-[#F0D893] underline" target={o.enlace.startsWith("http") ? "_blank" : undefined} rel="noopener">+ info</a>}</div>
      </li>)}</ul>}
    </div>}

    {tab === "hours" && <div className={box}>
      <p className="text-sm leading-6 text-slate-300">{t.hoursIntro}</p>
      <form onSubmit={addHours} className="mt-5 grid gap-3 md:grid-cols-[150px_110px_1fr_auto] md:items-end">
        <label className="text-sm font-semibold text-slate-200">{t.day}<input type="date" required max={new Date().toISOString().slice(0, 10)} value={h.day} onChange={e => setH({ ...h, day: e.target.value })} className={inp} /></label>
        <label className="text-sm font-semibold text-slate-200">{t.hours}<input type="number" required min={0.5} max={12} step={0.5} value={h.hours} onChange={e => setH({ ...h, hours: e.target.value })} className={inp} /></label>
        <label className="text-sm font-semibold text-slate-200">{t.activity}<input required minLength={3} maxLength={300} value={h.activity} onChange={e => setH({ ...h, activity: e.target.value })} className={inp} /></label>
        <button className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#D6B25E] px-5 font-bold text-[#120D05]"><CalendarClock className="h-4 w-4" />{t.add}</button>
      </form>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#D6B25E]/15 pt-5">
        <p className="text-sm text-slate-300"><b className="text-[#F0D893]">{validated} h</b> {t.validated} · {pendingH} h {t.pending}</p>
        <button type="button" onClick={certificate} disabled={validated <= 0} className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#F0D893] ring-1 ring-[#D6B25E]/50 disabled:opacity-40"><FileText className="h-4 w-4" />{t.cert}</button>
      </div>
      {(dash?.hours ?? []).length === 0 ? <p className="mt-4 text-sm text-slate-400">{t.hoursEmpty}</p> : <ul className="mt-4 divide-y divide-[#D6B25E]/10">{dash!.hours.map(x => <li key={x.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
        <span className="text-slate-400">{x.day}</span><span className="flex-1 text-slate-200">{x.activity}</span><span className="font-semibold">{Number(x.hours)} h</span>
        <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${x.status === "validada" ? "bg-emerald-900/50 text-emerald-200" : x.status === "rechazada" ? "bg-red-900/40 text-red-200" : "bg-slate-800 text-slate-300"}`}>{t.status[x.status] ?? x.status}</span>
        {x.status === "pendiente" && <button type="button" onClick={() => delHours(x.id)} aria-label="×" className="text-slate-400 hover:text-red-300"><Trash2 className="h-4 w-4" /></button>}
      </li>)}</ul>}
    </div>}

    {tab === "donations" && <div className={box}>
      {donations.length === 0 ? <p className="text-slate-300">{t.donEmpty}</p> : <ul className="space-y-3">{donations.map(d => <li key={d.ref} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#0A1424] p-4">
        <div><p className="font-semibold">{d.modo === "socio" ? "Socio/a" : t.tipos.donar}{d.proyecto ? ` · ${d.proyecto}` : ""}</p><p className="text-xs text-slate-400">{d.ref} · {d.fecha} · {d.estado}</p></div>
        <button type="button" onClick={() => receipt(d.ref)} className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-[#F0D893] ring-1 ring-[#D6B25E]/50"><FileText className="h-4 w-4" />{t.receipt}</button>
      </li>)}</ul>}
      <p className="mt-4 text-xs text-slate-400">{t.receiptNote}</p>
      <a href="/donar" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#D6B25E] px-5 py-2.5 text-sm font-bold text-[#120D05]"><Gift className="h-4 w-4" />{t.donate}</a>
    </div>}

    {tab === "invite" && <div className={box}>
      <p className="text-sm leading-6 text-slate-300">{t.inviteIntro}</p>
      <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl bg-[#0A1424] p-4"><Link2 className="h-5 w-5 text-[#D6B25E]" /><code className="flex-1 break-all text-sm text-slate-200">{refLink}</code></div>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={copy} className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#F0D893] ring-1 ring-[#D6B25E]/50"><Copy className="h-4 w-4" />{t.copy}</button>
        <button type="button" onClick={share} className="inline-flex items-center gap-2 rounded-full bg-[#D6B25E] px-5 py-2.5 text-sm font-bold text-[#120D05]"><Share2 className="h-4 w-4" />{t.share}</button>
        <a href={`https://wa.me/?text=${encodeURIComponent(`${t.shareText} ${refLink}`)}`} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-emerald-300 ring-1 ring-emerald-400/40">WhatsApp</a>
        <a href={`https://t.me/share/url?url=${encodeURIComponent(refLink)}&text=${encodeURIComponent(t.shareText)}`} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-sky-300 ring-1 ring-sky-400/40">Telegram</a>
      </div>
      <p className="mt-5 text-slate-200"><b className="font-serif text-3xl text-[#F0D893]">{refs}</b> {t.invited}</p>
    </div>}

    {tab === "alerts" && <div className={box}>
      <p className="text-sm leading-6 text-slate-300">{t.alertsIntro}</p>
      <div className="mt-5 space-y-4">
        {([["opportunity_alerts", t.alertOpps], ["newsletter", t.alertNews]] as const).map(([k, label]) => <label key={k} className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl bg-[#0A1424] p-4">
          <span className="text-slate-200">{label}</span>
          <input type="checkbox" checked={!!user.consents[k]} onChange={e => toggle(k, e.target.checked)} className="h-6 w-6 accent-[#D6B25E]" /></label>)}
      </div>
      <a href={telegram} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sky-300 underline">{t.telegram}</a>
    </div>}
  </section>;
}
