import { useState } from "react";
import { Presentation, GraduationCap } from "lucide-react";
import { ProgramForm } from "@/components/ProgramForm";
import { type Locale, contentLocale, useLocale } from "@/lib/i18n";
import { CURSOS_CYL, DOCENTES_CYL } from "@/lib/programForms";

/** Slug of the project "Competencias digitales para jóvenes de Castilla y León" in the public catalogue. */
export const CURSOS_CYL_SLUG = "competencias-digitales-castilla-y-leon";
const PROJECT_NAME = "Competencias digitales para jóvenes de Castilla y León";

/** Logos only, no text: Junta de Castilla y León, EU flag, Valladolid, Palencia (FSE+ to be added once the file is available). */
export function CursosLogos({ compact = false }: { compact?: boolean }) {
  return <aside aria-label="Logos" className={`flex flex-wrap items-center justify-center gap-x-12 gap-y-6 rounded-3xl bg-white ${compact ? "p-4" : "p-6"}`}>
    <img src="/assets/partners/junta-cyl.png" width={130} height={82} alt="Junta de Castilla y León" className="h-[82px] w-auto" />
    <img src="/assets/partners/eu-flag.svg" width={123} height={82} alt="Unión Europea" className="h-[82px] w-auto" />
    <img src="/assets/partners/valladolid.webp" width={78} height={82} alt="Valladolid" className="h-[82px] w-auto" />
    <img src="/assets/partners/palencia.svg" width={89} height={82} alt="Palencia" className="h-[82px] w-auto" />
  </aside>;
}

const copy: Record<"es" | "en" | "ru" | "uk", { title: string; lead: string; tabs: [string, string][]; note: string }> = {
  es: { title: "Apúntate o enseña con nosotros", lead: "Dos formas de sumarte. Solo necesitamos lo imprescindible; el resto de preguntas son opcionales y se responden eligiendo.",
    tabs: [["Quiero apuntarme", "Cuéntanos qué curso te interesa. Te escribiremos cuando se forme tu grupo."], ["Quiero ser formador/a", "¿Sabes enseñar competencias digitales? Buscamos especialistas que quieran compartir lo que saben."]], note: "Plazas limitadas. Las fechas y el lugar se comunican a cada grupo." },
  en: { title: "Sign up or teach with us", lead: "Two ways to join. We only ask for the essentials; all other questions are optional and answered by choosing.",
    tabs: [["I want to sign up", "Tell us which course interests you. We will write to you when your group is formed."], ["I want to be a trainer", "Can you teach digital skills? We are looking for specialists who want to share what they know."]], note: "Places are limited. Dates and venue are given to each group." },
  ru: { title: "Запишитесь или преподавайте с нами", lead: "Два способа присоединиться. Мы просим только самое необходимое; остальные вопросы необязательны, на них отвечают выбором вариантов.",
    tabs: [["Хочу записаться", "Расскажите, какой курс вас интересует. Мы напишем, когда сформируется ваша группа."], ["Хочу стать преподавателем", "Умеете учить цифровым навыкам? Мы ищем специалистов, которые хотят делиться знаниями."]], note: "Количество мест ограничено. Даты и место сообщаются каждой группе." },
  uk: { title: "Запишіться або викладайте з нами", lead: "Два способи долучитися. Ми просимо лише найнеобхідніше; решта питань необов'язкові, на них відповідають вибором варіантів.",
    tabs: [["Хочу записатися", "Розкажіть, який курс вас цікавить. Ми напишемо, коли сформується ваша група."], ["Хочу стати викладачем", "Вмієте навчати цифрових навичок? Ми шукаємо фахівців, які хочуть ділитися знаннями."]], note: "Кількість місць обмежена. Дати й місце повідомляються кожній групі." },
};

const TABS = [{ key: "participante", Icon: GraduationCap, config: CURSOS_CYL }, { key: "formador", Icon: Presentation, config: DOCENTES_CYL }] as const;

/** The two sign-up forms of the courses project: participants and trainers. */
export function CursosForms() {
  const [locale] = useLocale();
  const t = copy[contentLocale(locale as Locale)];
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>(() => {
    const value = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("formulario") : null;
    return value === "formador" ? "formador" : "participante";
  });
  const index = tab === "participante" ? 0 : 1;
  const active = TABS[index];
  return <section id="unete" className="mt-12 scroll-mt-24 rounded-3xl bg-[#0A1424] p-6 sm:p-10">
    <h2 className="font-serif text-4xl text-[#EEE7D7]">{t.title}</h2>
    <p className="mt-4 leading-7 text-slate-300">{t.lead}</p>
    <div role="tablist" className="mt-8 grid gap-2 sm:grid-cols-2">{TABS.map(({ key, Icon }, i) => <button key={key} role="tab" type="button" aria-selected={tab === key} onClick={() => setTab(key)} className={`flex min-h-12 items-center justify-center gap-2 rounded-full px-4 text-sm font-bold transition ${tab === key ? "bg-[#D6B25E] text-[#120D05]" : "bg-[#060A12] text-[#EEE7D7] hover:bg-[#1A2436]"}`}><Icon className="h-4 w-4" />{t.tabs[i][0]}</button>)}</div>
    <p className="mt-6 text-slate-300">{t.tabs[index][1]}</p>
    <div className="mt-5" role="tabpanel"><ProgramForm key={active.key} config={active.config} project={PROJECT_NAME} /></div>
    <p className="mt-4 text-sm text-slate-400">{t.note}</p>
  </section>;
}
