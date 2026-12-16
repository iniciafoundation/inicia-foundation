import { ArrowRight, Check } from "lucide-react";
import { Link, useRoute } from "wouter";
import { OriginalSiteNavigation } from "@/components/OriginalSiteNavigation";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { AREAS, type Area, areaBySlug } from "@/lib/areas";
import { localizeArea } from "@/lib/areas.i18n";
import { contentLocale, type Locale, useLocale } from "@/lib/i18n";
import { useProjects } from "@/lib/projects";
import NotFound from "./NotFound";

const SITE = "https://iniciafoundation.org";

const ui: Record<"es" | "en" | "ru" | "uk", { what: string; forWhom: string; projects: string; seeProject: string; faq: string; donate: string; others: string }> = {
  es: { what: "Qué hacemos", forWhom: "Para quién", projects: "Proyectos del área", seeProject: "Ver proyecto", faq: "Preguntas frecuentes", donate: "Donar", others: "Otras áreas de INICIA Foundation" },
  en: { what: "What we do", forWhom: "Who it is for", projects: "Projects in this area", seeProject: "See project", faq: "Frequently asked questions", donate: "Donate", others: "Other areas of INICIA Foundation" },
  ru: { what: "Что мы делаем", forWhom: "Для кого", projects: "Проекты направления", seeProject: "Подробнее о проекте", faq: "Частые вопросы", donate: "Пожертвовать", others: "Другие направления INICIA Foundation" },
  uk: { what: "Що ми робимо", forWhom: "Для кого", projects: "Проєкти напряму", seeProject: "Детальніше про проєкт", faq: "Поширені запитання", donate: "Пожертвувати", others: "Інші напрями INICIA Foundation" },
};
const urlPrefix = (locale: Locale) => (["en", "ru", "uk"].includes(locale) ? `/${locale}` : "");
const plain = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

function AreaBlock({ b }: { b: NonNullable<Area["blocks"]>[number] }) {
  return <div className="rounded-3xl bg-[#0A1424] p-7 ring-1 ring-[#D6B25E]/20">
    <h2 className="font-serif text-3xl">{b.title}</h2>
    {b.text && <p className="mt-4 leading-7 text-slate-200">{b.text}</p>}
    {b.items && <ul className="mt-4 grid gap-2 sm:grid-cols-2">{b.items.map(i => <li key={i} className="flex gap-3 leading-7 text-slate-200"><Check className="mt-1 h-5 w-5 shrink-0 text-[#D6B25E]" />{i}</li>)}</ul>}
    {b.points && <ul className="mt-4 space-y-3">{b.points.map(([t, d]) => <li key={t} className="leading-7 text-slate-200"><strong className="text-[#F0D893]">{t}</strong> {d}</li>)}</ul>}
    {b.note && <p className="mt-4 text-sm leading-6 text-slate-400">{b.note}</p>}
    {b.cta && <Link href={b.cta.href} className="mt-5 inline-flex min-h-11 items-center rounded-full bg-[#D6B25E] px-5 text-sm font-bold text-[#120D05]">{b.cta.label}</Link>}
  </div>;
}

/** Pillar page for one area of work (/areas/:slug), in the visitor's language (texts in areas.i18n.ts).
 *  Doubles as a landing page for search ads: one clear intent, concrete content, two calls to action. */
export default function AreaPage() {
  const [, params] = useRoute("/areas/:slug");
  const [locale] = useLocale();
  const lang = contentLocale(locale);
  const t = ui[lang];
  const base = params ? areaBySlug.get(params.slug) : undefined;
  const { data: projects = [] } = useProjects(lang);
  if (!base) return <NotFound />;
  const area = localizeArea(base, locale);

  const areaProjects = area.projects.map(slug => projects.find(p => p.slug === slug)).filter(Boolean) as typeof projects;
  const others = AREAS.filter(a => a.slug !== area.slug).map(a => localizeArea(a, locale));
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: area.faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "INICIA Foundation", item: `${SITE}${urlPrefix(locale) || "/"}` },
        { "@type": "ListItem", position: 2, name: area.eyebrow, item: `${SITE}${urlPrefix(locale)}/areas/${area.slug}` },
      ],
    },
  ];

  return <main lang={lang} className="min-h-screen bg-[#060A12] text-[#EEE7D7]"><OriginalSiteNavigation dark />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <PageHero photo={area.photo} alt={area.eyebrow} eyebrow={area.eyebrow} title={area.title} accent={area.accent} intro={area.intro}>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={area.cta.href} className="inline-flex min-h-12 items-center rounded-full bg-[#D6B25E] px-6 text-sm font-bold text-[#120D05]">{area.cta.label}</Link>
        <Link href={area.secondaryCta.href} className="inline-flex min-h-12 items-center rounded-full border border-[#D6B25E]/50 px-6 text-sm font-bold text-[#F0D893]">{area.secondaryCta.label}</Link>
      </div>
    </PageHero>

    <section className="mx-auto grid max-w-6xl gap-8 px-5 py-16 lg:grid-cols-2">
      <div><h2 className="font-serif text-4xl">{t.what}</h2><ul className="mt-6 space-y-4">{area.whatWeDo.map(line => <li key={line} className="flex gap-3 leading-7 text-slate-200"><Check className="mt-1 h-5 w-5 shrink-0 text-[#D6B25E]" />{line}</li>)}</ul></div>
      <div className="rounded-3xl bg-[#0A1424] p-7 ring-1 ring-[#D6B25E]/20"><h2 className="font-serif text-3xl">{t.forWhom}</h2><ul className="mt-5 space-y-3">{area.forWhom.map(line => <li key={line} className="flex gap-3 leading-7 text-slate-200"><span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#D6B25E]" />{line}</li>)}</ul></div>
    </section>

    {area.blocks?.some(b => b.position !== "before-projects") && <section className="mx-auto max-w-6xl space-y-6 px-5 pb-16">{area.blocks.filter(b => b.position !== "before-projects").map(b => <AreaBlock key={b.title} b={b} />)}</section>}
    {area.blocks?.some(b => b.position === "before-projects") && <section className="mx-auto max-w-6xl space-y-6 px-5 pb-16">{area.blocks.filter(b => b.position === "before-projects").map(b => <AreaBlock key={b.title} b={b} />)}</section>}
    {areaProjects.length > 0 && <section className="bg-[#0C1320] py-16"><div className="mx-auto max-w-6xl px-5">
      <h2 className="font-serif text-4xl">{lang === "es" ? `Proyectos de ${area.eyebrow.toLowerCase()}` : t.projects}</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{areaProjects.map(p => <Link key={p.slug} href={`/proyectos/${p.slug}`} className="group flex flex-col rounded-3xl bg-[#060A12] p-6 ring-1 ring-[#D6B25E]/20 transition hover:ring-[#D6B25E]/60">
        <p className="text-xs font-bold uppercase tracking-[.14em] text-[#D6B25E]">{p.status}</p>
        <h3 className="mt-3 font-serif text-2xl">{p.title}</h3>
        <p className="mt-3 flex-1 leading-7 text-slate-300">{plain(p.shortDescription).slice(0, 180)}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#F0D893]">{t.seeProject} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
      </Link>)}</div>
      {area.related && <div className="mt-8 flex flex-wrap gap-3">{area.related.map(r => r.href.startsWith("http")
        ? <a key={r.href} href={r.href} className="rounded-full bg-[#D6B25E]/15 px-4 py-2 text-sm font-semibold text-[#F0D893]">{r.label}</a>
        : <Link key={r.href} href={r.href} className="rounded-full bg-[#D6B25E]/15 px-4 py-2 text-sm font-semibold text-[#F0D893]">{r.label}</Link>)}</div>}
    </div></section>}

    <section className="mx-auto max-w-4xl px-5 py-16"><h2 className="font-serif text-4xl">{t.faq}</h2>
      <div className="mt-6 space-y-4">{area.faq.map(f => <details key={f.q} className="rounded-2xl bg-[#0A1424] p-5 ring-1 ring-[#D6B25E]/15" open><summary className="cursor-pointer font-semibold text-[#F0D893]">{f.q}</summary><p className="mt-3 leading-7 text-slate-300">{f.a}</p></details>)}</div>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href={area.cta.href} className="inline-flex min-h-12 items-center rounded-full bg-[#D6B25E] px-6 text-sm font-bold text-[#120D05]">{area.cta.label}</Link>
        <Link href="/donar" className="inline-flex min-h-12 items-center rounded-full border border-[#D6B25E]/50 px-6 text-sm font-bold text-[#F0D893]">{t.donate}</Link>
      </div>
    </section>

    <section className="bg-[#0A1424] px-5 py-14"><div className="mx-auto max-w-6xl"><h2 className="font-serif text-3xl">{t.others}</h2>
      <div className="mt-6 flex flex-wrap gap-3">{others.map(a => <Link key={a.slug} href={`/areas/${a.slug}`} className="rounded-full border border-[#D6B25E]/30 px-4 py-2 text-sm font-semibold text-slate-200 hover:border-[#D6B25E]">{a.eyebrow}</Link>)}</div>
    </div></section>
    <SiteFooter />
  </main>;
}
