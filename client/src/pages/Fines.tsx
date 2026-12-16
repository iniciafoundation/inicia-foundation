import { ArrowRight, Check } from "lucide-react";
import { Link } from "wouter";
import { OriginalSiteNavigation } from "@/components/OriginalSiteNavigation";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { FIN_GROUPS } from "@/lib/fines";
import { finesText } from "@/lib/fines.i18n";
import { contentLocale, useLocale } from "@/lib/i18n";

/** /fines — every purpose of the statutes on one indexable page, each group linked to the pages where it becomes work.
 *  Spanish is the binding legal text; /en, /ru, /uk show an informative translation (fines.i18n.ts). */
export default function Fines() {
  const [locale] = useLocale();
  const lang = contentLocale(locale);
  const t = finesText(locale);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: "Inicia Foundation",
    url: "https://iniciafoundation.org",
    description: t.vision,
    knowsAbout: t.groups.map(g => g.title),
  };
  return <main lang={lang} className="min-h-screen bg-[#060A12] text-[#EEE7D7]"><OriginalSiteNavigation dark />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <PageHero photo="horizon" alt={t.ui.alt} eyebrow={t.ui.eyebrow} title={t.ui.title} accent={t.ui.accent} intro={t.vision} />
    <section className="mx-auto max-w-6xl px-5 py-16">
      {t.ui.binding && <p className="mb-8 rounded-2xl border border-[#D6B25E]/30 px-5 py-3 text-sm leading-6 text-slate-300">{t.ui.binding}</p>}
      <h2 className="font-serif text-4xl">{t.ui.orientation}</h2>
      <ul className="mt-6 grid gap-3 md:grid-cols-2">{t.orientationList.map(line => <li key={line} className="flex gap-3 leading-7 text-slate-200"><Check className="mt-1 h-5 w-5 shrink-0 text-[#D6B25E]" />{line}</li>)}</ul>
      <p className="mt-8 rounded-3xl bg-[#0A1424] p-6 leading-7 text-slate-200 ring-1 ring-[#D6B25E]/25">{t.priority}</p>
    </section>
    <section className="mx-auto max-w-6xl space-y-8 px-5 pb-16">
      {FIN_GROUPS.map((g, gi) => <article key={g.letter} id={`fines-${g.letter.toLowerCase()}`} className="scroll-mt-28 rounded-3xl bg-[#0C1320] p-7 ring-1 ring-[#D6B25E]/20">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-[#D6B25E]">{t.ui.group} {g.letter}</p>
        <h2 className="mt-2 font-serif text-3xl md:text-4xl">{t.groups[gi].title}</h2>
        <ol className="mt-5 space-y-4">{g.fines.map(([n], fi) => <li key={n} className="flex gap-4 leading-7 text-slate-200"><span className="font-serif text-2xl leading-7 text-[#F0D893]">{t.ui.ordinal(n)}</span><span>{t.groups[gi].fines[fi]}</span></li>)}</ol>
        <div className="mt-6 flex flex-wrap gap-2">{g.links.map((l, li) => <Link key={l.href} href={l.href} className="inline-flex items-center gap-1 rounded-full bg-[#D6B25E]/15 px-4 py-2 text-sm font-semibold text-[#F0D893] hover:bg-[#D6B25E]/25">{t.groups[gi].links[li]}<ArrowRight className="h-3.5 w-3.5" /></Link>)}</div>
      </article>)}
      <p className="text-sm leading-6 text-slate-400">{t.ui.note}</p>
      <div className="flex flex-wrap gap-3"><Link href="/proyectos" className="inline-flex min-h-12 items-center rounded-full bg-[#D6B25E] px-6 text-sm font-bold text-[#120D05]">{t.ui.projects}</Link><Link href="/ideologia" className="inline-flex min-h-12 items-center rounded-full border border-[#D6B25E]/50 px-6 text-sm font-bold text-[#F0D893]">{t.ui.ideology}</Link></div>
    </section>
    <SiteFooter />
  </main>;
}
