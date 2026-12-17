import { useState } from "react";
import { Building2, GraduationCap } from "lucide-react";
import { OriginalSiteNavigation } from "@/components/OriginalSiteNavigation";
import { PageHero } from "@/components/PageHero";
import { ProgramForm } from "@/components/ProgramForm";
import { ShareBlock } from "@/components/Share";
import { SiteFooter } from "@/components/SiteFooter";
import { contentLocale, localeBase, useLocale } from "@/lib/i18n";
import { CURSOS_CYL, CURSOS_CYL_ENTIDAD } from "@/lib/programForms";
import { SITE_URL } from "@/lib/participation";

/** Free digital-skills courses for young people in Castilla y León (Palencia and Valladolid), in the visitor's language. */
type Copy = {
  alt: string; eyebrow: string; title: string; accent: string; intro: string; cta: string; cta2: string;
  coursesTitle: string; courses: { name: string; city: string; level: string; facts: string; text: string }[];
  learnTitle: string; learn: string[]; whoTitle: string; who: string[]; stepsTitle: string; steps: [string, string][];
  joinTitle: string; joinText: string; tabs: [string, string][]; share: string; note: string;
};

const copy: Record<"es" | "en" | "ru" | "uk", Copy> = {
  es: {
    alt: "Jóvenes aprendiendo competencias digitales en un aula", eyebrow: "Castilla y León · Formación gratuita", title: "Competencias digitales", accent: "para tu primer paso al empleo.",
    intro: "Cursos presenciales y gratuitos de 60 horas para jóvenes de Castilla y León, en Palencia y Valladolid. Aprende a buscar empleo, hacer trámites online, protegerte en internet y crear tu perfil profesional digital, con grupos reducidos y apoyo individual.",
    cta: "Quiero apuntarme", cta2: "Tengo una entidad o un grupo",
    coursesTitle: "Tres cursos, dos ciudades",
    courses: [
      { name: "Competencias digitales básicas para el empleo", city: "Palencia", level: "Nivel básico", facts: "60 horas · presencial · 25 plazas", text: "Para jóvenes con poca cualificación que quieren dar el primer paso: encontrar ofertas, hacer su currículum y relacionarse con la Administración por internet." },
      { name: "Competencias digitales básicas para el empleo", city: "Valladolid", level: "Nivel básico", facts: "60 horas · presencial · 25 plazas", text: "El mismo curso, en Valladolid: ordenador, correo, trámites electrónicos, seguridad y un perfil profesional digital propio." },
      { name: "Competencias digitales avanzadas para el empleo cualificado", city: "Valladolid", level: "Nivel avanzado", facts: "60 horas · presencial · 20 plazas", text: "Para jóvenes con titulación en desempleo: gestión de datos, colaboración profesional, automatización de tareas, ciberseguridad y uso responsable de la inteligencia artificial." },
    ],
    learnTitle: "Qué vas a aprender",
    learn: ["Buscar y evaluar información y ofertas de empleo, y detectar bulos.", "Comunicarte de forma profesional: correo, videollamadas y trabajo colaborativo.", "Hacer trámites online: sede electrónica, certificado digital, Cl@ve y Garantía Juvenil.", "Crear tu currículum, tu carta de presentación y tu perfil profesional digital.", "Protegerte de fraudes y cuidar tus datos y tu bienestar digital.", "Resolver problemas técnicos y elegir la herramienta adecuada para cada tarea."],
    whoTitle: "Para quién son", who: ["Jóvenes empadronados en Castilla y León.", "Inscritos en Garantía Juvenil. Si aún no lo estás, te ayudamos a inscribirte.", "En desempleo y con ganas de mejorar sus oportunidades laborales.", "No hace falta experiencia previa en el curso básico."],
    stepsTitle: "Cómo funciona",
    steps: [["Apúntate", "Rellena el formulario. Son unos minutos."], ["Formamos el grupo", "Reunimos a las personas de tu ciudad y te avisamos de fechas y lugar."], ["Aprende", "60 horas presenciales con grupos reducidos y apoyo individual."], ["Certificado", "Recibes un certificado de aprovechamiento con las competencias y niveles alcanzados."]],
    joinTitle: "Apúntate o ayúdanos a formar grupos", joinText: "Si eres joven, apúntate. Si trabajas con jóvenes o tienes un espacio, ayúdanos a reunir un grupo o a difundir los cursos.",
    tabs: [["Soy joven y quiero apuntarme", "Cuéntanos qué curso te interesa. Te escribiremos cuando se forme tu grupo."], ["Soy una entidad o puedo reunir un grupo", "Entidades, servicios de juventud, centros educativos y empresas: reunid a un grupo, difundid los cursos o cedednos un aula."]],
    share: "Cursos gratuitos de competencias digitales para jóvenes en Palencia y Valladolid, de Inicia Foundation. Apúntate o difúndelo 👉", note: "Plazas limitadas. Las fechas y el lugar se comunican a cada grupo.",
  },
  en: {
    alt: "Young people learning digital skills in a classroom", eyebrow: "Castilla y León · Free training", title: "Digital skills", accent: "for your first step into work.",
    intro: "Free 60-hour classroom courses for young people in Castilla y León, in Palencia and Valladolid. Learn to look for work, handle paperwork online, stay safe on the internet and build your digital professional profile, in small groups with one-to-one support.",
    cta: "Sign me up", cta2: "I have an organisation or a group",
    coursesTitle: "Three courses, two cities",
    courses: [
      { name: "Basic digital skills for employment", city: "Palencia", level: "Basic level", facts: "60 hours · in person · 25 places", text: "For young people with few qualifications who want to take the first step: find job offers, write a CV and deal with the administration online." },
      { name: "Basic digital skills for employment", city: "Valladolid", level: "Basic level", facts: "60 hours · in person · 25 places", text: "The same course in Valladolid: computer, email, online procedures, security and your own digital professional profile." },
      { name: "Advanced digital skills for skilled employment", city: "Valladolid", level: "Advanced level", facts: "60 hours · in person · 20 places", text: "For unemployed young people with qualifications: data management, professional collaboration, task automation, cybersecurity and responsible use of artificial intelligence." },
    ],
    learnTitle: "What you will learn",
    learn: ["Search for and evaluate information and job offers, and spot fake news.", "Communicate professionally: email, video calls and collaborative work.", "Handle procedures online: electronic office, digital certificate, Cl@ve and Youth Guarantee.", "Create your CV, cover letter and digital professional profile.", "Protect yourself from fraud and look after your data and digital wellbeing.", "Solve technical problems and choose the right tool for each task."],
    whoTitle: "Who they are for", who: ["Young people registered as residents in Castilla y León.", "Registered in the Youth Guarantee (Garantía Juvenil). If you are not yet, we help you register.", "Unemployed and keen to improve their job prospects.", "No previous experience needed for the basic course."],
    stepsTitle: "How it works",
    steps: [["Sign up", "Fill in the form. It takes a few minutes."], ["We form the group", "We bring together people in your city and tell you the dates and venue."], ["Learn", "60 hours in person, in small groups with individual support."], ["Certificate", "You receive a certificate showing the skills and levels you reached."]],
    joinTitle: "Sign up or help us form groups", joinText: "If you are young, sign up. If you work with young people or have a space, help us bring together a group or spread the word.",
    tabs: [["I'm young and want to sign up", "Tell us which course interests you. We will write to you when your group is formed."], ["I'm an organisation or can bring a group", "Organisations, youth services, schools and companies: bring a group together, spread the word or lend us a classroom."]],
    share: "Free digital skills courses for young people in Palencia and Valladolid, by Inicia Foundation. Sign up or share 👉", note: "Places are limited. Dates and venue are given to each group.",
  },
  ru: {
    alt: "Молодёжь осваивает цифровые навыки в аудитории", eyebrow: "Кастилья-и-Леон · Бесплатное обучение", title: "Цифровые навыки", accent: "для первого шага к работе.",
    intro: "Бесплатные очные курсы по 60 часов для молодёжи Кастилии-и-Леона в Паленсии и Вальядолиде. Вы научитесь искать работу, оформлять документы онлайн, защищаться в интернете и создавать цифровой профессиональный профиль — в малых группах и с индивидуальной поддержкой.",
    cta: "Хочу записаться", cta2: "У меня организация или группа",
    coursesTitle: "Три курса, два города",
    courses: [
      { name: "Базовые цифровые навыки для трудоустройства", city: "Паленсия", level: "Базовый уровень", facts: "60 часов · очно · 25 мест", text: "Для молодёжи с невысокой квалификацией, которая хочет сделать первый шаг: находить вакансии, составлять резюме и общаться с администрацией через интернет." },
      { name: "Базовые цифровые навыки для трудоустройства", city: "Вальядолид", level: "Базовый уровень", facts: "60 часов · очно · 25 мест", text: "Тот же курс в Вальядолиде: компьютер, почта, электронные процедуры, безопасность и собственный цифровой профессиональный профиль." },
      { name: "Продвинутые цифровые навыки для квалифицированной работы", city: "Вальядолид", level: "Продвинутый уровень", facts: "60 часов · очно · 20 мест", text: "Для безработных молодых людей с образованием: работа с данными, профессиональное сотрудничество, автоматизация задач, кибербезопасность и ответственное использование искусственного интеллекта." },
    ],
    learnTitle: "Чему вы научитесь",
    learn: ["Искать и оценивать информацию и вакансии, распознавать фейки.", "Общаться профессионально: почта, видеозвонки и совместная работа.", "Оформлять документы онлайн: электронная приёмная, цифровой сертификат, Cl@ve и Garantía Juvenil.", "Составлять резюме, сопроводительное письмо и цифровой профессиональный профиль.", "Защищаться от мошенников, беречь свои данные и цифровое благополучие.", "Решать технические проблемы и выбирать подходящий инструмент для каждой задачи."],
    whoTitle: "Для кого", who: ["Молодые люди, прописанные в Кастилье-и-Леоне.", "Зарегистрированные в Garantía Juvenil. Если вы ещё не зарегистрированы, мы поможем.", "Безработные, которые хотят улучшить свои шансы на работу.", "Для базового курса опыт не нужен."],
    stepsTitle: "Как это работает",
    steps: [["Запишитесь", "Заполните анкету — это займёт несколько минут."], ["Мы формируем группу", "Собираем людей из вашего города и сообщаем даты и место."], ["Учитесь", "60 часов очно, в малых группах, с индивидуальной поддержкой."], ["Сертификат", "Вы получаете сертификат с перечнем навыков и достигнутых уровней."]],
    joinTitle: "Запишитесь или помогите собрать группы", joinText: "Если вы молоды — запишитесь. Если вы работаете с молодёжью или у вас есть помещение, помогите собрать группу или рассказать о курсах.",
    tabs: [["Я молод(а) и хочу записаться", "Расскажите, какой курс вас интересует. Мы напишем вам, когда сформируется группа."], ["Я организация или могу собрать группу", "Организации, молодёжные службы, учебные заведения и компании: соберите группу, расскажите о курсах или предоставьте нам аудиторию."]],
    share: "Бесплатные курсы цифровых навыков для молодёжи в Паленсии и Вальядолиде от Inicia Foundation. Запишитесь или поделитесь 👉", note: "Количество мест ограничено. Даты и место сообщаются каждой группе.",
  },
  uk: {
    alt: "Молодь опановує цифрові навички в аудиторії", eyebrow: "Кастилія-і-Леон · Безкоштовне навчання", title: "Цифрові навички", accent: "для першого кроку до роботи.",
    intro: "Безкоштовні очні курси по 60 годин для молоді Кастилії-і-Леона в Паленсії та Вальядоліді. Ви навчитеся шукати роботу, оформлювати документи онлайн, захищатися в інтернеті та створювати цифровий професійний профіль — у малих групах і з індивідуальною підтримкою.",
    cta: "Хочу записатися", cta2: "У мене організація або група",
    coursesTitle: "Три курси, два міста",
    courses: [
      { name: "Базові цифрові навички для працевлаштування", city: "Паленсія", level: "Базовий рівень", facts: "60 годин · очно · 25 місць", text: "Для молоді з невисокою кваліфікацією, яка хоче зробити перший крок: знаходити вакансії, складати резюме та спілкуватися з адміністрацією через інтернет." },
      { name: "Базові цифрові навички для працевлаштування", city: "Вальядолід", level: "Базовий рівень", facts: "60 годин · очно · 25 місць", text: "Той самий курс у Вальядоліді: комп'ютер, пошта, електронні процедури, безпека та власний цифровий професійний профіль." },
      { name: "Просунуті цифрові навички для кваліфікованої роботи", city: "Вальядолід", level: "Просунутий рівень", facts: "60 годин · очно · 20 місць", text: "Для безробітної молоді з освітою: робота з даними, професійна співпраця, автоматизація завдань, кібербезпека та відповідальне використання штучного інтелекту." },
    ],
    learnTitle: "Чого ви навчитеся",
    learn: ["Шукати й оцінювати інформацію та вакансії, розпізнавати фейки.", "Спілкуватися професійно: пошта, відеодзвінки та спільна робота.", "Оформлювати документи онлайн: електронна приймальня, цифровий сертифікат, Cl@ve та Garantía Juvenil.", "Складати резюме, супровідний лист і цифровий професійний профіль.", "Захищатися від шахраїв, берегти свої дані та цифровий добробут.", "Розв'язувати технічні проблеми й обирати відповідний інструмент для кожного завдання."],
    whoTitle: "Для кого", who: ["Молоді люди, прописані в Кастилії-і-Леоні.", "Зареєстровані в Garantía Juvenil. Якщо ви ще не зареєстровані, ми допоможемо.", "Безробітні, які хочуть покращити свої шанси на роботу.", "Для базового курсу досвід не потрібен."],
    stepsTitle: "Як це працює",
    steps: [["Запишіться", "Заповніть анкету — це займе кілька хвилин."], ["Ми формуємо групу", "Збираємо людей з вашого міста та повідомляємо дати й місце."], ["Навчайтеся", "60 годин очно, у малих групах, з індивідуальною підтримкою."], ["Сертифікат", "Ви отримуєте сертифікат з переліком навичок і досягнутих рівнів."]],
    joinTitle: "Запишіться або допоможіть зібрати групи", joinText: "Якщо ви молоді — запишіться. Якщо ви працюєте з молоддю або маєте приміщення, допоможіть зібрати групу чи розповісти про курси.",
    tabs: [["Я молодий(а) і хочу записатися", "Розкажіть, який курс вас цікавить. Ми напишемо вам, коли сформується група."], ["Я організація або можу зібрати групу", "Організації, молодіжні служби, навчальні заклади та компанії: зберіть групу, розкажіть про курси або надайте нам аудиторію."]],
    share: "Безкоштовні курси цифрових навичок для молоді в Паленсії та Вальядоліді від Inicia Foundation. Запишіться або поділіться 👉", note: "Кількість місць обмежена. Дати й місце повідомляються кожній групі.",
  },
};

const TABS = [{ key: "joven", Icon: GraduationCap, config: CURSOS_CYL }, { key: "entidad", Icon: Building2, config: CURSOS_CYL_ENTIDAD }] as const;

export default function DigitalCyL() {
  const [locale] = useLocale();
  const lang = contentLocale(locale);
  const t = copy[lang];
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>(() => {
    const value = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("formulario") : null;
    return value === "entidad" ? "entidad" : "joven";
  });
  const index = tab === "joven" ? 0 : 1;
  const active = TABS[index];
  const open = (key: typeof tab) => { setTab(key); document.getElementById("unete")?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const bullet = <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#D6B25E]" />;

  return <main lang={lang} className="min-h-screen bg-[#060A12] text-[#EEE7D7]"><OriginalSiteNavigation dark />
    <PageHero photo="learning" alt={t.alt} eyebrow={t.eyebrow} title={t.title} accent={t.accent} intro={t.intro}>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={() => open("joven")} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#D6B25E] px-6 text-sm font-bold text-[#120D05]"><GraduationCap className="h-4 w-4" />{t.cta}</button>
        <button type="button" onClick={() => open("entidad")} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 px-6 text-sm font-bold text-white hover:bg-white/10"><Building2 className="h-4 w-4" />{t.cta2}</button>
      </div>
    </PageHero>

    <section className="mx-auto max-w-6xl px-5 py-16"><h2 className="font-serif text-4xl">{t.coursesTitle}</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">{t.courses.map(course => <article key={course.city + course.level} className="flex flex-col rounded-3xl bg-[#0C1320] p-6 ring-1 ring-[#D6B25E]/20">
        <p className="text-xs font-bold uppercase tracking-wider text-[#D6B25E]">{course.city} · {course.level}</p>
        <h3 className="mt-3 font-serif text-2xl text-[#F0D893]">{course.name}</h3>
        <p className="mt-3 flex-1 leading-7 text-slate-300">{course.text}</p>
        <p className="mt-4 rounded-full bg-[#060A12] px-4 py-2 text-sm font-semibold text-[#EEE7D7]">{course.facts}</p>
      </article>)}</div>
    </section>

    <section className="mx-auto grid max-w-6xl gap-5 px-5 pb-16 lg:grid-cols-2">
      <div className="rounded-3xl bg-[#0C1320] p-7 ring-1 ring-[#D6B25E]/20"><h2 className="font-serif text-3xl">{t.learnTitle}</h2><ul className="mt-5 space-y-3">{t.learn.map(line => <li key={line} className="flex gap-3 leading-7 text-slate-200">{bullet}{line}</li>)}</ul></div>
      <div className="rounded-3xl bg-[#0A1424] p-7"><h2 className="font-serif text-3xl">{t.whoTitle}</h2><ul className="mt-5 space-y-3">{t.who.map(line => <li key={line} className="flex gap-3 leading-7 text-slate-200">{bullet}{line}</li>)}</ul></div>
    </section>

    <section className="mx-auto max-w-6xl px-5 pb-16"><h2 className="font-serif text-4xl">{t.stepsTitle}</h2>
      <ol className="mt-8 grid gap-4 md:grid-cols-4">{t.steps.map(([title, text], i) => <li key={title} className="rounded-3xl bg-[#0C1320] p-6 ring-1 ring-[#D6B25E]/15"><span className="font-serif text-4xl text-[#D6B25E]">{i + 1}</span><h3 className="mt-2 font-serif text-2xl">{title}</h3><p className="mt-2 leading-7 text-slate-300">{text}</p></li>)}</ol>
    </section>

    <section id="unete" className="scroll-mt-24 bg-[#0A1424] px-5 py-16"><div className="mx-auto max-w-4xl">
      <h2 className="font-serif text-4xl md:text-5xl">{t.joinTitle}</h2>
      <p className="mt-4 leading-7 text-slate-300">{t.joinText}</p>
      <div role="tablist" className="mt-8 grid gap-2 sm:grid-cols-2">{TABS.map(({ key, Icon }, i) => <button key={key} role="tab" type="button" aria-selected={tab === key} onClick={() => setTab(key)} className={`flex min-h-12 items-center justify-center gap-2 rounded-full px-4 text-sm font-bold transition ${tab === key ? "bg-[#D6B25E] text-[#120D05]" : "bg-[#060A12] text-[#EEE7D7] hover:bg-[#1A2436]"}`}><Icon className="h-4 w-4" />{t.tabs[i][0]}</button>)}</div>
      <p className="mt-6 text-slate-300">{t.tabs[index][1]}</p>
      <div className="mt-5" role="tabpanel"><ProgramForm key={active.key} config={active.config} project="Cursos de competencias digitales · Castilla y León" /></div>
      <p className="mt-4 text-sm text-slate-400">{t.note}</p>
    </div></section>

    <section className="mx-auto max-w-6xl px-5 py-16">
      <ShareBlock compact url={`${SITE_URL}${localeBase(locale)}/formacion-digital-cyl`} text={t.share} tag="cursos-cyl" />
    </section>
    <SiteFooter />
  </main>;
}
