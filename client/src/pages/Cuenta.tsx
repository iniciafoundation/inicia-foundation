import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Check, Download, KeyRound, LogIn, LogOut, Mail, Trash2, Upload, UserPlus } from "lucide-react";
import { Link } from "wouter";
import { FollowUs } from "@/components/FollowUs";
import { MiEspacio } from "@/components/MiEspacio";
import { OriginalSiteNavigation } from "@/components/OriginalSiteNavigation";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { AREA_KEYS, CUENTA_COPY, NETWORK_KEYS, ROLE_KEYS } from "@/lib/cuentaCopy";
import { contentLocale, useLocale } from "@/lib/i18n";

/** Cuenta Inicia v1 — sign-in by e-mail link, profile, CV, consents, export and deletion. API: /api/cuenta.php (own Raiola server). */
type User = {
  email: string; display_name: string; lang: string; phone: string; city: string; country: string; birth_year: number | null; languages: string;
  roles: string[]; areas: string[]; skills: string; interests: string; availability: string; experience: string; motivation: string; links: string; bio: string;
  networks: string[]; social_handle: string; cv_name: string; cv_status: string; member_no: number | null; registered: boolean; has_password?: boolean; age_band: string; consents: Record<string, boolean>;
};
type Form = Omit<User, "email" | "lang" | "cv_name" | "cv_status" | "member_no" | "registered" | "has_password" | "consents" | "birth_year" | "age_band"> & { birth_year: string; age: "" | "18plus" | "14_17"; terms: boolean; c_newsletter: boolean; c_photo_publish: boolean; c_share_with_partners: boolean; c_map_point: boolean };

/** Community group on Telegram (topics: welcome, announcements, volunteering, projects, INICIA World, PR, countries, questions). */
const TELEGRAM_COMMUNITY = "https://t.me/+8r0zJ2WUicBiN2Q0";
const COMMUNITY_TEXT: Record<string, [string, string]> = {
  es: ["Únete a la Comunidad Inicia", "Grupo de Telegram con temas: voluntariado, proyectos, INICIA World, países y preguntas."],
  en: ["Join the Inicia Community", "Telegram group with topics: volunteering, projects, INICIA World, countries and questions."],
  ru: ["Присоединяйтесь к сообществу Inicia", "Группа в Telegram с темами: волонтёрство, проекты, INICIA World, страны и вопросы."],
  uk: ["Долучайтеся до спільноти Inicia", "Група в Telegram з темами: волонтерство, проєкти, INICIA World, країни та питання."],
};
const NETWORK_NAMES: Record<string, string> = { telegram: "Telegram", whatsapp: "WhatsApp", instagram: "Instagram", facebook: "Facebook", linkedin: "LinkedIn", youtube: "YouTube", tiktok: "TikTok", x: "X", threads: "Threads", bluesky: "Bluesky" };

/** E-mail + password sign-in (v2). The password only becomes active after the person confirms the e-mail (so nobody can open an account with someone else's address). */
type PwCopy = { tabLogin: string; tabCreate: string; password: string; password2: string; pwHelp: string; login: string; create: string; forgot: string; forgotTitle: string; forgotBtn: string;
  noPw: string; mismatch: string; weak: string; credentials: string; sentTitle: string; sentHelp: string; back: string; pwSection: string; pwSectionHelp: string; pwChange: string; pwSet: string };
const PW: Record<"es" | "en" | "ru" | "uk", PwCopy> = {
  es: { tabLogin: "Entrar", tabCreate: "Crear cuenta", password: "Contraseña", password2: "Repite la contraseña", pwHelp: "Mínimo 8 caracteres.", login: "Entrar", create: "Crear mi cuenta", forgot: "¿Has olvidado tu contraseña?", forgotTitle: "Nueva contraseña", forgotBtn: "Guardar nueva contraseña",
    noPw: "Entrar sin contraseña: enviarme un enlace al correo", mismatch: "Las contraseñas no coinciden.", weak: "La contraseña debe tener al menos 8 caracteres.", credentials: "Correo o contraseña incorrectos. Si te registraste con un enlace o con Google, crea una contraseña con «¿Has olvidado tu contraseña?».",
    sentTitle: "Confirma tu correo.", sentHelp: "Te hemos enviado un enlace. Al pulsarlo se activa tu contraseña y entras en tu cuenta. Si no lo ves en unos minutos, mira en spam o promociones.", back: "Volver",
    pwSection: "Contraseña", pwSectionHelp: "Para entrar con tu correo y una contraseña. Por seguridad, te enviaremos un enlace para confirmar el cambio.", pwChange: "Cambiar contraseña", pwSet: "Crear contraseña" },
  en: { tabLogin: "Sign in", tabCreate: "Create account", password: "Password", password2: "Repeat the password", pwHelp: "At least 8 characters.", login: "Sign in", create: "Create my account", forgot: "Forgot your password?", forgotTitle: "New password", forgotBtn: "Save new password",
    noPw: "Sign in without a password: e-mail me a link", mismatch: "The passwords do not match.", weak: "The password needs at least 8 characters.", credentials: "Wrong e-mail or password. If you signed up with a link or with Google, create a password with «Forgot your password?».",
    sentTitle: "Confirm your e-mail.", sentHelp: "We have sent you a link. Pressing it activates your password and signs you in. If you don't see it in a few minutes, check spam or promotions.", back: "Back",
    pwSection: "Password", pwSectionHelp: "To sign in with your e-mail and a password. For security we will e-mail you a link to confirm the change.", pwChange: "Change password", pwSet: "Create password" },
  ru: { tabLogin: "Войти", tabCreate: "Регистрация", password: "Пароль", password2: "Повторите пароль", pwHelp: "Не меньше 8 символов.", login: "Войти", create: "Создать аккаунт", forgot: "Забыли пароль?", forgotTitle: "Новый пароль", forgotBtn: "Сохранить новый пароль",
    noPw: "Войти без пароля: прислать ссылку на почту", mismatch: "Пароли не совпадают.", weak: "Пароль должен быть не короче 8 символов.", credentials: "Неверная почта или пароль. Если вы регистрировались по ссылке или через Google, создайте пароль через «Забыли пароль?».",
    sentTitle: "Подтвердите почту.", sentHelp: "Мы отправили вам ссылку. После нажатия пароль включится и вы войдёте в аккаунт. Если письма нет через несколько минут, проверьте спам или «Промоакции».", back: "Назад",
    pwSection: "Пароль", pwSectionHelp: "Чтобы входить по почте и паролю. Для безопасности мы пришлём ссылку для подтверждения.", pwChange: "Сменить пароль", pwSet: "Создать пароль" },
  uk: { tabLogin: "Увійти", tabCreate: "Реєстрація", password: "Пароль", password2: "Повторіть пароль", pwHelp: "Щонайменше 8 символів.", login: "Увійти", create: "Створити акаунт", forgot: "Забули пароль?", forgotTitle: "Новий пароль", forgotBtn: "Зберегти новий пароль",
    noPw: "Увійти без пароля: надіслати посилання на пошту", mismatch: "Паролі не збігаються.", weak: "Пароль має бути не коротшим за 8 символів.", credentials: "Неправильна пошта або пароль. Якщо ви реєструвалися за посиланням або через Google, створіть пароль через «Забули пароль?».",
    sentTitle: "Підтвердьте пошту.", sentHelp: "Ми надіслали вам посилання. Після натискання пароль увімкнеться і ви увійдете в акаунт. Якщо листа немає за кілька хвилин, перевірте спам або «Промоакції».", back: "Назад",
    pwSection: "Пароль", pwSectionHelp: "Щоб входити за поштою та паролем. Для безпеки ми надішлемо посилання для підтвердження.", pwChange: "Змінити пароль", pwSet: "Створити пароль" },
};

async function api<T = any>(action: string, body?: unknown, file?: File): Promise<{ status: number; data: T & { ok?: boolean; error?: string } }> {
  const init: RequestInit = { method: body !== undefined || file ? "POST" : "GET", credentials: "same-origin", headers: { "X-Inicia": "1" } };
  if (file) { const fd = new FormData(); fd.append("cv", file); init.body = fd; }
  else if (body !== undefined) { (init.headers as Record<string, string>)["Content-Type"] = "application/json"; init.body = JSON.stringify(body); }
  try {
    const res = await fetch(`/api/cuenta.php?a=${action}`, init);
    const data = await res.json().catch(() => ({ ok: false, error: "server" }));
    return { status: res.status, data };
  } catch { return { status: 0, data: { ok: false, error: "server" } as any }; }
}

function toForm(u: User): Form {
  return { display_name: u.display_name, phone: u.phone, city: u.city, country: u.country, birth_year: u.birth_year ? String(u.birth_year) : "", languages: u.languages,
    roles: u.roles, areas: u.areas, skills: u.skills, interests: u.interests, availability: u.availability, experience: u.experience, motivation: u.motivation, links: u.links, bio: u.bio,
    networks: u.networks, social_handle: u.social_handle, age: u.registered ? (u.age_band === "14_17" ? "14_17" : "18plus") : "", terms: u.registered,
    c_newsletter: !!u.consents.newsletter, c_photo_publish: !!u.consents.photo_publish, c_share_with_partners: !!u.consents.share_with_partners, c_map_point: !!u.consents.map_point };
}

const input = "mt-2 w-full rounded-xl border border-[#D6B25E]/25 bg-[#0A1424] px-4 py-3 text-[#EEE7D7] placeholder:text-slate-500 focus:border-[#D6B25E] focus:outline-none";
const card = "rounded-3xl border border-[#D6B25E]/20 bg-[#0C1320] p-6 md:p-8";

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return <label className="block text-sm font-semibold text-slate-200">{label}{hint && <span className="ml-2 text-xs font-normal text-slate-400">({hint})</span>}{children}</label>;
}
function Chips({ keys, names, value, onChange }: { keys: readonly string[]; names: Record<string, string>; value: string[]; onChange: (v: string[]) => void }) {
  return <div className="mt-3 flex flex-wrap gap-2">{keys.map(k => { const on = value.includes(k); return <button key={k} type="button" aria-pressed={on} onClick={() => onChange(on ? value.filter(x => x !== k) : [...value, k])} className={`rounded-full px-4 py-2 text-sm font-semibold ring-1 transition ${on ? "bg-[#D6B25E] text-[#120D05] ring-[#D6B25E]" : "bg-transparent text-slate-200 ring-[#D6B25E]/35 hover:ring-[#D6B25E]"}`}>{on && <Check className="mr-1 inline h-3.5 w-3.5" />}{names[k] ?? k}</button>; })}</div>;
}
function Tick({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return <label className="flex cursor-pointer gap-3 leading-6 text-slate-200"><input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[#D6B25E]" /><span>{children}</span></label>;
}

/** «Entrar con Inicia»: only our own sites (same list as the server). */
const SSO_HOSTS = ["iniciaworld.com", "www.iniciaworld.com", "iniciajoven.org", "www.iniciajoven.org", "inicia-bank.onrender.com"];
function ssoTarget(search: string): string | null {
  const ret = new URLSearchParams(search).get("return");
  try { const u = new URL(ret ?? ""); return u.protocol === "https:" && SSO_HOSTS.includes(u.hostname) ? u.toString() : null; } catch { return null; }
}

export default function Cuenta() {
  const [locale] = useLocale();
  const t = CUENTA_COPY[locale];
  const lang = contentLocale(locale);
  const p = PW[lang as keyof typeof PW] ?? PW.es;
  const [phase, setPhase] = useState<"loading" | "out" | "sent" | "pwsent" | "in" | "deleted">("loading");
  const [mode, setMode] = useState<"login" | "create" | "forgot" | "link">("login");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [email, setEmail] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [form, setForm] = useState<Form | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [showFollow, setShowFollow] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const googleRef = useRef<HTMLDivElement>(null);
  const [sso, setSso] = useState<string | null>(null);
  const [googleId, setGoogleId] = useState("");
  const err = (code?: string) => setMsg({ ok: false, text: t.errors[code ?? "server"] ?? t.errors.server });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("t");
    const prefill = params.get("email");
    const refCode = params.get("ref");
    if (refCode && /^[A-Za-z0-9]{4,12}$/.test(refCode)) { try { localStorage.setItem("inicia_ref", refCode); } catch { /* private mode */ } }
    const m = params.get("modo");
    if (m === "crear") setMode("create"); else if (m === "enlace") setMode("link");
    if (prefill) setEmail(prefill);
    const target = ssoTarget(window.location.search);
    if (target) { setSso(target); try { sessionStorage.setItem("inicia_sso", target); } catch { /* private mode */ } }
    api<{ google_client_id: string }>("config").then(r => { if (r.data.ok && r.data.google_client_id) setGoogleId(r.data.google_client_id); });
    (async () => {
      if (token) {
        window.history.replaceState(null, "", "/cuenta"); // the one-time link never stays in the address bar or history
        const r = await api<{ user: User; next: string }>("verify", { token });
        if (r.data.ok && r.data.user) {
          const nextTarget = r.data.next ? ssoTarget(r.data.next.slice(r.data.next.indexOf("?"))) : null;
          let stored: string | null = null; try { stored = sessionStorage.getItem("inicia_sso"); } catch { /* ignore */ }
          if (nextTarget || stored) setSso(nextTarget || stored);
          setUser(r.data.user); setForm(toForm(r.data.user)); setPhase("in"); return;
        }
        setMsg({ ok: false, text: r.data.error === "rate" ? t.errors.rate : t.expired });
        setPhase("out"); return;
      }
      const r = await api<{ user: User }>("me");
      if (r.data.ok && r.data.user) { setUser(r.data.user); setForm(toForm(r.data.user)); setPhase("in"); } else setPhase("out");
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function sendLink(e: FormEvent) {
    e.preventDefault(); setBusy(true); setMsg(null);
    const r = await api("link", { email, lang, next: sso ? `/cuenta?sso=1&return=${encodeURIComponent(sso)}` : "" });
    setBusy(false);
    if (r.data.ok) setPhase("sent"); else err(r.data.error);
  }

  const ssoNext = () => (sso ? `/cuenta?sso=1&return=${encodeURIComponent(sso)}` : "");
  const pwErr = (code?: string) => setMsg({ ok: false, text: code === "credentials" ? p.credentials : code === "weak" ? p.weak : t.errors[code ?? "server"] ?? t.errors.server });

  async function signIn(e: FormEvent) {
    e.preventDefault(); setBusy(true); setMsg(null);
    const r = await api<{ user: User }>("login", { email, password });
    setBusy(false);
    if (r.data.ok && r.data.user) { setPassword(""); setUser(r.data.user); setForm(toForm(r.data.user)); setPhase("in"); try { (window as any).gtag?.("event", "login", { method: "password" }); } catch { /* optional */ } }
    else pwErr(r.data.error);
  }

  /** Create an account or set a new password: the server e-mails a confirmation link; the password works after pressing it. */
  async function setPw(e: FormEvent, address = email) {
    e.preventDefault(); setMsg(null);
    if (password.length < 8) return pwErr("weak");
    if (password !== password2) return setMsg({ ok: false, text: p.mismatch });
    setBusy(true);
    const r = await api("setpw", { email: address, password, lang, next: ssoNext() });
    setBusy(false);
    if (r.data.ok) { setPassword(""); setPassword2(""); setEmail(address); setPhase("pwsent"); } else pwErr(r.data.error);
  }

  async function save(e: FormEvent) {
    e.preventDefault(); if (!form) return;
    const first = !user?.registered;
    if (first && !form.age) return err("adult");
    if (first && !form.terms) return err("terms");
    if (!form.display_name.trim()) return err("name");
    setBusy(true); setMsg(null);
    let ref = ""; try { ref = localStorage.getItem("inicia_ref") ?? ""; } catch { /* ignore */ }
    const r = await api<{ user: User }>("save", { ...form, birth_year: form.birth_year ? Number(form.birth_year) : 0, lang, ...(first && ref ? { ref } : {}) });
    setBusy(false);
    if (r.status === 401) { setPhase("out"); return err("auth"); }
    if (!r.data.ok) return err(r.data.error);
    setUser(r.data.user); setForm(toForm(r.data.user)); setMsg({ ok: true, text: t.saved });
    if (r.data.user.networks.length || first) setShowFollow(true);
    try { (window as any).gtag?.("event", first ? "sign_up" : "profile_update", { method: "email_link" }); } catch { /* analytics optional */ }
  }

  // Google button (only when the organisation has configured its free Google client id).
  useEffect(() => {
    if (!googleId || phase !== "out" || !googleRef.current) return;
    const render = () => {
      const g = (window as any).google?.accounts?.id;
      if (!g || !googleRef.current) return;
      g.initialize({ client_id: googleId, callback: async (resp: { credential: string }) => {
        setBusy(true); setMsg(null);
        const r = await api<{ user: User }>("google", { credential: resp.credential });
        setBusy(false);
        if (r.data.ok && r.data.user) { setUser(r.data.user); setForm(toForm(r.data.user)); setPhase("in"); } else err(r.data.error);
      } });
      g.renderButton(googleRef.current, { theme: "filled_black", size: "large", shape: "pill", text: "continue_with", locale: lang });
    };
    if ((window as any).google?.accounts?.id) { render(); return; }
    const sc = document.createElement("script");
    sc.src = "https://accounts.google.com/gsi/client"; sc.async = true; sc.onload = render;
    document.head.appendChild(sc);
  }, [googleId, phase, lang]);

  async function goSso() {
    if (!sso) return;
    const r = await api<{ redirect: string }>("sso", { return: sso });
    if (r.data.ok && r.data.redirect) { try { sessionStorage.removeItem("inicia_sso"); } catch { /* ignore */ } window.location.href = r.data.redirect; }
    else err(r.data.error === "incomplete" ? undefined : r.data.error);
  }

  async function uploadCv(file?: File) {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) return err("size");
    setBusy(true); setMsg(null);
    const r = await api<{ user: User }>("cv", undefined, file);
    setBusy(false);
    if (r.data.ok) setUser(r.data.user); else err(r.data.error);
    if (fileRef.current) fileRef.current.value = "";
  }

  async function del() {
    if (!window.confirm(t.delConfirm)) return;
    const r = await api("delete", {});
    if (r.data.ok) { setUser(null); setForm(null); setPhase("deleted"); }
  }
  async function logout() { await api("logout", {}); setUser(null); setForm(null); setPhase("out"); }

  useEffect(() => {
    try { if (phase === "in") localStorage.setItem("inicia_cuenta", "1"); else if (phase === "out" || phase === "deleted") localStorage.removeItem("inicia_cuenta"); } catch { /* private mode */ }
    if (phase === "in" || phase === "out" || phase === "deleted") window.dispatchEvent(new Event("inicia-cuenta")); // header button «Entrar» ↔ «Mi cuenta»
    if (phase === "in" && user?.registered) { try { localStorage.removeItem("inicia_ref"); } catch { /* ignore */ } }
  }, [phase, user?.registered]);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setForm(f => (f ? { ...f, [k]: v } : f));
  const message = msg && <p role="status" className={`rounded-xl px-4 py-3 text-sm ${msg.ok ? "bg-emerald-900/40 text-emerald-200" : "bg-red-900/40 text-red-200"}`}>{msg.text}</p>;

  return <main className="min-h-screen bg-[#060A12] text-[#EEE7D7]"><OriginalSiteNavigation dark />
    {/* Signed in: full hero. Not signed in: short heading and the form right away, visible without scrolling. */}
    {phase === "in" ? <PageHero photo="community" alt={t.eyebrow} eyebrow={t.eyebrow} title={t.title} accent={t.accent} intro={t.intro} />
      : <header className="mx-auto max-w-4xl px-5 pt-8 md:pt-12"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#D6B25E]">{t.eyebrow}</p><h1 className="mt-2 font-serif text-4xl md:text-5xl">{t.title} <span className="italic text-[#F0D893]">{t.accent}</span></h1><p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300 md:text-base">{t.intro}</p></header>}
    <section className={`mx-auto max-w-4xl space-y-8 px-5 ${phase === "in" ? "py-14" : "pb-14 pt-6"}`}>
      {phase === "loading" && <p className="text-slate-300">{t.verifying}</p>}

      {(phase === "out" || phase === "deleted") && <div className={card}>
        {phase === "deleted" && <p className="mb-6 rounded-xl bg-[#0A1424] px-4 py-3 text-sm text-slate-200">{t.deleted}</p>}
        <div role="tablist" className="mb-6 flex gap-2">{([["login", p.tabLogin, LogIn], ["create", p.tabCreate, UserPlus]] as const).map(([k, label, Icon]) => <button key={k} type="button" role="tab" aria-selected={mode === k} onClick={() => { setMode(k); setMsg(null); }} className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-bold ring-1 ${mode === k ? "bg-[#D6B25E] text-[#120D05] ring-[#D6B25E]" : "text-slate-200 ring-[#D6B25E]/35 hover:ring-[#D6B25E]"}`}><Icon className="h-4 w-4" />{label}</button>)}</div>
        {mode === "link" ? <form onSubmit={sendLink} className="space-y-4">
          <Field label={t.emailLabel}><input type="email" required autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} className={input} placeholder="nombre@correo.com" /></Field>
          <p className="text-sm text-slate-400">{t.emailHelp}</p>
          {message}
          <button disabled={busy} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#D6B25E] px-6 font-bold text-[#120D05] disabled:opacity-60"><Mail className="h-4 w-4" />{t.send}</button>
        </form> : mode === "login" ? <form onSubmit={signIn} className="space-y-4">
          <Field label={t.emailLabel}><input type="email" required autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} className={input} placeholder="nombre@correo.com" /></Field>
          <Field label={p.password}><input type="password" required autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} className={input} /></Field>
          {message}
          <div className="flex flex-wrap items-center gap-4"><button disabled={busy} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#D6B25E] px-6 font-bold text-[#120D05] disabled:opacity-60"><LogIn className="h-4 w-4" />{p.login}</button>
          <button type="button" onClick={() => { setMode("forgot"); setMsg(null); }} className="text-sm font-semibold text-[#F0D893] underline">{p.forgot}</button></div>
        </form> : <form onSubmit={e => setPw(e)} className="space-y-4">
          {mode === "forgot" && <h2 className="font-serif text-2xl text-[#F0D893]">{p.forgotTitle}</h2>}
          <Field label={t.emailLabel}><input type="email" required autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} className={input} placeholder="nombre@correo.com" /></Field>
          <Field label={p.password} hint={p.pwHelp}><input type="password" required minLength={8} autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} className={input} /></Field>
          <Field label={p.password2}><input type="password" required minLength={8} autoComplete="new-password" value={password2} onChange={e => setPassword2(e.target.value)} className={input} /></Field>
          {message}
          <div className="flex flex-wrap items-center gap-4"><button disabled={busy} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#D6B25E] px-6 font-bold text-[#120D05] disabled:opacity-60">{mode === "create" ? <UserPlus className="h-4 w-4" /> : <KeyRound className="h-4 w-4" />}{mode === "create" ? p.create : p.forgotBtn}</button>
          {mode === "forgot" && <button type="button" onClick={() => { setMode("login"); setMsg(null); }} className="text-sm font-semibold text-[#F0D893] underline">{p.back}</button>}</div>
        </form>}
        {mode !== "link" && <button type="button" onClick={() => { setMode("link"); setMsg(null); }} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-300 underline"><Mail className="h-4 w-4" />{p.noPw}</button>}
        {mode === "link" && <button type="button" onClick={() => { setMode("login"); setMsg(null); }} className="mt-5 text-sm font-semibold text-slate-300 underline">{p.back}</button>}
        {googleId && <div className="mt-6 border-t border-[#D6B25E]/15 pt-6"><p className="mb-3 text-sm text-slate-400">{t.orGoogle}</p><div ref={googleRef} /></div>}
        <ul className="mt-6 space-y-2 border-t border-[#D6B25E]/15 pt-6">{t.benefits.map(b => <li key={b} className="flex gap-3 text-sm text-slate-300"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B25E]" />{b}</li>)}</ul>
      </div>}

      {phase === "pwsent" && <div className={card}><h2 className="font-serif text-3xl text-[#F0D893]">{p.sentTitle}</h2><p className="mt-3 text-slate-200">{p.sentHelp}</p><p className="mt-2 font-semibold">{email}</p><button onClick={() => { setPhase(user ? "in" : "out"); setMode("login"); setMsg(null); }} className="mt-6 text-sm font-semibold text-[#F0D893] underline">{p.back}</button></div>}

      {phase === "sent" && <div className={card}><h2 className="font-serif text-3xl text-[#F0D893]">{t.sent}</h2><p className="mt-3 text-slate-200">{t.sentHelp}</p><p className="mt-2 font-semibold">{email}</p><button onClick={() => { setPhase("out"); setMsg(null); }} className="mt-6 text-sm font-semibold text-[#F0D893] underline">{t.again}</button></div>}

      {phase === "in" && user && form && <>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><h2 className="font-serif text-4xl">{user.registered ? (user.display_name || t.profile) : t.welcomeTitle}</h2><p className="mt-1 text-sm text-slate-400">{user.email}{user.member_no ? ` · ${t.member} ${user.member_no}` : ""}</p></div>
          <button onClick={logout} className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-slate-300 ring-1 ring-[#D6B25E]/30"><LogOut className="h-4 w-4" />{t.logout}</button>
        </div>
        {!user.registered && <p className="text-slate-300">{t.welcomeIntro}</p>}
        {user.registered && <MiEspacio user={user} locale={locale} telegram={TELEGRAM_COMMUNITY} onUser={(u: User) => { setUser(u); setForm(toForm(u)); }} />}
        {sso && <div className="rounded-2xl border border-[#D6B25E]/40 bg-[#0A1424] p-5">{user.registered
          ? <button onClick={goSso} className="inline-flex min-h-12 items-center rounded-full bg-[#D6B25E] px-6 font-bold text-[#120D05]">{t.ssoBack} {new URL(sso).hostname.replace(/^www\./, "")}</button>
          : <p className="text-sm text-slate-200">{t.ssoNeedsProfile}</p>}</div>}

        <form onSubmit={save} className="space-y-8">
          <div className={`${card} space-y-5`}>
            <Field label={t.name} hint={t.required}><input required maxLength={80} value={form.display_name} onChange={e => set("display_name", e.target.value)} className={input} autoComplete="name" /></Field>
            {!user.registered && <div className="space-y-3">
              <p className="text-sm font-semibold text-slate-200">{t.age} <span className="text-xs font-normal text-slate-400">({t.required})</span></p>
              <div className="flex flex-wrap gap-4">{(["18plus", "14_17"] as const).map(a => <label key={a} className="flex cursor-pointer items-center gap-2 text-slate-200"><input type="radio" name="age" checked={form.age === a} onChange={() => set("age", a)} className="h-5 w-5 accent-[#D6B25E]" />{a === "18plus" ? t.age18 : t.age1417}</label>)}</div>
              <p className="text-xs leading-5 text-slate-400">{t.minorNote}</p>
              <Tick checked={form.terms} onChange={v => set("terms", v)}>{t.terms} <Link href="/privacidad" className="text-[#F0D893] underline">{t.termsLink}</Link></Tick>
            </div>}
          </div>

          <div className={card}><p className="text-sm font-semibold text-slate-200">{t.roles} <span className="text-xs font-normal text-slate-400">({t.optional})</span></p><Chips keys={ROLE_KEYS} names={t.roleNames} value={form.roles} onChange={v => set("roles", v)} />
            <p className="mt-6 text-sm font-semibold text-slate-200">{t.areas} <span className="text-xs font-normal text-slate-400">({t.optional})</span></p><Chips keys={AREA_KEYS} names={t.areaNames} value={form.areas} onChange={v => set("areas", v)} /></div>

          <div className={`${card} grid gap-5 md:grid-cols-2`}>
            <Field label={t.phone} hint={t.optional}><input value={form.phone} maxLength={30} onChange={e => set("phone", e.target.value)} className={input} autoComplete="tel" inputMode="tel" /></Field>
            <Field label={t.city} hint={t.optional}><input value={form.city} maxLength={80} onChange={e => set("city", e.target.value)} className={input} autoComplete="address-level2" /></Field>
            <Field label={t.country} hint={t.optional}><input value={form.country} maxLength={60} onChange={e => set("country", e.target.value)} className={input} autoComplete="country-name" /></Field>
            <Field label={t.birthYear} hint={t.optional}><input value={form.birth_year} onChange={e => set("birth_year", e.target.value.replace(/\D/g, "").slice(0, 4))} className={input} inputMode="numeric" /></Field>
            <Field label={t.languages} hint={t.optional}><input value={form.languages} maxLength={200} onChange={e => set("languages", e.target.value)} className={input} /></Field>
            <Field label={t.availability} hint={t.optional}><input value={form.availability} maxLength={300} onChange={e => set("availability", e.target.value)} className={input} /></Field>
            {(["skills", "interests", "experience", "motivation", "bio"] as const).map(k => <div key={k} className="md:col-span-2"><Field label={t[k]} hint={t.optional}><textarea rows={3} maxLength={k === "skills" || k === "interests" ? 600 : 1500} value={form[k]} onChange={e => set(k, e.target.value)} className={input} /></Field></div>)}
            <div className="md:col-span-2"><Field label={t.links} hint={t.optional}><input value={form.links} maxLength={400} onChange={e => set("links", e.target.value)} className={input} /></Field></div>
          </div>

          {user.registered && <div className={card}>
            <p className="text-sm font-semibold text-slate-200">{t.cv} <span className="text-xs font-normal text-slate-400">({t.optional})</span></p>
            <p className="mt-2 text-sm text-slate-400">{t.cvHelp}</p>
            {user.cv_name && <p className="mt-3 text-sm text-slate-200">{user.cv_status === "recibido" ? t.cvOk : t.cvSending} {user.cv_name}</p>}
            <input ref={fileRef} type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" className="hidden" onChange={e => uploadCv(e.target.files?.[0])} />
            <button type="button" disabled={busy} onClick={() => fileRef.current?.click()} className="mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#F0D893] ring-1 ring-[#D6B25E]/50"><Upload className="h-4 w-4" />{t.cvBtn}</button>
          </div>}

          <div className={card}>
            <p className="text-sm font-semibold text-slate-200">{t.networks}</p><p className="mt-1 text-sm text-slate-400">{t.networksHelp}</p>
            <button type="button" onClick={() => set("networks", form.networks.length === NETWORK_KEYS.length ? [] : [...NETWORK_KEYS])} className="mt-3 text-sm font-semibold text-[#F0D893] underline">{t.selectAll}</button>
            <Chips keys={NETWORK_KEYS} names={NETWORK_NAMES} value={form.networks} onChange={v => set("networks", v)} />
            <div className="mt-5"><Field label={t.handle} hint={t.optional}><input value={form.social_handle} maxLength={80} onChange={e => set("social_handle", e.target.value)} className={input} /></Field></div>
          </div>

          <div className={`${card} space-y-3`}>
            <p className="text-sm font-semibold text-slate-200">{t.consents}</p>
            <Tick checked={form.c_newsletter} onChange={v => set("c_newsletter", v)}>{t.cNewsletter}</Tick>
            {form.age !== "14_17" && <>
              <Tick checked={form.c_photo_publish} onChange={v => set("c_photo_publish", v)}>{t.cPhoto}</Tick>
              <Tick checked={form.c_share_with_partners} onChange={v => set("c_share_with_partners", v)}>{t.cPartners}</Tick>
              <Tick checked={form.c_map_point} onChange={v => set("c_map_point", v)}>{t.cMap}</Tick>
            </>}
          </div>

          {message}
          <button disabled={busy} className="inline-flex min-h-12 items-center rounded-full bg-[#D6B25E] px-7 font-bold text-[#120D05] disabled:opacity-60">{user.registered ? t.save : t.create}</button>
        </form>

        {user.registered && <a href={TELEGRAM_COMMUNITY} target="_blank" rel="noreferrer" onClick={() => { try { (window as any).gtag?.("event", "join_community", { network: "telegram" }); } catch { /* optional */ } }} className="flex items-center justify-between gap-4 rounded-3xl border border-[#D6B25E]/40 bg-[#0A1424] p-6 hover:border-[#D6B25E]"><span><span className="block font-serif text-2xl text-[#F0D893]">{COMMUNITY_TEXT[lang][0]}</span><span className="mt-1 block text-sm text-slate-300">{COMMUNITY_TEXT[lang][1]}</span></span><span className="rounded-full bg-[#D6B25E] px-5 py-2.5 text-sm font-bold text-[#120D05]">Telegram</span></a>}
        {showFollow && <FollowUs source="cuenta" />}

        <form onSubmit={e => setPw(e, user.email)} className={card}>
          <h3 className="font-serif text-2xl">{p.pwSection}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{p.pwSectionHelp}</p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Field label={p.password} hint={p.pwHelp}><input type="password" minLength={8} required autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} className={input} /></Field>
            <Field label={p.password2}><input type="password" minLength={8} required autoComplete="new-password" value={password2} onChange={e => setPassword2(e.target.value)} className={input} /></Field>
          </div>
          <button disabled={busy} className="mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#F0D893] ring-1 ring-[#D6B25E]/50 disabled:opacity-60"><KeyRound className="h-4 w-4" />{user.has_password ? p.pwChange : p.pwSet}</button>
        </form>

        {user.registered && <div className={card}>
          <h3 className="font-serif text-2xl">{t.dataTitle}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{t.dataText}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="/api/cuenta.php?a=export" className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#F0D893] ring-1 ring-[#D6B25E]/50"><Download className="h-4 w-4" />{t.export}</a>
            <button onClick={del} className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-red-300 ring-1 ring-red-400/40"><Trash2 className="h-4 w-4" />{t.del}</button>
          </div>
        </div>}
      </>}
    </section>
    <SiteFooter />
  </main>;
}
