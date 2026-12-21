import { Earth, Globe2, Handshake, Lightbulb, Menu, Rocket, Sparkles, UserRound, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";
import { publicAssets } from "@/lib/publicAssets";
import { LOCALES, type Locale, useLocale } from "@/lib/i18n";
import { useSettings } from "@/lib/content";
const HORIZONTAL_LOGO = publicAssets.horizontalLogo;
const MARK_LOGO = publicAssets.markLogo;

const copy: Record<Locale, { items: readonly [string, string][]; donate: string; signIn: string; network: string; networkHint: string; myAccount: string; idea: string; ideaHint: string; join: string; joinHint: string; language: string; world: string; joven: string; open: string; close: string; place: string }> = {
  es: { items: [["Quiénes somos", "/#quienes-somos"], ["Proyectos", "/proyectos"], ["Misión", "/mision"], ["Ideología", "/ideologia"], ["Alianzas", "/alianzas"], ["Noticias", "/noticias"], ["Colaborar", "/colaborar"], ["Contacto", "/contacto"]], network: "Red de organizaciones", networkHint: "Súmate con tu organización", signIn: "Entrar", myAccount: "Mi cuenta", idea: "Tu idea", ideaHint: "Envíanos tu propuesta", join: "Súmate", joinHint: "Crea tu cuenta y participa", language: "Idioma", world: "Comunidad internacional", joven: "Jóvenes", donate: "Donar", open: "Abrir menú", close: "Cerrar menú", place: "INICIA Foundation · Asturias, España" },
  en: { items: [["About us", "/#quienes-somos"], ["Projects", "/proyectos"], ["Mission", "/mision"], ["Ideology", "/ideologia"], ["Partners", "/alianzas"], ["News", "/noticias"], ["Get involved", "/colaborar"], ["Contact", "/contacto"]], network: "Network of organisations", networkHint: "Join with your organisation", signIn: "Sign in", myAccount: "My account", idea: "Your idea", ideaHint: "Send us your proposal", join: "Join us", joinHint: "Create your account and take part", language: "Language", world: "International community", joven: "Youth", donate: "Donate", open: "Open menu", close: "Close menu", place: "INICIA Foundation · Asturias, Spain" },
  ru: { items: [["О нас", "/#quienes-somos"], ["Проекты", "/proyectos"], ["Миссия", "/mision"], ["Идеология", "/ideologia"], ["Партнёры", "/alianzas"], ["Новости", "/noticias"], ["Участвовать", "/colaborar"], ["Контакты", "/contacto"]], network: "Сеть организаций", networkHint: "Присоединяйтесь со своей организацией", signIn: "Войти", myAccount: "Мой аккаунт", idea: "Ваша идея", ideaHint: "Предложите свою идею", join: "Присоединиться", joinHint: "Создайте аккаунт и участвуйте", language: "Язык", world: "Международное сообщество", joven: "Молодёжь", donate: "Поддержать", open: "Открыть меню", close: "Закрыть меню", place: "INICIA Foundation · Астурия, Испания" },
  uk: { items: [["Про нас", "/#quienes-somos"], ["Проєкти", "/proyectos"], ["Місія", "/mision"], ["Ідеологія", "/ideologia"], ["Партнери", "/alianzas"], ["Новини", "/noticias"], ["Долучитися", "/colaborar"], ["Контакти", "/contacto"]], network: "Мережа організацій", networkHint: "Долучайтеся зі своєю організацією", signIn: "Увійти", myAccount: "Мій акаунт", idea: "Ваша ідея", ideaHint: "Запропонуйте свою ідею", join: "Долучитися", joinHint: "Створіть акаунт і беріть участь", language: "Мова", world: "Міжнародна спільнота", joven: "Молодь", donate: "Підтримати", open: "Відкрити меню", close: "Закрити меню", place: "INICIA Foundation · Астурія, Іспанія" },
  ast: { items: [["Quiénes somos", "/#quienes-somos"], ["Proyectos", "/proyectos"], ["Misión", "/mision"], ["Ideoloxía", "/ideologia"], ["Alianzes", "/alianzas"], ["Noticies", "/noticias"], ["Collaborar", "/colaborar"], ["Contactu", "/contacto"]], network: "Rede d'organizaciones", networkHint: "Xúntate cola to organización", signIn: "Entrar", myAccount: "La mio cuenta", idea: "La to idea", ideaHint: "Unvíanos la to propuesta", join: "Xúntate", joinHint: "Crea la to cuenta y participa", language: "Llingua", world: "Comunidá internacional", joven: "Mocedá", donate: "Donar", open: "Abrir menú", close: "Zarrar menú", place: "INICIA Foundation · Asturies, España" },
};

/** Each language written in itself (tooltip of the language buttons). */
const LANGUAGE_NAMES: Record<Locale, string> = { es: "Español", en: "English", ru: "Русский", uk: "Українська", ast: "Asturianu" };

import { IntercambioOverlay, intercambioCopy, openIntercambio } from "./Intercambio";

function BrandLogo({ compact = false }: { compact?: boolean }) {
  return <>
    <img src={HORIZONTAL_LOGO} srcSet={`/assets/inicia/inicia-foundation-horizontal-logo-320.webp 320w, ${HORIZONTAL_LOGO} 640w`} sizes="256px" width={256} height={114} alt="INICIA Foundation" className={`hidden object-contain object-left ${compact ? "h-12 w-48 sm:block" : "h-16 w-64 sm:block"}`} />
    <img src={MARK_LOGO} alt="INICIA Foundation" className={`block rounded-full object-cover sm:hidden ${compact ? "h-12 w-12" : "h-12 w-12"}`} />
  </>;
}

export function OriginalSiteNavigation({ dark = false, locale: localeProp, onLocaleChange }: { dark?: boolean; locale?: Locale; onLocaleChange?: (locale: Locale) => void }) {
  const [open, setOpen] = useState(false);
  const [globalLocale, setGlobalLocale] = useLocale();
  const locale = localeProp ?? globalLocale;
  const chooseLocale = (next: Locale) => { setGlobalLocale(next); onLocaleChange?.(next); };
  const text = "text-[#EEE7D7]";
  const border = "border-[#D6B25E]/15";
  const strings = copy[locale];

  const { banner } = useSettings();
  // «Mi cuenta» when this browser has an open session (flag set by /cuenta; the session cookie itself is httpOnly).
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    const read = () => { try { setSignedIn(localStorage.getItem("inicia_cuenta") === "1"); } catch { /* private mode */ } };
    read();
    window.addEventListener("inicia-cuenta", read);
    return () => window.removeEventListener("inicia-cuenta", read);
  }, []);
  const accountLabel = signedIn ? strings.myAccount : strings.signIn;
  return <><IntercambioOverlay /><div className="sticky top-0 z-40">
    {banner && <div className="bg-[#D6B25E] px-4 py-2 text-center text-xs font-bold text-[#120D05]">{banner}</div>}
    {/* Top bar: the ecosystem (INICIA World, INICIA Joven), one call to action and a clearly visible language switch. */}
    <div className="border-b border-[#D6B25E]/20 bg-gradient-to-r from-[#04070D] via-[#0A1220] to-[#04070D] text-[#EEE7D7]">
      <div className="mx-auto flex min-h-11 max-w-7xl items-center justify-between gap-2 px-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <a href="https://iniciaworld.com/?utm_source=iniciafoundation&utm_medium=topbar" target="_blank" rel="noopener" title={`INICIA World — ${strings.world}`} className="group inline-flex min-h-8 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#123A63] to-[#1D5C8F] px-2.5 py-1 text-[11px] font-bold tracking-wide text-white ring-1 ring-[#5FA8E8]/40 transition hover:ring-[#9FD0FF] sm:px-3"><Earth aria-hidden className="h-3.5 w-3.5" /><span className="whitespace-nowrap"><span className="hidden sm:inline">INICIA </span>World</span><span className="hidden font-normal text-white/70 lg:inline">· {strings.world}</span></a>
          <a href="https://iniciajoven.org/?utm_source=iniciafoundation&utm_medium=topbar" target="_blank" rel="noopener" title={`INICIA Joven — ${strings.joven}`} className="group inline-flex min-h-8 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#6B2C91] to-[#C2410C] px-2.5 py-1 text-[11px] font-bold tracking-wide text-white ring-1 ring-[#F0A35E]/40 transition hover:ring-[#FFD2A1] sm:px-3"><Rocket aria-hidden className="h-3.5 w-3.5" /><span className="whitespace-nowrap"><span className="hidden sm:inline">INICIA </span>Joven</span><span className="hidden font-normal text-white/70 lg:inline">· {strings.joven}</span></a>
          <a href="/red" title={strings.networkHint} className="hidden min-h-8 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7A4B0F] to-[#B8862B] px-3 py-1 text-[11px] font-bold tracking-wide text-white ring-1 ring-[#F0D893]/50 transition hover:ring-[#FFE9B0] lg:inline-flex"><Handshake className="h-3.5 w-3.5" /><span className="whitespace-nowrap">{strings.network}</span></a>
          <a href="/ideas" title={strings.ideaHint} className="hidden min-h-8 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0F6B5C] to-[#14A37F] px-3 py-1 text-[11px] font-bold tracking-wide text-white ring-1 ring-[#5EE0B8]/40 transition hover:ring-[#A7F3D0] md:inline-flex"><Lightbulb className="h-3.5 w-3.5" /><span className="whitespace-nowrap">{strings.idea}</span></a>
          <a href="/cuenta?modo=crear" title={strings.joinHint} className="hidden min-h-8 items-center gap-1.5 rounded-full bg-[#D6B25E] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#120D05] shadow-[0_0_18px_rgba(214,178,94,.45)] transition hover:bg-[#F0D893] md:inline-flex"><Sparkles className="h-3.5 w-3.5" />{strings.join}<span className="hidden font-semibold normal-case tracking-normal xl:inline">— {strings.joinHint}</span></a>
        </div>
        <div role="group" aria-label={strings.language} className="flex shrink-0 items-center gap-0.5 rounded-full bg-white/5 p-0.5 ring-1 ring-[#D6B25E]/40">
          <Globe2 aria-hidden className="ml-1.5 mr-0.5 hidden h-4 w-4 text-[#F0D893] sm:block" /><span className="mr-1 hidden text-[10px] font-bold uppercase tracking-[.14em] text-[#F0D893] lg:inline">{strings.language}</span>
          {LOCALES.map(language => <button key={language} type="button" onClick={() => chooseLocale(language)} aria-pressed={locale === language} lang={language} title={LANGUAGE_NAMES[language]} className={`min-h-8 min-w-8 rounded-full px-1.5 py-1 text-[11px] font-bold tracking-[.08em] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B25E] sm:px-2 ${locale === language ? "bg-[#D6B25E] text-[#120D05] shadow-[0_0_12px_rgba(214,178,94,.5)]" : "text-[#EEE7D7]/85 hover:bg-white/10 hover:text-white"}`}>{language.toUpperCase()}</button>)}
        </div>
      </div>
    </div>
    <header className={`border-b ${border} bg-[#060A12]/85 backdrop-blur-md`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-5 sm:py-3">
        <Link href="/" className="shrink-0" aria-label="INICIA Foundation"><BrandLogo /></Link>
        <div className="flex items-center gap-3">
          <nav className={`hidden items-center gap-4 text-[13px] font-medium xl:flex ${text}`}>
            {strings.items.map(([label, href]) => <a key={href} href={href} className="transition hover:text-[#F0D893]">{label}</a>)}
            <button type="button" onClick={openIntercambio} className="font-bold text-[#F0D893] transition hover:text-white">{intercambioCopy[locale].menu} ✦</button>
            <a href="/donar" className="rounded-full bg-[#D6B25E] px-4 py-2 font-bold text-[#120D05] shadow-[0_6px_18px_rgba(214,178,94,.25)] transition hover:bg-[#F0D893]">{strings.donate}</a>
          </nav>
          <a href="/cuenta" aria-label={accountLabel} title={accountLabel} className={`inline-flex min-h-11 items-center gap-2 rounded-full px-3 py-2 text-xs font-bold ring-1 ring-[#D6B25E]/50 transition hover:bg-[#D6B25E]/10 xl:text-[13px] ${text}`}><UserRound className="h-5 w-5 text-[#F0D893]" /><span className="hidden sm:inline">{accountLabel}</span></a>
          <a href="/donar" className="inline-flex min-h-11 items-center rounded-full bg-[#D6B25E] px-4 py-2 text-xs font-bold text-[#120D05] shadow-[0_6px_18px_rgba(214,178,94,.25)] xl:hidden">{strings.donate}</a>
          <button className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B25E] xl:hidden ${text}`} onClick={() => setOpen(true)} aria-label={strings.open}><Menu className="h-7 w-7" /></button>
        </div>
      </div>
    </header>
    {open && <div className="fixed inset-0 z-50 overflow-y-auto bg-[#08101E] p-6 text-white">
      <div className="flex items-center justify-between">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)} aria-label="INICIA Foundation"><BrandLogo compact /></Link>
        <button className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B25E]" onClick={() => setOpen(false)} aria-label={strings.close}><X className="h-7 w-7" /></button>
      </div>
      <nav className="mt-14 flex flex-col gap-6 text-3xl font-serif"><button type="button" onClick={() => { setOpen(false); openIntercambio(); }} className="w-fit text-left text-[#F0D893]">{intercambioCopy[locale].menu} ✦</button>{strings.items.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a href="/red" onClick={() => setOpen(false)} className="inline-flex items-center gap-3 text-[#F0D893]"><Handshake className="h-7 w-7" />{strings.network}</a><a href="/ideas" onClick={() => setOpen(false)} className="inline-flex items-center gap-3 text-[#5EE0B8]"><Lightbulb className="h-7 w-7" />{strings.idea}</a><a href="/cuenta?modo=crear" onClick={() => setOpen(false)} className="inline-flex items-center gap-3 text-[#F0D893]"><Sparkles className="h-7 w-7" />{strings.join}</a><a href="/cuenta" onClick={() => setOpen(false)} className="inline-flex items-center gap-3"><UserRound className="h-7 w-7 text-[#F0D893]" />{accountLabel}</a><a href="/donar" onClick={() => setOpen(false)} className="mt-3 inline-flex w-fit rounded-full bg-[#D6B25E] px-5 py-3 text-lg font-bold text-[#120D05]">{strings.donate}</a></nav>
      <p className="mt-10 text-xs text-slate-300">{strings.place}</p>
    </div>}
  </div></>;
}
