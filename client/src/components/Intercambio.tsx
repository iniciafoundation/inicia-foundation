import { useEffect, useState } from "react";
import { Volume2, VolumeX, X } from "lucide-react";
import { pauseMusic, resumeMusic, startMusic } from "@/components/festiveMusic";
import { Garland, Greeting, isFestive, Snow } from "@/components/Festive";
import { useLocale, type Locale } from "@/lib/i18n";

/** Planned opening of the exchange market (Europe/Madrid). Change only this line to move the countdown. */
export const OPENING = new Date("2027-01-07T10:00:00+01:00").getTime();
const EVENT = "inicia-intercambio";
export const openIntercambio = () => window.dispatchEvent(new Event(EVENT));

type Copy = { menu: string; tag: string; soon: string; title: string; text: string; cta: string; left: string; units: [string, string, string, string]; follow: string; close: string };
const es: Copy = { menu: "Intercambio", tag: "Nuevo · Próximamente", soon: "Muy pronto", title: "Da lo que no usas, recibe lo que necesitas", text: "Mercado de intercambio y regalo. Sin dinero.", cta: "Descubrir", left: "Apertura prevista en", units: ["días", "horas", "min", "seg"], follow: "Ve apartando eso que ya no usas.", close: "Cerrar" };
export const intercambioCopy: Record<Locale, Copy> = {
  es,
  en: { menu: "Exchange", tag: "New · Coming soon", soon: "Coming soon", title: "Give what you don't use, get what you need", text: "A market for swaps and gifts. No money.", cta: "Discover", left: "Planned opening in", units: ["days", "hours", "min", "sec"], follow: "Start setting aside what you no longer use.", close: "Close" },
  ru: { menu: "Обмен", tag: "Новое · Скоро", soon: "Очень скоро", title: "Отдай ненужное, получи нужное", text: "Рынок обмена и дарения. Без денег.", cta: "Узнать", left: "До планируемого открытия", units: ["дней", "часов", "мин", "сек"], follow: "Начинайте откладывать то, чем уже не пользуетесь.", close: "Закрыть" },
  uk: { menu: "Обмін", tag: "Нове · Незабаром", soon: "Вже скоро", title: "Віддай непотрібне, отримай потрібне", text: "Ринок обміну та дарування. Без грошей.", cta: "Дізнатися", left: "До запланованого відкриття", units: ["днів", "годин", "хв", "сек"], follow: "Починайте відкладати те, чим уже не користуєтесь.", close: "Закрити" },
  ast: { ...es, menu: "Intercambéu", soon: "Mui llueu" },
};

const CSS = `
@keyframes ic-in{from{opacity:0;transform:translateY(60px) rotateX(-90deg) scale(.6);filter:blur(8px)}to{opacity:1;transform:none;filter:blur(0)}}
@keyframes ic-wave{0%,100%{translate:0 0}50%{translate:0 -.16em}}
@keyframes ic-shine{to{background-position:-200% 0}}
.ic-l{display:inline-block;animation:ic-in .8s cubic-bezier(.2,.9,.25,1.3) both,ic-wave 2.4s ease-in-out infinite;background:linear-gradient(100deg,#D6B25E 20%,#FFF6DC 40%,#D6B25E 60%,#F0D893 80%);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent}
.ic-card{position:relative;height:6rem;perspective:420px;border-radius:14px;box-shadow:0 14px 28px -10px #000c}
.ic-half{position:absolute;left:0;right:0;height:50%;overflow:hidden;border:1px solid #D6B25E55;backface-visibility:hidden}
.ic-half>span{position:absolute;left:0;right:0;height:200%;display:flex;align-items:center;justify-content:center}
.ic-top{top:0;border-radius:14px 14px 0 0;border-bottom:0;background:linear-gradient(#1F2E4E,#162340);transform-origin:bottom}
.ic-top>span{top:0}
.ic-bot{bottom:0;border-radius:0 0 14px 14px;border-top:0;background:linear-gradient(#101B31,#18264400 160%),#101B31;transform-origin:top}
.ic-bot>span{bottom:0}
.ic-card:after{content:"";position:absolute;left:0;right:0;top:calc(50% - 1px);height:2px;background:#04070D;z-index:3}
.ic-fold{z-index:2;animation:ic-fold .32s cubic-bezier(.55,0,1,.45) both}
.ic-unfold{z-index:2;animation:ic-unfold .38s .32s cubic-bezier(.2,.9,.3,1.25) both}
@keyframes ic-fold{to{transform:rotateX(-90deg);filter:brightness(.55)}}
@keyframes ic-unfold{from{transform:rotateX(90deg);filter:brightness(1.7)}}
@media (min-width:640px){.ic-card{height:7.5rem}}
@media (prefers-reduced-motion:reduce){.ic-l{animation:none}.ic-fold{display:none}.ic-unfold{animation:none}}
`;

/** Split-flap card: when the value changes, the upper half folds down and reveals the new number. */
function Flip({ value }: { value: string }) {
  const [v, setV] = useState({ cur: value, prev: "00" });
  if (value !== v.cur) setV({ cur: value, prev: v.cur });
  const moving = v.cur !== v.prev;
  return <div className="ic-card font-serif text-5xl lining-nums tabular-nums text-[#F0D893] sm:text-6xl" aria-label={v.cur}>
    <div aria-hidden className="ic-half ic-top"><span>{v.cur}</span></div>
    <div aria-hidden className="ic-half ic-bot"><span>{v.prev}</span></div>
    {moving && <div aria-hidden key={`f${v.cur}`} className="ic-half ic-top ic-fold"><span>{v.prev}</span></div>}
    <div aria-hidden key={`u${v.cur}`} className={`ic-half ic-bot${moving ? " ic-unfold" : ""}`}><span>{v.cur}</span></div>
  </div>;
}

function Letters({ text }: { text: string }) {
  let n = 0;
  return <span aria-label={text} role="text">{text.split(" ").map((word, w) => <span key={w} aria-hidden className="mx-[.18em] inline-block whitespace-nowrap">{Array.from(word).map(ch => { const i = n++; return <span key={i} className="ic-l" style={{ animationDelay: `${i * 0.09}s, ${1 + i * 0.12}s` }}>{ch}</span>; })}</span>)}</span>;
}

/** Full-screen «coming soon» with a countdown. Mounted once, opened from the menu or the home card. */
export function IntercambioOverlay() {
  const [locale] = useLocale();
  const t = intercambioCopy[locale];
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const [music, setMusic] = useState(true);
  useEffect(() => { if (!open) pauseMusic(); }, [open]);
  useEffect(() => () => { pauseMusic(); }, []);
  useEffect(() => {
    const show = () => { setNow(Date.now()); setOpen(true); setMusic(true); if (isFestive()) startMusic(); };
    window.addEventListener(EVENT, show);
    return () => window.removeEventListener(EVENT, show);
  }, []);
  useEffect(() => {
    if (!open) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", esc);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { clearInterval(timer); window.removeEventListener("keydown", esc); document.body.style.overflow = overflow; };
  }, [open]);
  if (!open) return null;
  const s = Math.max(0, Math.floor((OPENING - now) / 1000));
  const parts = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
  return <div role="dialog" aria-modal="true" aria-label={t.menu} className="fixed inset-0 z-[70] overflow-y-auto bg-[radial-gradient(circle_at_50%_30%,#1B2A47,#060A12_70%)] text-[#EEE7D7]">
    <style>{CSS}</style>
    <Snow />
    <Garland />
    <button type="button" autoFocus onClick={() => setOpen(false)} aria-label={t.close} className="absolute right-4 top-8 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full ring-1 ring-[#D6B25E]/50"><X className="h-6 w-6" /></button>
    {isFestive() && <button type="button" onClick={() => { if (music) pauseMusic(); else resumeMusic(); setMusic(!music); }} aria-pressed={music} aria-label="Música" className="absolute left-4 top-8 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full ring-1 ring-[#D6B25E]/50">{music ? <Volume2 className="h-6 w-6" /> : <VolumeX className="h-6 w-6" />}</button>}
    <div className="mx-auto flex min-h-full max-w-3xl flex-col items-center justify-center px-5 py-20 text-center">
      <Greeting />
      <p className="text-xs font-bold uppercase tracking-[.3em] text-[#D6B25E]">{t.menu}</p>
      <h2 className="mt-6 font-serif text-6xl leading-tight md:text-8xl" style={{ perspective: 600 }}><Letters key={locale} text={t.soon} /></h2>
      <p className="mt-6 font-serif text-2xl md:text-3xl">{t.title}</p>
      <p className="mt-2 text-slate-300">{t.text}</p>
      {s > 0 && <><p className="mt-10 text-xs font-bold uppercase tracking-[.2em] text-slate-400">{t.left}</p>
        <div role="timer" className="mt-4 grid w-full max-w-md grid-cols-4 gap-2 sm:gap-3">{parts.map((value, i) => <div key={t.units[i]}><Flip value={String(value).padStart(2, "0")} /><div className="mt-2 text-[10px] uppercase tracking-[.14em] text-slate-300">{t.units[i]}</div></div>)}</div></>}
      <p className="mt-10 text-sm text-slate-300">{t.follow}</p>
    </div>
  </div>;
}

export function IntercambioCard() {
  const [locale] = useLocale();
  const t = intercambioCopy[locale];
  return <section className="mx-auto max-w-7xl px-5 pt-16">
    <button type="button" onClick={openIntercambio} className="group grid w-full overflow-hidden rounded-3xl border border-[#D6B25E]/40 bg-[#0C1320] text-left transition hover:-translate-y-1 hover:border-[#F0D893] md:grid-cols-2">
      <img src="/assets/photos/mercado-intercambio-960.webp" alt="" loading="lazy" className="h-full max-h-80 w-full object-cover" />
      <span className="flex flex-col justify-center p-7 md:p-10">
        <span className="text-xs font-bold uppercase tracking-[.18em] text-[#D6B25E]">{t.tag}</span>
        <span className="mt-3 font-serif text-3xl leading-tight md:text-4xl">{t.title}</span>
        <span className="mt-3 text-slate-300">{t.text}</span>
        <span className="mt-6 inline-flex min-h-12 w-fit items-center rounded-full bg-[#D6B25E] px-6 text-sm font-bold text-[#120D05]">{t.cta} ✦</span>
      </span>
    </button>
  </section>;
}
