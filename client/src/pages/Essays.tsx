import type { ReactElement } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link, useRoute } from "wouter";
import { CtaBand } from "@/components/CtaBand";
import { OriginalSiteNavigation } from "@/components/OriginalSiteNavigation";
import { SiteFooter } from "@/components/SiteFooter";
import { ESSAYS, essayBySlug, essayLang, parseEssay } from "@/lib/essays";
import { useLocale } from "@/lib/i18n";
import NotFound from "./NotFound";

const ui = {
  es: { section: "Ideas", title: "Ensayos e ideas.", intro: "Textos de INICIA Foundation que desarrollan nuestro ideario: preguntas incómodas sobre la sociedad, la tecnología y el futuro, dichas sin rodeos.", read: "Leer el ensayo", back: "Todos los ensayos", ideology: "Ideología y principios", locale: "es-ES" },
  en: { section: "Ideas", title: "Essays and ideas.", intro: "Texts by INICIA Foundation that develop our creed: uncomfortable questions about society, technology and the future, asked without beating around the bush.", read: "Read the essay", back: "All essays", ideology: "Ideology and principles", locale: "en-GB" },
  ru: { section: "Идеи", title: "Эссе и идеи.", intro: "Тексты INICIA Foundation, которые развивают наш идеал: неудобные вопросы об обществе, технологиях и будущем, сказанные прямо.", read: "Читать эссе", back: "Все эссе", ideology: "Идеология и принципы", locale: "ru-RU" },
  uk: { section: "Ідеї", title: "Есе та ідеї.", intro: "Тексти INICIA Foundation, які розвивають наш ідеал: незручні питання про суспільство, технології та майбутнє, сказані прямо.", read: "Читати есе", back: "Усі есе", ideology: "Ідеологія та принципи", locale: "uk-UA" },
} as const;

const fmt = (date: string, locale: string) => new Date(`${date}T12:00:00Z`).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" });

function Hero({ kicker, title, lead }: { kicker: string; title: string; lead: string }) {
  return <section className="relative isolate overflow-hidden bg-[#060A12] pt-28 pb-16 text-white"><div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(214,178,94,.18),transparent_60%)]" /><div className="mx-auto max-w-4xl px-5"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#D6B25E]">{kicker}</p><h1 className="mt-4 font-serif text-4xl leading-tight md:text-6xl">{title}</h1><p className="mt-6 text-lg leading-8 text-slate-200">{lead}</p></div></section>;
}

/** /ideologia/ensayos (list) and /ideologia/ensayos/:slug (one essay), in the visitor's language. */
export default function Essays() {
  const [, params] = useRoute("/ideologia/ensayos/:slug");
  const [locale] = useLocale();
  const lang = essayLang(locale);
  const t = ui[lang];

  if (params?.slug) {
    const essay = essayBySlug.get(params.slug);
    if (!essay) return <NotFound />;
    const c = essay.copy[lang];
    const blocks = parseEssay(c.body);
    const items: ReactElement[] = [];
    let list: string[] = [];
    const flush = () => { if (list.length) { const l = list; items.push(<ul key={`ul${items.length}`} className="my-6 space-y-3 border-l-2 border-[#D6B25E]/40 pl-6">{l.map(x => <li key={x} className="leading-8 text-slate-100">{x}</li>)}</ul>); list = []; } };
    blocks.forEach((b, i) => {
      if (b.type === "li") { list.push(b.text); return; }
      flush();
      if (b.type === "h2") items.push(<h2 key={i} className="mt-14 font-serif text-3xl text-[#F0D893] md:text-4xl">{b.text}</h2>);
      else if (b.type === "quote") items.push(<p key={i} className="my-8 font-serif text-2xl leading-snug text-[#F0D893] md:text-3xl">{b.text}</p>);
      else items.push(<p key={i} className="mt-5 text-lg leading-8 text-slate-200">{b.text}</p>);
    });
    flush();
    return <main className="min-h-screen bg-[#060A12] text-[#EEE7D7]"><OriginalSiteNavigation />
      <article>
        <Hero kicker={c.kicker} title={c.title} lead={c.lead} />
        <div className="mx-auto max-w-3xl px-5 pb-20"><p className="text-sm text-slate-400"><time dateTime={essay.date}>{fmt(essay.date, t.locale)}</time> · INICIA Foundation</p>{items}
          <div className="mt-16 flex flex-wrap gap-4"><Link href="/ideologia/ensayos" className="inline-flex min-h-11 items-center rounded-full border border-[#D6B25E]/50 px-5 text-sm font-bold text-[#F0D893]"><ArrowLeft className="mr-2 h-4 w-4" />{t.back}</Link><Link href="/ideologia" className="inline-flex min-h-11 items-center rounded-full bg-[#D6B25E] px-5 text-sm font-bold text-[#120D05]">{t.ideology} <ArrowRight className="ml-2 h-4 w-4" /></Link></div>
        </div>
      </article>
      <CtaBand /><SiteFooter />
    </main>;
  }

  return <main className="min-h-screen bg-[#060A12] text-[#EEE7D7]"><OriginalSiteNavigation />
    <Hero kicker={t.section} title={t.title} lead={t.intro} />
    <section className="mx-auto max-w-4xl px-5 pb-20"><div className="grid gap-6">{ESSAYS.map(e => { const c = e.copy[lang]; return <Link key={e.slug} href={`/ideologia/ensayos/${e.slug}`} className="block rounded-3xl border border-[#D6B25E]/25 bg-[#0A1424] p-8 transition hover:border-[#D6B25E]/60"><p className="text-xs font-bold uppercase tracking-[.15em] text-[#D6B25E]">{fmt(e.date, t.locale)}</p><h2 className="mt-3 font-serif text-3xl text-white">{c.title}</h2><p className="mt-4 leading-7 text-slate-300">{c.lead}</p><span className="mt-6 inline-flex items-center text-sm font-bold text-[#F0D893]">{t.read} <ArrowRight className="ml-2 h-4 w-4" /></span></Link>; })}</div>
      <Link href="/ideologia" className="mt-10 inline-flex min-h-11 items-center rounded-full border border-[#D6B25E]/50 px-5 text-sm font-bold text-[#F0D893]"><ArrowLeft className="mr-2 h-4 w-4" />{t.ideology}</Link>
    </section>
    <CtaBand /><SiteFooter />
  </main>;
}
