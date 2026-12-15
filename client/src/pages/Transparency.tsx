import { Link } from "wouter";
import { ArrowRight, BadgeCheck, FileText, Users } from "lucide-react";
import { OriginalSiteNavigation } from "@/components/OriginalSiteNavigation";
import { SiteFooter } from "@/components/SiteFooter";
import { type Locale, useLocale } from "@/lib/i18n";

/** Figures: «INICIA — Banco de textos para solicitudes» v1.0 (04.12.2026), from the 2021–2025 internal records and the approved annual reports. */
const YEARS = [
  { year: "2021", total: 138, ua: 0 }, { year: "2022", total: 1300, ua: 1024 }, { year: "2023", total: 1044, ua: 768 },
  { year: "2024", total: 926, ua: 512 }, { year: "2025", total: 533, ua: 257 },
];

type Copy = {
  eyebrow: string; title: string; intro: string; resultsTitle: string; families: string; ukr: string; estimate: string;
  highlights: [string, string][]; govTitle: string; gov: string[]; regTitle: string; regs: string[]; docsTitle: string; docs: string[]; docsCta: string; agreementsCta: string;
};

const es: Copy = {
  eyebrow: "Transparencia y resultados", title: "Qué hacemos, con qué y con quién", intro: "Cuentas claras: lo que hemos logrado desde 2021, cómo nos organizamos y en qué registros estamos inscritos.",
  resultsTitle: "Familias atendidas cada año", families: "familias", ukr: "de ellas, ucranianas", estimate: "Estimación elaborada a partir de los registros internos de la entidad.",
  highlights: [["3.941", "familias atendidas entre 2021 y 2025"], ["2.561", "familias ucranianas desplazadas"], ["214", "familias con ayuda alimentaria regular en 2025"], ["27", "personas voluntarias en 2025 (21 en 2024)"]],
  govTitle: "Cómo nos organizamos", gov: ["Asamblea General y Junta Directiva de 3 personas (Presidencia, Secretaría y Tesorería), con cargos no retribuidos.", "Sin personal asalariado: toda la actividad la realiza voluntariado.", "Cuentas de 2024 y 2025 aprobadas por la Asamblea General el 4 de noviembre de 2026.", "Al corriente de obligaciones tributarias y con la Seguridad Social.", "Primera subvención en 2026: 1.117,36 € de la Fundación Municipal de Cultura, Educación y Universidad Popular de Gijón/Xixón para «Reutiliza y forma Joven».", "Declaración de utilidad pública solicitada el 4 de noviembre de 2026 (en trámite)."],
  regTitle: "Registros e identificadores", regs: ["Constituida el 30 de marzo de 2021 · CIF G05426242", "Registro de Asociaciones del Principado de Asturias, n.º 13148 (25/06/2021)", "Entidad de voluntariado inscrita en el Principado de Asturias", "Registro de Entidades de Participación Juvenil del Principado, Sección 4.ª, n.º 36", "Unión Europea: PIC 861942292 · Erasmus+ y Cuerpo Europeo de Solidaridad: OID E10445982"],
  docsTitle: "Documentos a disposición", docs: ["Estatutos", "Memorias de actividades 2024 y 2025", "Cuentas anuales 2024 y 2025", "Certificados de estar al corriente (AEAT y Seguridad Social)"], docsCta: "Pedir un documento", agreementsCta: "Colaborar con un convenio",
};

const copy: Record<Locale, Copy> = {
  es, ast: es,
  en: { ...es, eyebrow: "Transparency and results", title: "What we do, with what and with whom", intro: "Clear accounts: what we have achieved since 2021, how we are organised and where we are registered.", resultsTitle: "Families supported each year", families: "families", ukr: "of them Ukrainian", estimate: "Estimate based on the organisation's internal records.",
    highlights: [["3,941", "families supported 2021–2025"], ["2,561", "displaced Ukrainian families"], ["214", "families with regular food aid in 2025"], ["27", "volunteers in 2025 (21 in 2024)"]],
    govTitle: "How we are organised", gov: ["General Assembly and a 3-member Board (President, Secretary, Treasurer), all unpaid.", "No paid staff: all activity is carried out by volunteers.", "2024 and 2025 accounts approved by the General Assembly on 4 November 2026.", "Up to date with tax and Social Security obligations.", "First grant in 2026: EUR 1,117.36 from the Municipal Foundation for Culture, Education and Popular University of Gijón/Xixón for «Reutiliza y forma Joven».", "Public-utility status requested on 4 November 2026 (pending)."],
    regTitle: "Registrations and IDs", regs: ["Founded on 30 March 2021 · Tax ID G05426242", "Register of Associations of the Principality of Asturias, no. 13148 (25/06/2021)", "Registered volunteering organisation in Asturias", "Youth Participation Register of the Principality, Section 4, no. 36", "European Union: PIC 861942292 · Erasmus+ and European Solidarity Corps: OID E10445982"],
    docsTitle: "Documents available", docs: ["Statutes", "Activity reports 2024 and 2025", "Annual accounts 2024 and 2025", "Tax and Social Security compliance certificates"], docsCta: "Request a document", agreementsCta: "Partner with an agreement" },
  ru: { ...es, eyebrow: "Прозрачность и результаты", title: "Что мы делаем, на какие средства и с кем", intro: "Прозрачная отчётность: чего мы добились с 2021 года, как устроены и где зарегистрированы.", resultsTitle: "Семьи, получившие поддержку, по годам", families: "семей", ukr: "из них украинских", estimate: "Оценка по внутренним записям организации.",
    highlights: [["3 941", "семья получила поддержку в 2021–2025"], ["2 561", "украинская семья-переселенец"], ["214", "семей с регулярной продовольственной помощью в 2025"], ["27", "волонтёров в 2025 (21 в 2024)"]],
    govTitle: "Как мы устроены", gov: ["Общее собрание и правление из 3 человек (президент, секретарь, казначей), без оплаты.", "Без наёмного персонала: вся работа — волонтёрская.", "Отчётность за 2024 и 2025 годы утверждена общим собранием 4 ноября 2026 года.", "Нет задолженностей по налогам и социальному страхованию.", "Первый грант в 2026 году: 1 117,36 € от муниципального фонда культуры и образования Хихона на «Reutiliza y forma Joven».", "Подано заявление на статус общественной пользы (utilidad pública) 4 ноября 2026 года (на рассмотрении)."],
    regTitle: "Реестры и идентификаторы", regs: ["Основана 30 марта 2021 года · CIF G05426242", "Реестр ассоциаций Княжества Астурия, № 13148 (25.06.2021)", "Зарегистрирована как волонтёрская организация в Астурии", "Реестр организаций молодёжного участия, Раздел 4, № 36", "Европейский союз: PIC 861942292 · Erasmus+ и Европейский корпус солидарности: OID E10445982"],
    docsTitle: "Документы по запросу", docs: ["Устав", "Отчёты о деятельности за 2024 и 2025 годы", "Годовая отчётность за 2024 и 2025 годы", "Справки об отсутствии задолженностей (налоги и соцстрах)"], docsCta: "Запросить документ", agreementsCta: "Сотрудничать по соглашению" },
  uk: { ...es, eyebrow: "Прозорість і результати", title: "Що ми робимо, на які кошти й з ким", intro: "Прозора звітність: чого ми досягли з 2021 року, як влаштовані та де зареєстровані.", resultsTitle: "Родини, що отримали підтримку, за роками", families: "родин", ukr: "з них українських", estimate: "Оцінка за внутрішніми записами організації.",
    highlights: [["3 941", "родина отримала підтримку у 2021–2025"], ["2 561", "українська родина-переселенці"], ["214", "родин із регулярною продовольчою допомогою у 2025"], ["27", "волонтерів у 2025 (21 у 2024)"]],
    govTitle: "Як ми влаштовані", gov: ["Загальні збори та правління з 3 осіб (президент, секретар, скарбник), без оплати.", "Без найманого персоналу: уся робота — волонтерська.", "Звітність за 2024 і 2025 роки затверджена загальними зборами 4 листопада 2026 року.", "Немає заборгованостей з податків і соціального страхування.", "Перший грант у 2026 році: 1 117,36 € від муніципального фонду культури й освіти Хіхона на «Reutiliza y forma Joven».", "Подано заяву на статус суспільної корисності (utilidad pública) 4 листопада 2026 року (на розгляді)."],
    regTitle: "Реєстри та ідентифікатори", regs: ["Заснована 30 березня 2021 року · CIF G05426242", "Реєстр асоціацій Князівства Астурія, № 13148 (25.06.2021)", "Зареєстрована як волонтерська організація в Астурії", "Реєстр організацій молодіжної участі, Розділ 4, № 36", "Європейський Союз: PIC 861942292 · Erasmus+ і Європейський корпус солідарності: OID E10445982"],
    docsTitle: "Документи на запит", docs: ["Статут", "Звіти про діяльність за 2024 і 2025 роки", "Річна звітність за 2024 і 2025 роки", "Довідки про відсутність заборгованостей (податки й соцстрах)"], docsCta: "Запросити документ", agreementsCta: "Співпрацювати за угодою" },
};

/** «Puertas abiertas» block — text approved by the President (draft 11.12.2026, Phase 0 approval 15.12.2026).
 *  Questions and criticism are welcome; only false statements and unfounded accusations lead to legal action. */
const openDoors: Record<Locale, { title: string; body: string[]; join: string; ask: string }> = {
  es: { title: "Puertas abiertas: compruébalo desde dentro", body: ["En Inicia Foundation no tenemos nada que esconder. Si tienes dudas sobre cómo trabajamos, la mejor forma de resolverlas es participar: únete como socio/a o voluntario/a, asiste a nuestras actividades y forma parte de todo el proceso, desde la idea hasta los resultados.", "Las preguntas y las críticas constructivas son bienvenidas. Escríbenos a info@iniciafoundation.org y te responderemos por escrito.", "La confianza es la base de nuestro trabajo y nuestra reputación es uno de nuestros principales activos. Por ello, ante la difusión de afirmaciones falsas, acusaciones sin fundamento o cualquier otro ataque a nuestro honor y buen nombre, Inicia Foundation ejercerá todas las acciones legales que le correspondan."], join: "Quiero participar", ask: "Hacer una pregunta" },
  en: { title: "Open doors: see it from the inside", body: ["At Inicia Foundation we have nothing to hide. If you have doubts about how we work, the best way to clear them is to take part: join us as a member or volunteer, come to our activities and be part of the whole process, from the idea to the results.", "Questions and constructive criticism are welcome. Write to info@iniciafoundation.org and we will answer in writing.", "Trust is the foundation of our work and our reputation is one of our main assets. Therefore, in the face of false statements, unfounded accusations or any other attack on our honour and good name, Inicia Foundation will take all legal action available to it."], join: "I want to take part", ask: "Ask a question" },
  ru: { title: "Открытые двери: убедитесь изнутри", body: ["Inicia Foundation нечего скрывать. Если у вас есть сомнения в том, как мы работаем, лучший способ их развеять — участвовать: присоединяйтесь как член организации или волонтёр, приходите на наши мероприятия и пройдите весь путь — от идеи до результата.", "Вопросы и конструктивная критика приветствуются. Напишите на info@iniciafoundation.org, и мы ответим письменно.", "Доверие — основа нашей работы, а репутация — один из главных наших активов. Поэтому в ответ на распространение ложных утверждений, необоснованных обвинений или иных посягательств на нашу честь и доброе имя Inicia Foundation воспользуется всеми доступными ей правовыми средствами."], join: "Хочу участвовать", ask: "Задать вопрос" },
  uk: { title: "Відкриті двері: переконайтеся зсередини", body: ["Inicia Foundation нічого приховувати. Якщо у вас є сумніви щодо того, як ми працюємо, найкращий спосіб їх розвіяти — долучитися: приєднуйтеся як член організації або волонтер, приходьте на наші заходи й пройдіть увесь шлях — від ідеї до результату.", "Запитання та конструктивна критика вітаються. Напишіть на info@iniciafoundation.org, і ми відповімо письмово.", "Довіра — основа нашої роботи, а репутація — один з головних наших активів. Тому у відповідь на поширення неправдивих тверджень, безпідставних звинувачень чи інших посягань на нашу честь і добре ім'я Inicia Foundation скористається всіма доступними їй правовими засобами."], join: "Хочу долучитися", ask: "Поставити запитання" },
  ast: { title: "Puertes abiertes: compruébalo dende dientro", body: ["N'Inicia Foundation nun tenemos nada qu'esconder. Si tienes duldes sobre cómo trabayamos, la meyor forma de resolveles ye participar: xúntate como sociu/a o voluntariu/a, vieni a les nueses actividaes y forma parte de tol procesu, dende la idea hasta los resultaos.", "Les entrugues y les crítiques constructives son bienveníes. Escríbinos a info@iniciafoundation.org y vamos responder per escrito.", "La confianza ye la base del nuesu trabayu y la nuesa reputación ye ún de los nuesos principales activos. Por ello, énte l'espardimientu d'afirmaciones falses, acusaciones ensin fundamentu o cualquier otru ataque al nuesu honor y bon nome, Inicia Foundation va exercer toles aiciones llegales que-y correspuendan."], join: "Quiero participar", ask: "Facer una entruga" },
};

export default function Transparency() {
  const [locale, setLocale] = useLocale();
  const t = copy[locale];
  const od = openDoors[locale];
  const max = Math.max(...YEARS.map(y => y.total));
  const fmt = (n: number) => n.toLocaleString(locale === "en" ? "en-GB" : locale === "ru" ? "ru-RU" : locale === "uk" ? "uk-UA" : "es-ES");
  return <main className="min-h-screen bg-[#060A12] text-[#EEE7D7]">
    <OriginalSiteNavigation locale={locale} onLocaleChange={setLocale} />
    <section className="bg-[#08101E] px-5 pb-14 pt-14"><div className="mx-auto max-w-5xl">
      <p className="text-xs font-bold uppercase tracking-[.2em] text-[#D6B25E]">{t.eyebrow}</p>
      <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">{t.title}</h1>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">{t.intro}</p>
      <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{t.highlights.map(([n, l]) => <div key={l} className="rounded-2xl bg-[#0C1320] p-5 ring-1 ring-[#D6B25E]/20"><dd className="font-serif text-4xl text-[#F0D893]">{n}</dd><dt className="mt-1 text-sm leading-5 text-slate-300">{l}</dt></div>)}</dl>
    </div></section>

    <section className="mx-auto max-w-5xl px-5 pt-14"><div className="rounded-3xl bg-[#0A1424] p-7 ring-1 ring-[#D6B25E]/30">
      <h2 className="font-serif text-3xl">{od.title}</h2>
      {od.body.map(p => <p key={p} className="mt-4 leading-7 text-slate-200">{p}</p>)}
      <div className="mt-6 flex flex-wrap gap-3"><Link href="/contacto?tipo=voluntariado" className="inline-flex min-h-11 items-center rounded-full bg-[#D6B25E] px-5 text-sm font-bold text-[#120D05]">{od.join}</Link><a href="mailto:info@iniciafoundation.org" className="inline-flex min-h-11 items-center rounded-full border border-[#D6B25E]/50 px-5 text-sm font-bold text-[#F0D893]">{od.ask}</a></div>
    </div></section>

    <section className="mx-auto max-w-5xl px-5 py-14">
      <h2 className="font-serif text-3xl">{t.resultsTitle}</h2>
      <div className="mt-6 space-y-3">{YEARS.map(y => <div key={y.year} className="grid grid-cols-[3.5rem_1fr] items-center gap-3">
        <span className="font-bold text-[#D6B25E]">{y.year}</span>
        <div><div className="h-8 overflow-hidden rounded-full bg-white/5"><div className="flex h-full items-center rounded-full bg-gradient-to-r from-[#D6B25E] to-[#F0D893] px-3 text-sm font-bold text-[#120D05]" style={{ width: `${Math.max(12, (y.total / max) * 100)}%` }}>{fmt(y.total)}</div></div>
          {y.ua > 0 && <p className="mt-1 text-xs text-slate-400">{fmt(y.ua)} {t.ukr}</p>}</div>
      </div>)}</div>
      <p className="mt-4 text-xs text-slate-400">{t.estimate}</p>
    </section>

    <section className="mx-auto grid max-w-5xl gap-6 px-5 pb-14 md:grid-cols-2">
      <div className="rounded-3xl bg-[#0C1320] p-7 ring-1 ring-[#D6B25E]/20"><h2 className="flex items-center gap-2 font-serif text-2xl"><Users className="h-6 w-6 text-[#D6B25E]" />{t.govTitle}</h2><ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300">{t.gov.map(x => <li key={x}>{x}</li>)}</ul></div>
      <div className="rounded-3xl bg-[#0C1320] p-7 ring-1 ring-[#D6B25E]/20"><h2 className="flex items-center gap-2 font-serif text-2xl"><BadgeCheck className="h-6 w-6 text-[#D6B25E]" />{t.regTitle}</h2><ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300">{t.regs.map(x => <li key={x}>{x}</li>)}</ul></div>
      <div className="rounded-3xl bg-gradient-to-br from-[#0E1729] to-[#090F1B] p-7 ring-1 ring-[#D6B25E]/25 md:col-span-2"><h2 className="flex items-center gap-2 font-serif text-2xl"><FileText className="h-6 w-6 text-[#D6B25E]" />{t.docsTitle}</h2><ul className="mt-4 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">{t.docs.map(x => <li key={x}>· {x}</li>)}</ul>
        <div className="mt-6 flex flex-wrap gap-3"><Link href="/contacto?tipo=otro" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#D6B25E] px-5 text-sm font-bold text-[#120D05]">{t.docsCta}<ArrowRight className="h-4 w-4" /></Link><Link href="/convenios" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#D6B25E]/50 px-5 text-sm font-bold text-[#F0D893]">{t.agreementsCta}<ArrowRight className="h-4 w-4" /></Link></div></div>
    </section>
    <SiteFooter />
  </main>;
}
