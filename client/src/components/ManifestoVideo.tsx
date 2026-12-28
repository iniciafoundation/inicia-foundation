import { useState } from "react";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "wouter";
import type { Locale } from "@/lib/i18n";
import { MANIFESTO_ROUTE, manifestoCopy } from "@/lib/manifesto";

/** Spanish and English are YouTube Shorts; Russian and Ukrainian are served from this site. */
type Video = { id?: string; src?: string; poster: string };
const ES: Video = { id: "OY6umpGwId8", poster: "/assets/manifesto/video-es.webp" };
const VIDEOS: Record<Locale, Video> = {
  es: ES, ast: ES,
  en: { id: "_OeYmWiIB40", poster: "/assets/manifesto/video-en.webp" },
  ru: { src: "/assets/manifesto/humanity-forward-ru.mp4", poster: "/assets/manifesto/video-ru.webp" },
  uk: { src: "/assets/manifesto/humanity-forward-uk.mp4", poster: "/assets/manifesto/video-uk.webp" },
};
const copy: Record<Locale, { ask: string; read: string; play: string }> = {
  es: { ask: "Un niño pregunta: «¿Y por qué la gente no puede simplemente hacerlo junta?»", read: "Lee el manifiesto", play: "Ver el vídeo de Humanity Forward (34 segundos)" },
  en: { ask: "A child is asking: “Why can’t people just do it together?”", read: "Read the manifesto", play: "Play the Humanity Forward video (34 seconds)" },
  ru: { ask: "Ребёнок спрашивает: «А почему люди не могут просто сделать это вместе?»", read: "Прочитать манифест", play: "Смотреть видео Humanity Forward (34 секунды)" },
  uk: { ask: "Дитина питає: «А чому люди не можуть просто зробити це разом?»", read: "Прочитати маніфест", play: "Дивитися відео Humanity Forward (34 секунди)" },
  ast: { ask: "Un neñu pregunta: «¿Y por qué la xente nun pue facelo xunta?»", read: "Llei'l manifiestu", play: "Ver el videu de Humanity Forward (34 segundos)" },
};

/** Vertical video: the player loads only on click. */
export function ManifestoVideo({ locale }: { locale: Locale }) {
  const [play, setPlay] = useState(false);
  const v = VIDEOS[locale];
  const label = copy[locale].play;
  return <div className="relative mx-auto aspect-[9/16] w-full max-w-[300px] overflow-hidden rounded-3xl bg-[#060A12] shadow-[0_30px_80px_rgba(0,0,0,.6)] ring-1 ring-[#D6B25E]/40">
    {play && v.src ? <video className="absolute inset-0 h-full w-full" src={v.src} poster={v.poster} controls autoPlay playsInline aria-label={label} />
      : play ? <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1`} title={label} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
      : <button type="button" onClick={() => setPlay(true)} aria-label={label} className="group absolute inset-0"><img src={v.poster} width={720} height={1280} alt="" loading="lazy" className="h-full w-full object-cover" /><span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#D6B25E] text-[#0B1E3A] shadow-2xl transition group-hover:scale-105"><Play className="ml-1 h-7 w-7" /></span></button>}
  </div>;
}

/** Home page block: the child's question, the call and the video. */
export function ManifestoFeature({ locale }: { locale: Locale }) {
  const t = manifestoCopy(locale);
  return <section aria-labelledby="manifesto-title" className="mx-auto max-w-7xl px-5 pt-24"><div className="grid items-center gap-10 rounded-3xl border border-[#D6B25E]/30 bg-gradient-to-br from-[#0E1D3C] to-[#070D1A] px-6 py-10 md:grid-cols-[1.4fr_1fr] md:p-14">
    <div><p className="text-[11px] font-semibold uppercase tracking-[.3em] text-[#D6B25E]">{t.kicker}</p><h2 id="manifesto-title" className="mt-3 font-serif text-5xl leading-none md:text-7xl">{t.title}</h2><p className="mt-7 font-serif text-2xl leading-snug text-[#F0D893] md:text-3xl md:leading-snug">{copy[locale].ask}</p><p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">{t.call}</p>
      <Link href={MANIFESTO_ROUTE} className="mt-9 inline-flex min-h-12 items-center rounded-full bg-[#D6B25E] px-7 text-sm font-bold text-[#120D05] transition hover:bg-[#F0D893]">{copy[locale].read}<ArrowRight className="ml-2 h-4 w-4" /></Link></div>
    <ManifestoVideo locale={locale} />
  </div></section>;
}
