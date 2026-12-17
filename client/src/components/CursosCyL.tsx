import { useState } from "react";
import { Presentation, GraduationCap } from "lucide-react";
import { ProgramForm } from "@/components/ProgramForm";
import { useSiteContent } from "@/lib/content";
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
    tabs: [["Quiero apuntarme", "Cuéntanos qué curso te interesa. Te escribiremos cuando se forme tu grupo."], ["Quiero ser formador/a", "¿Sabes enseñar competencias digitales? Buscamos especialistas que quieran compartir lo que saben."]], note: "Plazas limitadas y sujetas a confirmación. Las fechas y el lugar se comunican a cada grupo." },
  en: { title: "Sign up or teach with us", lead: "Two ways to join. We only ask for the essentials; all other questions are optional and answered by choosing.",
    tabs: [["I want to sign up", "Tell us which course interests you. We will write to you when your group is formed."], ["I want to be a trainer", "Can you teach digital skills? We are looking for specialists who want to share what they know."]], note: "Places are limited and subject to confirmation. Dates and venue are given to each group." },
  ru: { title: "Запишитесь или преподавайте с нами", lead: "Два способа присоединиться. Мы просим только самое необходимое; остальные вопросы необязательны, на них отвечают выбором вариантов.",
    tabs: [["Хочу записаться", "Расскажите, какой курс вас интересует. Мы напишем, когда сформируется ваша группа."], ["Хочу стать преподавателем", "Умеете учить цифровым навыкам? Мы ищем специалистов, которые хотят делиться знаниями."]], note: "Количество мест ограничено, места подлежат подтверждению. Даты и место сообщаются каждой группе." },
  uk: { title: "Запишіться або викладайте з нами", lead: "Два способи долучитися. Ми просимо лише найнеобхідніше; решта питань необов'язкові, на них відповідають вибором варіантів.",
    tabs: [["Хочу записатися", "Розкажіть, який курс вас цікавить. Ми напишемо, коли сформується ваша група."], ["Хочу стати викладачем", "Вмієте навчати цифрових навичок? Ми шукаємо фахівців, які хочуть ділитися знаннями."]], note: "Кількість місць обмежена, місця підлягають підтвердженню. Дати й місце повідомляються кожній групі." },
};

const slotCopy = {
  es: { title: "Plazas por curso", hint: "Indicador orientativo según las solicitudes recibidas. Enviar una solicitud no reserva plaza.", levels: { abierto: "Inscripción abierta", pocas: "Quedan pocas plazas", espera: "Lista de espera" }, courses: ["Básico · Palencia", "Básico · Valladolid", "Avanzado · Valladolid"] },
  en: { title: "Places per course", hint: "Guide based on the applications received. Applying does not reserve a place.", levels: { abierto: "Open for sign-up", pocas: "Few places left", espera: "Waiting list" }, courses: ["Basic · Palencia", "Basic · Valladolid", "Advanced · Valladolid"] },
  ru: { title: "Места на курсах", hint: "Ориентировочный индикатор по поступившим заявкам. Заявка не бронирует место.", levels: { abierto: "Набор открыт", pocas: "Мест осталось мало", espera: "Лист ожидания" }, courses: ["Базовый · Паленсия", "Базовый · Вальядолид", "Продвинутый · Вальядолид"] },
  uk: { title: "Місця на курсах", hint: "Орієнтовний індикатор за отриманими заявками. Заявка не бронює місце.", levels: { abierto: "Набір відкритий", pocas: "Місць залишилося мало", espera: "Список очікування" }, courses: ["Базовий · Паленсія", "Базовий · Вальядолід", "Поглиблений · Вальядолід"] },
};
/** Order of the courses as the backend sends them (Spanish names are the keys). */
const SLOT_KEYS = slotCopy.es.courses;
const SLOT_STYLE = { abierto: { bar: "bg-emerald-500", text: "text-emerald-300" }, pocas: { bar: "bg-amber-400", text: "text-amber-300" }, espera: { bar: "bg-red-500", text: "text-red-300" } } as const;

/** Occupancy scale of each course: a word plus a bar that changes colour. Hidden until the backend sends the data. */
function CourseSlots({ language }: { language: keyof typeof slotCopy }) {
  const { data } = useSiteContent();
  const t = slotCopy[language];
  const slots = (data?.cupos ?? []).filter(s => SLOT_KEYS.includes(s.curso) && s.nivel in SLOT_STYLE);
  if (!slots.length) return null;
  return <div className="mt-8 rounded-2xl bg-[#060A12] p-5">
    <h3 className="font-serif text-2xl text-[#F0D893]">{t.title}</h3>
    <ul className="mt-4 space-y-4">{slots.map(slot => {
      const name = t.courses[SLOT_KEYS.indexOf(slot.curso)];
      const style = SLOT_STYLE[slot.nivel];
      // A small minimum keeps the colour visible while there are no applications yet.
      const width = Math.max(6, Math.min(100, Number(slot.pct) || 0));
      return <li key={slot.curso}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm"><span className="font-semibold text-[#EEE7D7]">{name}</span><span className={`font-bold ${style.text}`}>{t.levels[slot.nivel]}</span></div>
        <div role="meter" aria-label={name} aria-valuemin={0} aria-valuemax={100} aria-valuenow={slot.pct} aria-valuetext={t.levels[slot.nivel]} className="mt-2 h-3 overflow-hidden rounded-full bg-[#1A2436]"><div className={`h-full rounded-full transition-all ${style.bar}`} style={{ width: `${width}%` }} /></div>
      </li>;
    })}</ul>
    <p className="mt-4 text-xs leading-5 text-slate-400">{t.hint}</p>
  </div>;
}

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
    <CourseSlots language={contentLocale(locale as Locale)} />
    <div role="tablist" className="mt-8 grid gap-2 sm:grid-cols-2">{TABS.map(({ key, Icon }, i) => <button key={key} role="tab" type="button" aria-selected={tab === key} onClick={() => setTab(key)} className={`flex min-h-12 items-center justify-center gap-2 rounded-full px-4 text-sm font-bold transition ${tab === key ? "bg-[#D6B25E] text-[#120D05]" : "bg-[#060A12] text-[#EEE7D7] hover:bg-[#1A2436]"}`}><Icon className="h-4 w-4" />{t.tabs[i][0]}</button>)}</div>
    <p className="mt-6 text-slate-300">{t.tabs[index][1]}</p>
    <div className="mt-5" role="tabpanel"><ProgramForm key={active.key} config={active.config} project={PROJECT_NAME} /></div>
    <p className="mt-4 text-sm text-slate-400">{t.note}</p>
  </section>;
}
