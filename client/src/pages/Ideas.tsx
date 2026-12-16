import { Lightbulb } from "lucide-react";
import { OriginalSiteNavigation } from "@/components/OriginalSiteNavigation";
import { PageHero } from "@/components/PageHero";
import { ProgramForm } from "@/components/ProgramForm";
import { SiteFooter } from "@/components/SiteFooter";
import { contentLocale, useLocale } from "@/lib/i18n";
import { IDEA } from "@/lib/programForms";

/** "Tu idea cuenta": ideas and opinions from anyone, in the visitor's language. /ideas?proyecto=Name links an idea to a project. */
const copy: Record<"es" | "en" | "ru" | "uk", { alt: string; eyebrow: string; title: string; accent: string; intro: string; note: string }> = {
  es: { alt: "Persona mirando al horizonte", eyebrow: "Tu idea cuenta", title: "Las mejores ideas", accent: "vienen de la comunidad.", intro: "Inicia Foundation crece con lo que vemos juntos. Si se te ocurre un proyecto nuevo, una forma de mejorar lo que hacemos o algo que echas en falta, queremos escucharlo.", note: "Leemos todas las ideas. Las que encajan con lo que hacemos o con algo que podemos empezar pasan a nuestro equipo. Si alguna se publica en la web, será solo con el permiso de quien la propuso." },
  en: { alt: "A person looking at the horizon", eyebrow: "Your idea matters", title: "The best ideas", accent: "come from the community.", intro: "Inicia Foundation grows with what we see together. If you think of a new project, a way to improve what we do or something you feel is missing, we want to hear it.", note: "We read every idea. Those that fit what we do, or something we can start, go to our team. If any is published on the website, it will only be with the permission of the person who proposed it." },
  ru: { alt: "Человек смотрит на горизонт", eyebrow: "Ваша идея важна", title: "Лучшие идеи", accent: "рождаются в сообществе.", intro: "Inicia Foundation растёт благодаря тому, что мы видим вместе. Если вам пришёл в голову новый проект, способ улучшить нашу работу или вам чего-то не хватает, мы хотим об этом услышать.", note: "Мы читаем все идеи. Те, что подходят к нашей работе или к тому, что мы можем начать, передаются нашей команде. Если какая-то идея будет опубликована на сайте, то только с разрешения её автора." },
  uk: { alt: "Людина дивиться на горизонт", eyebrow: "Ваша ідея важлива", title: "Найкращі ідеї", accent: "народжуються в спільноті.", intro: "Inicia Foundation зростає завдяки тому, що ми бачимо разом. Якщо вам спав на думку новий проєкт, спосіб покращити нашу роботу або вам чогось бракує, ми хочемо про це почути.", note: "Ми читаємо всі ідеї. Ті, що підходять до нашої роботи або до того, що ми можемо розпочати, передаються нашій команді. Якщо якусь ідею буде опубліковано на сайті, то лише з дозволу її автора." },
};

export default function Ideas() {
  const [locale] = useLocale();
  const lang = contentLocale(locale);
  const t = copy[lang];
  const project = typeof window !== "undefined" ? (new URLSearchParams(window.location.search).get("proyecto") ?? "").slice(0, 120) || undefined : undefined;
  return <main lang={lang} className="min-h-screen bg-[#060A12] text-[#EEE7D7]"><OriginalSiteNavigation dark />
    <PageHero photo="vision" alt={t.alt} eyebrow={t.eyebrow} title={t.title} accent={t.accent} intro={t.intro} />
    <section className="relative z-10 mx-auto -mt-12 max-w-3xl px-5 pb-20">
      <ProgramForm config={IDEA} project={project} />
      <div className="mt-8 flex gap-3 rounded-2xl border border-[#D6B25E]/20 p-5 text-sm leading-6 text-slate-300"><Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[#D6B25E]" /><p>{t.note}</p></div>
    </section>
    <SiteFooter />
  </main>;
}
