import { useState } from "react";
import { BookOpen, Building2, GraduationCap } from "lucide-react";
import { OriginalSiteNavigation } from "@/components/OriginalSiteNavigation";
import { PageHero } from "@/components/PageHero";
import { ProgramForm } from "@/components/ProgramForm";
import { ShareBlock } from "@/components/Share";
import { SiteFooter } from "@/components/SiteFooter";
import { contentLocale, localeBase, useLocale } from "@/lib/i18n";
import { APRENDER, COLABORA_LAB, ENSENAR } from "@/lib/programForms";
import { SITE_URL } from "@/lib/participation";

/** Laboratorio de Innovación Social, in the visitor's language. The methodology is not described on purpose. */
type LabText = {
  alt: string; eyebrow: string; title: string; accent: string; intro: string;
  why: string; whyText: [string, string]; what: string; whatList: string[]; who: string; whoList: string[];
  gain: [string, string][]; tabs: { aprender: [string, string]; ensenar: [string, string]; colaborar: [string, string] };
  join: string; joinText: string; next: string; nextText: string; status: string; share: string;
};

const copy: Record<"es" | "en" | "ru" | "uk", LabText> = {
  es: {
    alt: "Personas aprendiendo juntas en un taller", eyebrow: "Laboratorio de Innovación Social", title: "Nuevos caminos", accent: "hacia el empleo.",
    intro: "Tu experiencia vale. Tus ganas de aprender, también. Creamos caminos nuevos hacia el trabajo y la autonomía económica, junto a personas que quieren compartir lo que saben.",
    why: "Por qué existe este laboratorio",
    whyText: ["En Asturias conviven dos realidades. Muchas personas con experiencia, oficio y ganas llevan demasiado tiempo sin encontrar su sitio en el mercado laboral. Al mismo tiempo, surgen necesidades y oportunidades nuevas que nadie está cubriendo.", "Creemos que el problema no está en las personas, sino en los caminos que se les ofrecen. Por eso hemos creado un laboratorio: un espacio para diseñar, probar y mejorar formas nuevas de llegar al empleo."],
    what: "Qué hacemos",
    whatList: [
      "Ayudamos a cada persona a reconocer lo que ya sabe hacer y a convertirlo en una oportunidad real.",
      "Acompañamos el aprendizaje de competencias que hoy pide el mercado, con especial atención a lo digital.",
      "Trabajamos la confianza, la comunicación y la convivencia, porque un empleo se mantiene también gracias a ellas.",
      "Conectamos a quienes quieren aprender con profesionales que quieren enseñar.",
      "Exploramos con los participantes nuevas formas de generar ingresos: empleo, autoempleo y proyectos colectivos.",
    ],
    who: "Para quién es",
    whoList: ["Personas en desempleo, especialmente de larga duración.", "Mayores de 45 años que quieren reincorporarse o reinventarse.", "Jóvenes que buscan su primera oportunidad o un nuevo rumbo.", "Cualquier persona con experiencia o habilidades que quiera seguir creciendo."],
    gain: [
      ["Si quieres aprender", "Acompañamiento cercano, nuevas competencias, una red de contactos y apoyo para dar el siguiente paso, sea un empleo o un proyecto propio."],
      ["Si quieres enseñar", "La oportunidad de transmitir tu experiencia, cambiar la trayectoria de otra persona y formar parte de una comunidad que crece contigo. Tú decides cuánto tiempo dedicas."],
      ["Si eres empresa o entidad", "Acceso a personas motivadas y preparadas, la posibilidad de proponer retos reales y una forma concreta de generar impacto social en tu entorno."],
    ],
    tabs: {
      aprender: ["Quiero aprender", "Cuéntanos quién eres y hacia dónde quieres ir."],
      ensenar: ["Quiero enseñar", "Tu experiencia puede cambiar la trayectoria de otra persona."],
      colaborar: ["Quiero colaborar", "Para empresas, entidades y profesionales que quieren abrir puertas a los participantes."],
    },
    join: "Únete al laboratorio",
    joinText: "Rellena el formulario de tu perfil. Son unos minutos. Estudiamos cada solicitud y te escribimos cuando encaje con alguna actividad o necesidad del programa.",
    next: "Hacia dónde vamos",
    nextText: "Queremos que el laboratorio sea un punto de encuentro estable en Asturias, donde aprender, enseñar y emprender se refuercen entre sí. Nuestro objetivo es que de aquí nazcan empleos, iniciativas de autoempleo y proyectos colectivos que den estabilidad a quienes participan.",
    status: "Estado: en desarrollo. Ámbito: Asturias, con base en Gijón.",
    share: "Conoce el Laboratorio de Innovación Social de Inicia Foundation: nuevos caminos hacia el empleo en Asturias. Puedes aprender, enseñar o colaborar 👉",
  },
  en: {
    alt: "People learning together in a workshop", eyebrow: "Social Innovation Lab", title: "New paths", accent: "into work.",
    intro: "Your experience matters. So does your desire to learn. We create new paths into work and financial independence, together with people who want to share what they know.",
    why: "Why this lab exists",
    whyText: ["Two realities exist side by side in Asturias. Many people with experience, skills and drive have spent too long without finding their place in the job market. At the same time, new needs and opportunities are emerging that no one is meeting.", "We believe the problem is not the people, but the paths they are offered. That is why we created a lab: a space to design, test and improve new ways into employment."],
    what: "What we do",
    whatList: [
      "We help each person recognise what they already know how to do and turn it into a real opportunity.",
      "We support people in learning the skills the job market asks for today, with particular attention to digital skills.",
      "We work on confidence, communication and getting along with others, because they also help people keep a job.",
      "We connect people who want to learn with professionals who want to teach.",
      "Together with participants we explore new ways of earning a living: employment, self-employment and collective projects.",
    ],
    who: "Who it is for",
    whoList: ["Unemployed people, especially the long-term unemployed.", "People over 45 who want to return to work or reinvent themselves.", "Young people looking for their first opportunity or a new direction.", "Anyone with experience or skills who wants to keep growing."],
    gain: [
      ["If you want to learn", "Close support, new skills, a network of contacts and help to take the next step, whether a job or a project of your own."],
      ["If you want to teach", "The chance to pass on your experience, change someone else's path and be part of a community that grows with you. You decide how much time you give."],
      ["If you are a company or organisation", "Access to motivated and prepared people, the chance to propose real challenges and a concrete way to create social impact in your community."],
    ],
    tabs: {
      aprender: ["I want to learn", "Tell us who you are and where you want to go."],
      ensenar: ["I want to teach", "Your experience can change someone else's path."],
      colaborar: ["I want to collaborate", "For companies, organisations and professionals who want to open doors for participants."],
    },
    join: "Join the lab",
    joinText: "Fill in the form for your profile. It only takes a few minutes. We review every application and write to you when it fits an activity or need of the programme.",
    next: "Where we are heading",
    nextText: "We want the lab to become a permanent meeting point in Asturias, where learning, teaching and starting projects reinforce each other. Our goal is for jobs, self-employment initiatives and collective projects to grow from here and give stability to those who take part.",
    status: "Status: in development. Scope: Asturias, based in Gijón.",
    share: "Discover Inicia Foundation's Social Innovation Lab: new paths into work in Asturias. You can learn, teach or collaborate 👉",
  },
  ru: {
    alt: "Люди вместе учатся на мастер-классе", eyebrow: "Лаборатория социальных инноваций", title: "Новые пути", accent: "к работе.",
    intro: "Ваш опыт ценен. Ваше желание учиться — тоже. Мы прокладываем новые пути к работе и финансовой самостоятельности вместе с людьми, которые хотят делиться своими знаниями.",
    why: "Зачем нужна эта лаборатория",
    whyText: ["В Астурии сосуществуют две реальности. Многие люди с опытом, профессией и желанием работать слишком долго не могут найти своё место на рынке труда. В то же время появляются новые потребности и возможности, которые никто не закрывает.", "Мы считаем, что проблема не в людях, а в тех путях, которые им предлагают. Поэтому мы создали лабораторию — пространство, где можно придумывать, испытывать и улучшать новые способы прийти к работе."],
    what: "Что мы делаем",
    whatList: [
      "Помогаем каждому увидеть, что он уже умеет, и превратить это в реальную возможность.",
      "Сопровождаем в освоении навыков, которые сегодня востребованы на рынке, особенно цифровых.",
      "Работаем над уверенностью, общением и умением ладить с людьми — ведь от них тоже зависит, удастся ли удержаться на работе.",
      "Знакомим тех, кто хочет учиться, со специалистами, которые хотят учить.",
      "Вместе с участниками ищем новые способы зарабатывать: работа по найму, самозанятость и совместные проекты.",
    ],
    who: "Для кого",
    whoList: ["Безработные, особенно те, кто долго не может найти работу.", "Люди старше 45 лет, которые хотят вернуться к работе или начать заново.", "Молодёжь, которая ищет первую возможность или новое направление.", "Любой человек с опытом или навыками, который хочет развиваться дальше."],
    gain: [
      ["Если вы хотите учиться", "Внимательное сопровождение, новые навыки, полезные контакты и поддержка, чтобы сделать следующий шаг — найти работу или начать собственный проект."],
      ["Если вы хотите учить", "Возможность передать свой опыт, изменить чей-то путь и стать частью сообщества, которое растёт вместе с вами. Сколько времени уделять, решаете вы."],
      ["Если вы компания или организация", "Доступ к мотивированным и подготовленным людям, возможность предлагать реальные задачи и конкретный способ сделать что-то полезное для общества рядом с вами."],
    ],
    tabs: {
      aprender: ["Хочу учиться", "Расскажите, кто вы и куда хотите двигаться."],
      ensenar: ["Хочу учить", "Ваш опыт может изменить чей-то путь."],
      colaborar: ["Хочу сотрудничать", "Для компаний, организаций и специалистов, которые хотят открыть двери участникам."],
    },
    join: "Присоединяйтесь к лаборатории",
    joinText: "Заполните анкету своего профиля — это займёт несколько минут. Мы рассматриваем каждую заявку и пишем вам, когда она подходит к какому-либо мероприятию или потребности программы.",
    next: "Куда мы движемся",
    nextText: "Мы хотим, чтобы лаборатория стала постоянным местом встреч в Астурии, где учёба, преподавание и предпринимательство поддерживают друг друга. Наша цель — чтобы отсюда появлялись рабочие места, самозанятость и совместные проекты, которые дают участникам стабильность.",
    status: "Статус: в разработке. Территория: Астурия, база в Хихоне.",
    share: "Лаборатория социальных инноваций Inicia Foundation: новые пути к работе в Астурии. Можно учиться, учить или сотрудничать 👉",
  },
  uk: {
    alt: "Люди разом навчаються на майстер-класі", eyebrow: "Лабораторія соціальних інновацій", title: "Нові шляхи", accent: "до роботи.",
    intro: "Ваш досвід цінний. Ваше бажання вчитися — теж. Ми прокладаємо нові шляхи до роботи та фінансової самостійності разом із людьми, які хочуть ділитися своїми знаннями.",
    why: "Навіщо потрібна ця лабораторія",
    whyText: ["В Астурії співіснують дві реальності. Багато людей із досвідом, професією та бажанням працювати надто довго не можуть знайти своє місце на ринку праці. Водночас з'являються нові потреби й можливості, які ніхто не закриває.", "Ми вважаємо, що проблема не в людях, а в тих шляхах, які їм пропонують. Тому ми створили лабораторію — простір, де можна вигадувати, випробовувати й удосконалювати нові способи прийти до роботи."],
    what: "Що ми робимо",
    whatList: [
      "Допомагаємо кожному побачити, що він уже вміє, і перетворити це на реальну можливість.",
      "Супроводжуємо в опануванні навичок, які сьогодні затребувані на ринку, особливо цифрових.",
      "Працюємо над упевненістю, спілкуванням і вмінням ладнати з людьми — адже від них теж залежить, чи вдасться втриматися на роботі.",
      "Знайомимо тих, хто хоче вчитися, з фахівцями, які хочуть навчати.",
      "Разом з учасниками шукаємо нові способи заробляти: робота за наймом, самозайнятість і спільні проєкти.",
    ],
    who: "Для кого",
    whoList: ["Безробітні, особливо ті, хто довго не може знайти роботу.", "Люди віком понад 45 років, які хочуть повернутися до роботи або почати заново.", "Молодь, яка шукає першу можливість або новий напрям.", "Будь-яка людина з досвідом чи навичками, яка хоче розвиватися далі."],
    gain: [
      ["Якщо ви хочете вчитися", "Уважний супровід, нові навички, корисні контакти й підтримка, щоб зробити наступний крок — знайти роботу або започаткувати власний проєкт."],
      ["Якщо ви хочете навчати", "Можливість передати свій досвід, змінити чийсь шлях і стати частиною спільноти, що зростає разом із вами. Скільки часу приділяти, вирішуєте ви."],
      ["Якщо ви компанія чи організація", "Доступ до мотивованих і підготовлених людей, можливість пропонувати реальні завдання та конкретний спосіб зробити щось корисне для суспільства поруч із вами."],
    ],
    tabs: {
      aprender: ["Хочу вчитися", "Розкажіть, хто ви і куди хочете рухатися."],
      ensenar: ["Хочу навчати", "Ваш досвід може змінити чийсь шлях."],
      colaborar: ["Хочу співпрацювати", "Для компаній, організацій і фахівців, які хочуть відчинити двері учасникам."],
    },
    join: "Долучайтеся до лабораторії",
    joinText: "Заповніть анкету свого профілю — це займе кілька хвилин. Ми розглядаємо кожну заявку й пишемо вам, коли вона підходить до якогось заходу чи потреби програми.",
    next: "Куди ми рухаємося",
    nextText: "Ми хочемо, щоб лабораторія стала постійним місцем зустрічей в Астурії, де навчання, викладання та підприємництво підтримують одне одного. Наша мета — щоб звідси з'являлися робочі місця, самозайнятість і спільні проєкти, які дають учасникам стабільність.",
    status: "Статус: у розробці. Територія: Астурія, база в Хіхоні.",
    share: "Лабораторія соціальних інновацій Inicia Foundation: нові шляхи до роботи в Астурії. Можна вчитися, навчати або співпрацювати 👉",
  },
};

const TABS = [
  { key: "aprender", Icon: GraduationCap, config: APRENDER },
  { key: "ensenar", Icon: BookOpen, config: ENSENAR },
  { key: "colaborar", Icon: Building2, config: COLABORA_LAB },
] as const;

export default function Laboratory() {
  const [locale] = useLocale();
  const lang = contentLocale(locale);
  const t = copy[lang];
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>(() => {
    const value = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("formulario") : null;
    return TABS.some(item => item.key === value) ? (value as (typeof TABS)[number]["key"]) : "aprender";
  });
  const active = TABS.find(item => item.key === tab) ?? TABS[0];
  const open = (key: typeof tab) => { setTab(key); document.getElementById("unete")?.scrollIntoView({ behavior: "smooth", block: "start" }); };

  return <main lang={lang} className="min-h-screen bg-[#060A12] text-[#EEE7D7]"><OriginalSiteNavigation dark />
    <PageHero photo="learning" alt={t.alt} eyebrow={t.eyebrow} title={t.title} accent={t.accent} intro={t.intro}>
      <div className="mt-8 flex flex-wrap gap-3">{TABS.map(({ key, Icon }, i) => <button key={key} type="button" onClick={() => open(key)} className={`inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-bold ${i === 0 ? "bg-[#D6B25E] text-[#120D05]" : "border border-white/40 text-white hover:bg-white/10"}`}><Icon className="h-4 w-4" />{t.tabs[key][0]}</button>)}</div>
    </PageHero>

    <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-2">
      <div><h2 className="font-serif text-4xl">{t.why}</h2><p className="mt-5 leading-8 text-slate-300">{t.whyText[0]}</p><p className="mt-4 leading-8 text-slate-300">{t.whyText[1]}</p></div>
      <div className="rounded-3xl bg-[#0C1320] p-7 ring-1 ring-[#D6B25E]/20"><h2 className="font-serif text-3xl">{t.what}</h2><ul className="mt-5 space-y-3">{t.whatList.map(line => <li key={line} className="flex gap-3 leading-7 text-slate-200"><span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#D6B25E]" />{line}</li>)}</ul></div>
    </section>

    <section className="mx-auto max-w-6xl px-5 pb-16"><div className="grid gap-5 md:grid-cols-[.8fr_1.2fr]">
      <div className="rounded-3xl bg-[#0A1424] p-7"><h2 className="font-serif text-3xl">{t.who}</h2><ul className="mt-5 space-y-3">{t.whoList.map(line => <li key={line} className="flex gap-3 leading-7 text-slate-200"><span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#D6B25E]" />{line}</li>)}</ul></div>
      <div className="grid gap-4">{t.gain.map(([title, text]) => <article key={title} className="rounded-3xl bg-[#0C1320] p-6 ring-1 ring-[#D6B25E]/15"><h3 className="font-serif text-2xl text-[#F0D893]">{title}</h3><p className="mt-2 leading-7 text-slate-300">{text}</p></article>)}</div>
    </div></section>

    <section id="unete" className="scroll-mt-24 bg-[#0A1424] px-5 py-16"><div className="mx-auto max-w-4xl">
      <h2 className="font-serif text-4xl md:text-5xl">{t.join}</h2>
      <p className="mt-4 leading-7 text-slate-300">{t.joinText}</p>
      <div role="tablist" className="mt-8 grid gap-2 sm:grid-cols-3">{TABS.map(({ key, Icon }) => <button key={key} role="tab" type="button" aria-selected={tab === key} onClick={() => setTab(key)} className={`flex min-h-12 items-center justify-center gap-2 rounded-full text-sm font-bold transition ${tab === key ? "bg-[#D6B25E] text-[#120D05]" : "bg-[#060A12] text-[#EEE7D7] hover:bg-[#1A2436]"}`}><Icon className="h-4 w-4" />{t.tabs[key][0]}</button>)}</div>
      <p className="mt-6 text-slate-300">{t.tabs[active.key][1]}</p>
      <div className="mt-5" role="tabpanel"><ProgramForm key={active.key} config={active.config} project="Laboratorio de Innovación Social" /></div>
    </div></section>

    <section className="mx-auto max-w-6xl px-5 py-16"><h2 className="font-serif text-4xl">{t.next}</h2><p className="mt-5 max-w-3xl leading-8 text-slate-300">{t.nextText}</p><p className="mt-4 text-sm text-slate-400">{t.status}</p>
      <div className="mt-10"><ShareBlock compact url={`${SITE_URL}${localeBase(locale)}/laboratorio`} text={t.share} tag="laboratorio" /></div>
    </section>
    <SiteFooter />
  </main>;
}
