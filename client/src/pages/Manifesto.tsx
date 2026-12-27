import { Mail } from "lucide-react";
import { OriginalSiteNavigation } from "@/components/OriginalSiteNavigation";
import { ManifestoVideo } from "@/components/ManifestoVideo";
import { ShareButtons } from "@/components/Share";
import { SiteFooter } from "@/components/SiteFooter";
import { localeBase, useLocale } from "@/lib/i18n";
import { MANIFESTO_ROUTE, manifestoCopy } from "@/lib/manifesto";
import { CONTACT } from "@/lib/siteConfig";

/** /humanity-forward: public manifesto in the visitor's language. */
export default function Manifesto() {
  const [locale] = useLocale();
  const t = manifestoCopy(locale);
  const url = `https://iniciafoundation.org${localeBase(locale)}${MANIFESTO_ROUTE}`;

  return <main className="min-h-screen bg-[#060A12] text-[#EEE7D7]"><OriginalSiteNavigation />
    <article>
      <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-[#060A12] pt-32 pb-16 text-white">
        <img src="/assets/photos/earth-1920.webp" srcSet="/assets/photos/earth-480.webp 480w, /assets/photos/earth-720.webp 720w, /assets/photos/earth-960.webp 960w, /assets/photos/earth-1920.webp 1920w" sizes="100vw" alt="" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#060A12] via-[#060A12]/60 to-[#060A12]/20" />
        <div className="mx-auto w-full max-w-5xl px-5"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#D6B25E]">{t.kicker} · Inicia Foundation</p><h1 className="mt-4 font-serif text-5xl leading-[1.05] md:text-8xl">{t.title}</h1><p className="mt-5 font-serif text-2xl text-[#F0D893] md:text-4xl">{t.subtitle}</p></div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-16 md:py-24">
        {t.scenes.map(s => <p key={s} className="mb-10 font-serif text-2xl leading-snug text-white md:text-4xl md:leading-snug">{s}</p>)}
        <p className="mt-14 text-lg text-slate-300">{t.noAnswer}</p>
        <div className="mt-14"><ManifestoVideo locale={locale} /></div>
      </section>

      <section className="border-y border-[#D6B25E]/20 bg-[#0A1424]"><div className="mx-auto max-w-3xl px-5 py-16 md:py-20">
        {t.feelings.map(([strong, rest]) => <p key={strong} className="mb-9 text-xl leading-9 text-slate-200"><strong className="block font-serif text-3xl font-normal leading-tight text-[#F0D893] md:text-4xl">{strong}</strong><span className="mt-2 block">{rest}</span></p>)}
        <p className="text-xl leading-9 text-white">{t.proof}</p>
      </div></section>

      <section className="mx-auto max-w-3xl px-5 py-16 md:py-20"><p className="text-lg leading-8 text-slate-200">{t.ai[0]}</p><p className="mt-8 font-serif text-3xl leading-tight text-white md:text-5xl">{t.ai[1]}</p></section>

      <section className="bg-[#D6B25E] text-[#120D05]"><div className="mx-auto max-w-4xl px-5 py-16 md:py-24"><h2 className="font-serif text-3xl leading-tight md:text-5xl md:leading-tight">{t.call}</h2></div></section>

      <section className="mx-auto max-w-3xl px-5 py-16 md:py-20">
        {t.body.map(p => <p key={p} className="mb-7 text-lg leading-8 text-slate-200">{p}</p>)}
        <blockquote className="my-14 border-l-2 border-[#D6B25E] pl-6"><p className="font-serif text-3xl leading-tight text-[#F0D893] md:text-4xl">{t.rule}</p><p className="mt-4 text-lg leading-8 text-slate-300">{t.ruleNote}</p></blockquote>
        <p className="text-lg leading-8 text-slate-200">{t.direction}</p>
        <p className="mt-12 font-serif text-5xl leading-none text-white md:text-7xl">{t.closing}</p>
      </section>

      <section className="border-t border-[#D6B25E]/20 bg-[#0A1424]"><div className="mx-auto max-w-3xl px-5 py-16"><p className="text-lg leading-8 text-slate-200">{t.invite}</p><p className="mt-4 font-serif text-2xl text-[#F0D893]">{t.inviteEnd}</p>
        <a href={`mailto:${CONTACT.email}?subject=Humanity%20Forward`} className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[#D6B25E] px-6 text-sm font-bold text-[#120D05]"><Mail className="mr-2 h-4 w-4" />{t.write}: {CONTACT.email}</a>
        <div className="mt-10"><ShareButtons url={url} text={`${t.title}. ${t.call}`} tag="humanity-forward" /></div>
      </div></section>
    </article>
    <SiteFooter />
  </main>;
}
