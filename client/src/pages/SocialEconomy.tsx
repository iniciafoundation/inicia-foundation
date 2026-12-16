import { Handshake, Recycle, Store } from "lucide-react";
import { OriginalSiteNavigation } from "@/components/OriginalSiteNavigation";
import { PageHero } from "@/components/PageHero";
import { ProgramForm } from "@/components/ProgramForm";
import { ShareBlock } from "@/components/Share";
import { SiteFooter } from "@/components/SiteFooter";
import { contentLocale, localeBase, useLocale } from "@/lib/i18n";
import { ECONOMIA } from "@/lib/programForms";
import { SITE_URL } from "@/lib/participation";

/** Economía social: initiatives being prepared, in the visitor's language. Nothing is presented as already open. */
type EconomyText = {
  alt: string; eyebrow: string; title: string; accent: string; intro: string; cta: string;
  initiatives: [string, string][]; preparing: string;
  why: string; whyText: [string, string]; how: string; howList: string[]; note: string;
  join: string; joinText: string; share: string;
};

const copy: Record<"es" | "en" | "ru" | "uk", EconomyText> = {
  es: {
    alt: "Equipo trabajando junto", eyebrow: "Economía social", title: "Trabajo con sentido,", accent: "hecho entre todos.",
    intro: "Estamos creando nuevas iniciativas para que más personas tengan un trabajo estable y para que Inicia Foundation pueda sostener sus programas con recursos propios. Si quieres formar parte desde el principio, este es el momento.",
    cta: "Quiero sumarme",
    initiatives: [
      ["Cooperativa de trabajo", "Una empresa de las propias personas que trabajan en ella, donde cada socio y socia participa en las decisiones. Queremos que nazca de la mano de quienes pasan por nuestros programas."],
      ["Empresa de inserción", "Una empresa que contrata a personas en situación o riesgo de exclusión y las acompaña durante un tiempo, para que puedan dar el salto a un empleo ordinario con experiencia y confianza."],
      ["Tiendas de segunda mano", "Tiendas solidarias donde los objetos donados tienen una segunda vida. Crean puestos de trabajo, reducen residuos y sus ingresos se destinan a los programas de Inicia Foundation."],
    ],
    preparing: "En preparación",
    why: "Por qué la economía social",
    whyText: ["Las ayudas puntuales resuelven lo urgente, pero no bastan para cambiar una vida. Un trabajo digno, en un entorno que acompaña, sí puede hacerlo. La economía social une las dos cosas: crea empleo real y pone a las personas en el centro.", "Además, los ingresos de estas iniciativas permitirán que nuestros programas dependan menos de las subvenciones y lleguen a más gente."],
    how: "Cómo puedes participar",
    howList: ["Trabajando en alguna de las iniciativas cuando abran.", "Como socio o socia de la futura cooperativa.", "Como voluntario o voluntaria en las tiendas.", "Donando objetos en buen estado para las tiendas.", "Como empresa o entidad: espacios, contratos, asesoramiento o difusión."],
    note: "Estas iniciativas están en fase de preparación. Contaremos aquí cada paso: cuándo se constituyen, dónde abren y cómo participar.",
    join: "Súmate desde el principio",
    joinText: "Cuéntanos qué te interesa. Estudiaremos tu solicitud y te escribiremos cuando encaje con alguna de las iniciativas.",
    share: "Inicia Foundation está creando una cooperativa, una empresa de inserción y tiendas de segunda mano en Asturias. Puedes sumarte desde el principio 👉",
  },
  en: {
    alt: "A team working together", eyebrow: "Social economy", title: "Meaningful work,", accent: "built together.",
    intro: "We are creating new initiatives so that more people can have a stable job and so that Inicia Foundation can sustain its programmes with its own resources. If you want to be part of it from the start, now is the time.",
    cta: "I want to join",
    initiatives: [
      ["Worker cooperative", "A company owned by the people who work in it, where every member takes part in decisions. We want it to be born from the people who go through our programmes."],
      ["Work integration social enterprise", "A company that hires people who are excluded or at risk of exclusion and supports them for a while, so they can move on to a regular job with experience and confidence."],
      ["Second-hand shops", "Charity shops where donated items get a second life. They create jobs, reduce waste, and their income goes to Inicia Foundation's programmes."],
    ],
    preparing: "In preparation",
    why: "Why social economy",
    whyText: ["One-off aid solves urgent needs, but it is not enough to change a life. Decent work, in a supportive environment, can. The social economy brings the two together: it creates real jobs and puts people at the centre.", "In addition, the income from these initiatives will make our programmes less dependent on grants and help them reach more people."],
    how: "How you can take part",
    howList: ["By working in one of the initiatives once they open.", "As a member of the future cooperative.", "As a volunteer in the shops.", "By donating items in good condition to the shops.", "As a company or organisation: spaces, contracts, advice or spreading the word."],
    note: "These initiatives are in preparation. We will share every step here: when they are set up, where they open and how to take part.",
    join: "Join from the start",
    joinText: "Tell us what interests you. We will review your application and write to you when it fits one of the initiatives.",
    share: "Inicia Foundation is creating a cooperative, a work integration social enterprise and second-hand shops in Asturias. You can join from the start 👉",
  },
  ru: {
    alt: "Команда работает вместе", eyebrow: "Социальная экономика", title: "Работа со смыслом,", accent: "которую мы создаём вместе.",
    intro: "Мы создаём новые инициативы, чтобы у большего числа людей была стабильная работа, а Inicia Foundation могла поддерживать свои программы собственными средствами. Если вы хотите участвовать с самого начала, сейчас самое время.",
    cta: "Хочу присоединиться",
    initiatives: [
      ["Трудовой кооператив", "Предприятие, которым владеют сами работники и где каждый член кооператива участвует в принятии решений. Мы хотим, чтобы он вырос из тех, кто проходит наши программы."],
      ["Предприятие социальной интеграции", "Предприятие, которое нанимает людей в трудной ситуации или под угрозой социальной изоляции и сопровождает их какое-то время, чтобы они могли перейти на обычную работу с опытом и уверенностью в себе."],
      ["Магазины подержанных вещей", "Благотворительные магазины, где пожертвованные вещи получают вторую жизнь. Они создают рабочие места, сокращают отходы, а их доход идёт на программы Inicia Foundation."],
    ],
    preparing: "В подготовке",
    why: "Почему социальная экономика",
    whyText: ["Разовая помощь решает срочные проблемы, но её недостаточно, чтобы изменить жизнь. А достойная работа в поддерживающей среде — может. Социальная экономика объединяет одно и другое: создаёт настоящие рабочие места и ставит человека в центр.", "Кроме того, доходы этих инициатив позволят нашим программам меньше зависеть от субсидий и помогать большему числу людей."],
    how: "Как можно участвовать",
    howList: ["Работать в одной из инициатив, когда они откроются.", "Стать членом будущего кооператива.", "Помогать волонтёром в магазинах.", "Пожертвовать вещи в хорошем состоянии для магазинов.", "Как компания или организация: помещения, контракты, консультации или распространение информации."],
    note: "Эти инициативы находятся в подготовке. Здесь мы будем рассказывать о каждом шаге: когда они будут созданы, где откроются и как в них участвовать.",
    join: "Присоединяйтесь с самого начала",
    joinText: "Расскажите, что вам интересно. Мы рассмотрим вашу заявку и напишем, когда она подойдёт к одной из инициатив.",
    share: "Inicia Foundation создаёт в Астурии кооператив, предприятие социальной интеграции и магазины подержанных вещей. Присоединиться можно с самого начала 👉",
  },
  uk: {
    alt: "Команда працює разом", eyebrow: "Соціальна економіка", title: "Робота зі змістом,", accent: "яку ми створюємо разом.",
    intro: "Ми створюємо нові ініціативи, щоб більше людей мали стабільну роботу, а Inicia Foundation могла підтримувати свої програми власним коштом. Якщо ви хочете долучитися від самого початку, саме час.",
    cta: "Хочу долучитися",
    initiatives: [
      ["Трудовий кооператив", "Підприємство, яким володіють самі працівники і де кожен член кооперативу бере участь в ухваленні рішень. Ми хочемо, щоб він виріс із тих, хто проходить наші програми."],
      ["Підприємство соціальної інтеграції", "Підприємство, яке наймає людей у складній ситуації або під загрозою соціального виключення та супроводжує їх певний час, щоб вони могли перейти на звичайну роботу з досвідом і впевненістю в собі."],
      ["Магазини вживаних речей", "Благодійні магазини, де пожертвувані речі отримують друге життя. Вони створюють робочі місця, скорочують відходи, а їхній дохід іде на програми Inicia Foundation."],
    ],
    preparing: "У підготовці",
    why: "Чому соціальна економіка",
    whyText: ["Разова допомога розв'язує нагальні проблеми, але її недостатньо, щоб змінити життя. А гідна робота в середовищі, що підтримує, — може. Соціальна економіка поєднує одне й друге: створює справжні робочі місця й ставить людину в центр.", "Крім того, доходи цих ініціатив дадуть змогу нашим програмам менше залежати від субсидій і допомагати більшій кількості людей."],
    how: "Як можна долучитися",
    howList: ["Працювати в одній з ініціатив, коли вони відкриються.", "Стати членом майбутнього кооперативу.", "Допомагати волонтером у магазинах.", "Пожертвувати речі в доброму стані для магазинів.", "Як компанія чи організація: приміщення, контракти, консультації або поширення інформації."],
    note: "Ці ініціативи перебувають у підготовці. Тут ми розповідатимемо про кожен крок: коли їх буде створено, де вони відкриються та як у них узяти участь.",
    join: "Долучайтеся від самого початку",
    joinText: "Розкажіть, що вас цікавить. Ми розглянемо вашу заявку й напишемо, коли вона підійде до однієї з ініціатив.",
    share: "Inicia Foundation створює в Астурії кооператив, підприємство соціальної інтеграції та магазини вживаних речей. Долучитися можна від самого початку 👉",
  },
};

const ICONS = [Handshake, Recycle, Store];

export default function SocialEconomy() {
  const [locale] = useLocale();
  const lang = contentLocale(locale);
  const t = copy[lang];
  return <main lang={lang} className="min-h-screen bg-[#060A12] text-[#EEE7D7]"><OriginalSiteNavigation dark />
    <PageHero photo="team" alt={t.alt} eyebrow={t.eyebrow} title={t.title} accent={t.accent} intro={t.intro}>
      <a href="#sumate" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[#D6B25E] px-6 text-sm font-bold text-[#120D05]">{t.cta}</a>
    </PageHero>

    <section className="mx-auto max-w-6xl px-5 py-16">
      <div className="grid gap-5 md:grid-cols-3">{t.initiatives.map(([title, text], i) => { const Icon = ICONS[i]; return <article key={title} className="flex flex-col rounded-3xl bg-[#0C1320] p-7 ring-1 ring-[#D6B25E]/20"><Icon className="h-8 w-8 text-[#D6B25E]" /><h2 className="mt-5 font-serif text-3xl">{title}</h2><p className="mt-3 flex-1 leading-7 text-slate-300">{text}</p><p className="mt-5 w-fit rounded-full bg-[#D6B25E]/15 px-3 py-1 text-xs font-bold uppercase tracking-[.14em] text-[#F0D893]">{t.preparing}</p></article>; })}</div>
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div><h2 className="font-serif text-4xl">{t.why}</h2><p className="mt-5 leading-8 text-slate-300">{t.whyText[0]}</p><p className="mt-4 leading-8 text-slate-300">{t.whyText[1]}</p></div>
        <div className="rounded-3xl bg-[#0A1424] p-7"><h2 className="font-serif text-3xl">{t.how}</h2><ul className="mt-5 space-y-3 leading-7 text-slate-200">{t.howList.map(line => <li key={line} className="flex gap-3"><span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#D6B25E]" />{line}</li>)}</ul></div>
      </div>
      <p className="mt-8 text-sm leading-6 text-slate-400">{t.note}</p>
    </section>

    <section id="sumate" className="scroll-mt-24 bg-[#0A1424] px-5 py-16"><div className="mx-auto max-w-4xl"><h2 className="font-serif text-4xl md:text-5xl">{t.join}</h2><p className="mt-4 leading-7 text-slate-300">{t.joinText}</p><div className="mt-6"><ProgramForm config={ECONOMIA} project="Economía social" /></div></div></section>

    <section className="mx-auto max-w-6xl px-5 py-16"><ShareBlock compact url={`${SITE_URL}${localeBase(locale)}/economia-social`} text={t.share} tag="economia" /></section>
    <SiteFooter />
  </main>;
}
