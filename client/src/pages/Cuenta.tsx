import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Check, Download, LogOut, Mail, Trash2, Upload } from "lucide-react";
import { Link } from "wouter";
import { FollowUs } from "@/components/FollowUs";
import { OriginalSiteNavigation } from "@/components/OriginalSiteNavigation";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { AREA_KEYS, CUENTA_COPY, NETWORK_KEYS, ROLE_KEYS } from "@/lib/cuentaCopy";
import { contentLocale, useLocale } from "@/lib/i18n";

/** Cuenta Inicia v1 — sign-in by e-mail link, profile, CV, consents, export and deletion. API: /api/cuenta.php (own Raiola server). */
type User = {
  email: string; display_name: string; lang: string; phone: string; city: string; country: string; birth_year: number | null; languages: string;
  roles: string[]; areas: string[]; skills: string; interests: string; availability: string; experience: string; motivation: string; links: string; bio: string;
  networks: string[]; social_handle: string; cv_name: string; cv_status: string; member_no: number | null; registered: boolean; age_band: string; consents: Record<string, boolean>;
};
type Form = Omit<User, "email" | "lang" | "cv_name" | "cv_status" | "member_no" | "registered" | "consents" | "birth_year" | "age_band"> & { birth_year: string; age: "" | "18plus" | "14_17"; terms: boolean; c_newsletter: boolean; c_photo_publish: boolean; c_share_with_partners: boolean; c_map_point: boolean };

/** Community group on Telegram (topics: welcome, announcements, volunteering, projects, INICIA World, PR, countries, questions). */
const TELEGRAM_COMMUNITY = "https://t.me/+8r0zJ2WUicBiN2Q0";
const COMMUNITY_TEXT: Record<string, [string, string]> = {
  es: ["Únete a la Comunidad Inicia", "Grupo de Telegram con temas: voluntariado, proyectos, INICIA World, países y preguntas."],
  en: ["Join the Inicia Community", "Telegram group with topics: volunteering, projects, INICIA World, countries and questions."],
  ru: ["Присоединяйтесь к сообществу Inicia", "Группа в Telegram с темами: волонтёрство, проекты, INICIA World, страны и вопросы."],
  uk: ["Долучайтеся до спільноти Inicia", "Група в Telegram з темами: волонтерство, проєкти, INICIA World, країни та питання."],
};
const NETWORK_NAMES: Record<string, string> = { telegram: "Telegram", whatsapp: "WhatsApp", instagram: "Instagram", facebook: "Facebook", linkedin: "LinkedIn", youtube: "YouTube", tiktok: "TikTok", x: "X", threads: "Threads", bluesky: "Bluesky" };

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
const SSO_HOSTS = ["iniciaworld.com", "www.iniciaworld.com", "iniciajoven.org", "www.iniciajoven.org"];
function ssoTarget(search: string): string | null {
  const ret = new URLSearchParams(search).get("return");
  try { const u = new URL(ret ?? ""); return u.protocol === "https:" && SSO_HOSTS.includes(u.hostname) ? u.toString() : null; } catch { return null; }
}

export default function Cuenta() {
  const [locale] = useLocale();
  const t = CUENTA_COPY[locale];
  const lang = contentLocale(locale);
  const [phase, setPhase] = useState<"loading" | "out" | "sent" | "in" | "deleted">("loading");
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

  async function save(e: FormEvent) {
    e.preventDefault(); if (!form) return;
    const first = !user?.registered;
    if (first && !form.age) return err("adult");
    if (first && !form.terms) return err("terms");
    if (!form.display_name.trim()) return err("name");
    setBusy(true); setMsg(null);
    const r = await api<{ user: User }>("save", { ...form, birth_year: form.birth_year ? Number(form.birth_year) : 0, lang });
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

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setForm(f => (f ? { ...f, [k]: v } : f));
  const message = msg && <p role="status" className={`rounded-xl px-4 py-3 text-sm ${msg.ok ? "bg-emerald-900/40 text-emerald-200" : "bg-red-900/40 text-red-200"}`}>{msg.text}</p>;

  return <main className="min-h-screen bg-[#060A12] text-[#EEE7D7]"><OriginalSiteNavigation dark />
    <PageHero photo="community" alt={t.eyebrow} eyebrow={t.eyebrow} title={t.title} accent={t.accent} intro={t.intro} />
    <section className="mx-auto max-w-4xl space-y-8 px-5 py-14">
      {phase === "loading" && <p className="text-slate-300">{t.verifying}</p>}

      {(phase === "out" || phase === "deleted") && <div className={card}>
        {phase === "deleted" && <p className="mb-6 rounded-xl bg-[#0A1424] px-4 py-3 text-sm text-slate-200">{t.deleted}</p>}
        <ul className="mb-6 space-y-2">{t.benefits.map(b => <li key={b} className="flex gap-3 text-slate-200"><Check className="mt-1 h-4 w-4 shrink-0 text-[#D6B25E]" />{b}</li>)}</ul>
        <form onSubmit={sendLink} className="space-y-4">
          <Field label={t.emailLabel}><input type="email" required autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} className={input} placeholder="nombre@correo.com" /></Field>
          <p className="text-sm text-slate-400">{t.emailHelp}</p>
          {message}
          <button disabled={busy} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#D6B25E] px-6 font-bold text-[#120D05] disabled:opacity-60"><Mail className="h-4 w-4" />{t.send}</button>
        </form>
        {googleId && <div className="mt-6 border-t border-[#D6B25E]/15 pt-6"><p className="mb-3 text-sm text-slate-400">{t.orGoogle}</p><div ref={googleRef} /></div>}
      </div>}

      {phase === "sent" && <div className={card}><h2 className="font-serif text-3xl text-[#F0D893]">{t.sent}</h2><p className="mt-3 text-slate-200">{t.sentHelp}</p><p className="mt-2 font-semibold">{email}</p><button onClick={() => { setPhase("out"); setMsg(null); }} className="mt-6 text-sm font-semibold text-[#F0D893] underline">{t.again}</button></div>}

      {phase === "in" && user && form && <>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><h2 className="font-serif text-4xl">{user.registered ? t.profile : t.welcomeTitle}</h2><p className="mt-1 text-sm text-slate-400">{user.email}{user.member_no ? ` · ${t.member} ${user.member_no}` : ""}</p></div>
          <button onClick={logout} className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-slate-300 ring-1 ring-[#D6B25E]/30"><LogOut className="h-4 w-4" />{t.logout}</button>
        </div>
        {!user.registered && <p className="text-slate-300">{t.welcomeIntro}</p>}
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
