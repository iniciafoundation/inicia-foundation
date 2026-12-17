import { Handshake, Eye, HeartHandshake, Scale, ShieldCheck } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { OriginalSiteNavigation } from "@/components/OriginalSiteNavigation";
import { PageHero } from "@/components/PageHero";
import { RequestForm } from "@/components/RequestForm";
import { SiteFooter } from "@/components/SiteFooter";
import { type Locale, useT } from "@/lib/i18n";

type Block = [string, string];
type Copy = {
  eyebrow: string; title: string; accent: string; intro: string; cta: string; alt: string;
  whyTitle: string; why: string[];
  stepsTitle: string; steps: Block[];
  principlesTitle: string; principles: Block[];
  criteriaTitle: string; criteriaIntro: string; criteria: string[]; criteriaNote: string;
  formTitle: string; formText: string;
};

/* /red — permanent invitation for associations, foundations and other organisations to build a network with Inicia. */
const copy: Record<Locale, Copy> = {
  es: {
    eyebrow: "Red de organizaciones", title: "Más lejos,", accent: "juntos.", alt: "Personas de distintas organizaciones trabajando juntas",
    intro: "Queremos crear una red y colaborar con todas las organizaciones que comparten nuestros fines: las que de verdad quieren ayudar a las personas. Estamos abiertos a todas, y nos alegrará construirla con vosotras.", cta: "Sumar mi organización",
    whyTitle: "Por qué una red",
    why: [
      "Es lógico: si cada organización aporta lo que sabe y lo que puede —conocimiento, experiencia, contactos, espacios, voluntariado, recursos—, llegamos a muchas más personas que lo necesitan y cumplimos antes y mejor los objetivos de cada una que si trabajáramos por separado.",
      "No buscamos hacer ruido, buscamos resultados: menos trabajo duplicado, más ayuda real para quien la necesita.",
    ],
    stepsTitle: "Cómo funciona",
    steps: [["1 · Cuéntanos quién eres", "Rellena el formulario de abajo: tu organización, a qué os dedicáis y qué podéis aportar o qué necesitáis."], ["2 · Te respondemos", "Os escribimos personalmente para conocernos y ver cómo colaborar, sin compromiso."], ["3 · Lo estudiamos a la vista de todos", "Valoramos juntos el encaje con los criterios de la red y empezamos por acciones concretas."]],
    principlesTitle: "Nuestros principios",
    principles: [["Todo es voluntario", "Nadie está obligado a nada. No hay exclusividad ni permanencia mínima: se entra y se sale con libertad."], ["Abierta a todas", "Asociaciones, fundaciones, ONG, centros educativos, instituciones y también empresas cuya actividad encaje bien con el proyecto."], ["Primero acogemos, luego estudiamos", "Aceptamos todas las solicitudes y después las estudiamos. Si una entidad no cumple los criterios o ha dado información falsa, lo comunicamos con transparencia, con hechos verificables y con respeto."], ["La visibilidad la decides tú", "Solo mostramos tu organización en la web si nos das permiso, y tú eliges el alcance: privada, solo entre miembros de la red o pública."]],
    criteriaTitle: "Criterios de la red", criteriaIntro: "Orientan la decisión; no son una barrera de entrada.",
    criteria: ["Una finalidad real de ayudar a las personas.", "Transparencia en la actividad y en las cuentas, en la medida que corresponda a cada tipo de entidad.", "Honestidad en lo que se declara y se promete.", "Respeto a las personas, a la ley y a los datos personales.", "Voluntad de aportar —conocimiento, tiempo o recursos— y no solo de recibir."],
    criteriaNote: "No es requisito ser sin ánimo de lucro: una empresa que encaje bien con una parte del proyecto también puede colaborar.",
    formTitle: "Sumar mi organización a la red", formText: "Cuéntanos lo esencial. La solicitud llega al equipo de alianzas y, en copia, a la dirección de la fundación.",
  },
  en: {
    eyebrow: "Network of organisations", title: "Further,", accent: "together.", alt: "People from different organisations working together",
    intro: "We want to build a network and cooperate with every organisation that shares our aims — those who truly want to help people. We are open to everyone, and we will be glad to build it with you.", cta: "Add my organisation",
    whyTitle: "Why a network",
    why: [
      "It is simply logical: when each organisation contributes what it knows and can do — knowledge, experience, contacts, spaces, volunteers, resources — we reach many more people in need and reach each organisation's goals sooner and better than if we each worked alone.",
      "We are not after noise, we are after results: less duplicated work, more real help for those who need it.",
    ],
    stepsTitle: "How it works",
    steps: [["1 · Tell us who you are", "Fill in the form below: your organisation, what you do and what you can offer or need."], ["2 · We reply", "We write to you personally to get to know each other and see how to cooperate, with no commitment."], ["3 · We review it in the open", "Together we assess the fit with the network's criteria and start with concrete actions."]],
    principlesTitle: "Our principles",
    principles: [["Everything is voluntary", "Nobody is obliged to anything. No exclusivity and no minimum term: you join and leave freely."], ["Open to all", "Associations, foundations, NGOs, schools, institutions — and companies whose activity fits the project well."], ["We welcome first, then review", "We accept every application and review it afterwards. If an organisation does not meet the criteria or gave false information, we say so transparently, with verifiable facts and with respect."], ["You decide the visibility", "We only show your organisation on the website with your permission, and you choose the reach: private, visible only to network members, or public."]],
    criteriaTitle: "Network criteria", criteriaIntro: "They guide the decision; they are not a barrier to entry.",
    criteria: ["A genuine purpose of helping people.", "Transparency about activity and accounts, as appropriate to each type of organisation.", "Honesty in what is declared and promised.", "Respect for people, the law and personal data.", "A willingness to contribute — knowledge, time or resources — and not only to receive."],
    criteriaNote: "Being non-profit is not required: a company that fits well with part of the project can also take part.",
    formTitle: "Add my organisation to the network", formText: "Tell us the essentials. Your request reaches our partnerships team, with a copy to the foundation's management.",
  },
  ru: {
    eyebrow: "Сеть организаций", title: "Дальше —", accent: "вместе.", alt: "Люди из разных организаций работают вместе",
    intro: "Мы хотим создать сеть и сотрудничать со всеми организациями, у которых те же цели, — с теми, кто действительно хочет помогать людям. Мы открыты ко всем и будем рады построить её вместе с вами.", cta: "Добавить мою организацию",
    whyTitle: "Зачем нужна сеть",
    why: [
      "Это логично: если каждая организация вкладывает то, что знает и может, — знания, опыт, контакты, помещения, волонтёров, ресурсы, — мы достучимся до гораздо большего числа нуждающихся и быстрее и эффективнее достигнем целей каждой, чем если бы работали поодиночке.",
      "Нам нужен не шум, а результат: меньше дублирования, больше настоящей помощи тем, кому она нужна.",
    ],
    stepsTitle: "Как это работает",
    steps: [["1 · Расскажите о себе", "Заполните форму ниже: ваша организация, чем вы занимаетесь, что можете дать и что вам нужно."], ["2 · Мы ответим", "Напишем вам лично, чтобы познакомиться и понять, как сотрудничать, без каких-либо обязательств."], ["3 · Изучаем открыто", "Вместе оцениваем соответствие критериям сети и начинаем с конкретных действий."]],
    principlesTitle: "Наши принципы",
    principles: [["Всё добровольно", "Никто ничем не обязан. Нет исключительности и минимального срока: войти и выйти можно свободно."], ["Открыта для всех", "Ассоциации, фонды, НКО, учебные центры, учреждения, а также компании, чья деятельность хорошо сочетается с проектом."], ["Сначала принимаем, потом изучаем", "Мы принимаем все заявки и изучаем их после. Если организация не отвечает критериям или сообщила ложные сведения, мы говорим об этом прозрачно, опираясь на проверяемые факты и с уважением."], ["Видимость решаете вы", "Мы показываем вашу организацию на сайте только с вашего разрешения, а охват выбираете вы: закрыто, только для участников сети или публично."]],
    criteriaTitle: "Критерии сети", criteriaIntro: "Они помогают принять решение и не являются барьером для входа.",
    criteria: ["Настоящая цель — помогать людям.", "Прозрачность деятельности и отчётности — в той мере, которая подходит типу организации.", "Честность в том, что заявляется и обещается.", "Уважение к людям, закону и персональным данным.", "Готовность вкладывать — знания, время или ресурсы, — а не только получать."],
    criteriaNote: "Быть некоммерческой не обязательно: компания, которая хорошо подходит для части проекта, тоже может участвовать.",
    formTitle: "Добавить мою организацию в сеть", formText: "Расскажите самое главное. Заявка придёт команде по партнёрствам, копия — руководству фонда.",
  },
  uk: {
    eyebrow: "Мережа організацій", title: "Далі —", accent: "разом.", alt: "Люди з різних організацій працюють разом",
    intro: "Ми хочемо створити мережу й співпрацювати з усіма організаціями, які мають ті самі цілі, — з тими, хто справді хоче допомагати людям. Ми відкриті до всіх і будемо раді збудувати її разом із вами.", cta: "Додати мою організацію",
    whyTitle: "Навіщо потрібна мережа",
    why: [
      "Це логічно: якщо кожна організація вносить те, що знає й може, — знання, досвід, контакти, приміщення, волонтерів, ресурси, — ми зможемо допомогти значно більшій кількості людей і швидше та ефективніше досягти цілей кожної, ніж якби працювали окремо.",
      "Нам потрібен не галас, а результат: менше дублювання, більше справжньої допомоги тим, кому вона потрібна.",
    ],
    stepsTitle: "Як це працює",
    steps: [["1 · Розкажіть про себе", "Заповніть форму нижче: ваша організація, чим ви займаєтеся, що можете дати і що вам потрібно."], ["2 · Ми відповімо", "Напишемо вам особисто, щоб познайомитися й зрозуміти, як співпрацювати, без жодних зобов'язань."], ["3 · Вивчаємо відкрито", "Разом оцінюємо відповідність критеріям мережі та починаємо з конкретних дій."]],
    principlesTitle: "Наші принципи",
    principles: [["Усе добровільно", "Ніхто нічим не зобов'язаний. Немає виключності й мінімального терміну: увійти й вийти можна вільно."], ["Відкрита для всіх", "Асоціації, фонди, НУО, навчальні центри, установи, а також компанії, чия діяльність добре поєднується з проєктом."], ["Спочатку приймаємо, потім вивчаємо", "Ми приймаємо всі заявки й вивчаємо їх після. Якщо організація не відповідає критеріям або повідомила неправдиві відомості, ми говоримо про це прозоро, спираючись на перевірювані факти й з повагою."], ["Видимість визначаєте ви", "Ми показуємо вашу організацію на сайті лише з вашого дозволу, а охоплення обираєте ви: закрито, лише для учасників мережі або публічно."]],
    criteriaTitle: "Критерії мережі", criteriaIntro: "Вони допомагають ухвалити рішення і не є бар'єром для входу.",
    criteria: ["Справжня мета — допомагати людям.", "Прозорість діяльності та звітності — тією мірою, яка підходить типу організації.", "Чесність у тому, що заявляється й обіцяється.", "Повага до людей, закону та персональних даних.", "Готовність вносити — знання, час чи ресурси, — а не лише отримувати."],
    criteriaNote: "Бути неприбутковою не обов'язково: компанія, яка добре підходить для частини проєкту, теж може долучитися.",
    formTitle: "Додати мою організацію до мережі", formText: "Розкажіть найважливіше. Заявка надійде команді з партнерств, копія — керівництву фонду.",
  },
  ast: {
    eyebrow: "Rede d'organizaciones", title: "Más llueñe,", accent: "xuntos.", alt: "Persones de distintes organizaciones trabayando xuntes",
    intro: "Queremos crear una rede y collaborar con toles organizaciones que comparten los nuesos fines: les que de verdá quieren ayudar a les persones. Tamos abiertos a toes, y alegrarános construyila con vosotres.", cta: "Sumar la mio organización",
    whyTitle: "Por qué una rede",
    why: [
      "Ye lóxicu: si cada organización apurre lo que sabe y lo que pue —conocimientu, esperiencia, contautos, espacios, voluntariáu, recursos—, llegamos a muncha más xente que lo necesita y cumplimos enantes y meyor los oxetivos de cada una que si trabayáremos per separáu.",
      "Nun buscamos faer ruxu, buscamos resultaos: menos trabayu duplicáu, más ayuda real pa quien la necesita.",
    ],
    stepsTitle: "Cómo funciona",
    steps: [["1 · Cuéntanos quién yes", "Rellena'l formulariu d'abaxo: la to organización, a qué vos dedicáis y qué podéis aportar o qué precisáis."], ["2 · Respondémoste", "Escribímosvos personalmente pa conocenos y ver cómo collaborar, ensin compromisu."], ["3 · Estudiámoslo a la vista de toos", "Valoramos xuntos l'encaxe colos criterios de la rede y entamamos con aiciones concretes."]],
    principlesTitle: "Los nuesos principios",
    principles: [["Too ye voluntariu", "Naide ta obligáu a nada. Nun hai esclusividá nin permanencia mínima: entra y sal con llibertá."], ["Abierta a toes", "Asociaciones, fundaciones, ONG, centros educativos, instituciones y tamién empreses que la so actividá encaxe bien col proyeutu."], ["Primero acoyemos, dempués estudiamos", "Aceutamos toles solicitúes y dempués estudiámoles. Si una entidá nun cumple los criterios o dio información falsa, comunicámoslo con tresparencia, con fechos verificables y con respetu."], ["La visibilidá decídesla tu", "Namái amosamos la to organización na web si nos dies permisu, y tu escueyes l'algame: privada, namái ente miembros de la rede o pública."]],
    criteriaTitle: "Criterios de la rede", criteriaIntro: "Oriéntenla decisión; nun son una torga d'entrada.",
    criteria: ["Una finalidá real d'ayudar a les persones.", "Tresparencia na actividá y nes cuentes, na midida que correspuenda a cada triba d'entidá.", "Honestidá en lo que se declara y se promete.", "Respetu a les persones, a la llei y a los datos personales.", "Voluntá d'aportar —conocimientu, tiempu o recursos— y non solo de recibir."],
    criteriaNote: "Nun ye requisitu ser ensin ánimu de llucru: una empresa que encaxe bien con una parte del proyeutu tamién pue collaborar.",
    formTitle: "Sumar la mio organización a la rede", formText: "Cuéntanos lo esencial. La solicitú llega al equipu d'alianzes y, en copia, a la direición de la fundación.",
  },
};

/** Original illustration: partner organisations (small nodes) linked around Inicia (centre). */
function NetworkArt() {
  const nodes: [number, number, number][] = [[60, 60, 9], [340, 50, 11], [380, 170, 8], [320, 285, 10], [120, 290, 9], [30, 180, 8], [200, 25, 7], [215, 315, 7]];
  return <svg viewBox="0 0 420 340" role="img" aria-hidden className="mx-auto h-auto w-full max-w-md">
    <defs><radialGradient id="net-glow"><stop offset="0" stopColor="#D6B25E" stopOpacity=".55" /><stop offset="1" stopColor="#D6B25E" stopOpacity="0" /></radialGradient></defs>
    <circle cx="210" cy="170" r="120" fill="url(#net-glow)" />
    {nodes.map(([x, y], i) => <line key={`l${i}`} x1="210" y1="170" x2={x} y2={y} stroke="#D6B25E" strokeOpacity=".55" strokeWidth="1.5" />)}
    {nodes.map(([x, y], i) => { const [nx, ny] = nodes[(i + 1) % nodes.length]; return <line key={`r${i}`} x1={x} y1={y} x2={nx} y2={ny} stroke="#F0D893" strokeOpacity=".2" strokeWidth="1" strokeDasharray="4 5" />; })}
    {nodes.map(([x, y, r], i) => <circle key={`n${i}`} cx={x} cy={y} r={r} fill="#0C1320" stroke="#F0D893" strokeWidth="2" />)}
    <circle cx="210" cy="170" r="30" fill="#D6B25E" /><circle cx="210" cy="170" r="14" fill="#0C1320" /><circle cx="210" cy="170" r="5" fill="#F0D893" />
  </svg>;
}

const PRINCIPLE_ICONS = [HeartHandshake, Handshake, Eye, ShieldCheck];

export default function Network() {
  const t = useT(copy);
  return <main className="min-h-screen bg-[#060A12] text-[#EEE7D7]"><OriginalSiteNavigation dark />
    <PageHero photo="team" alt={t.alt} eyebrow={t.eyebrow} title={t.title} accent={t.accent} intro={t.intro}>
      <a href="#unete" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#D6B25E] px-7 py-3 text-base font-bold text-[#120D05] shadow-[0_6px_18px_rgba(214,178,94,.25)] transition hover:bg-[#F0D893]"><Handshake className="h-5 w-5" />{t.cta}</a>
    </PageHero>
    <div className="mx-auto max-w-6xl space-y-16 px-5 py-16">
      <section aria-labelledby="red-why" className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
        <div><h2 id="red-why" className="font-serif text-4xl">{t.whyTitle}</h2><div className="mt-6"><NetworkArt /></div></div>
        <div className="space-y-4 text-lg leading-8 text-slate-200">{t.why.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
      </section>

      <section aria-labelledby="red-steps">
        <h2 id="red-steps" className="font-serif text-4xl">{t.stepsTitle}</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">{t.steps.map(([title, text]) => <li key={title} className="rounded-3xl border border-[#D6B25E]/25 bg-[#0C1320] p-6"><p className="font-serif text-2xl text-[#F0D893]">{title}</p><p className="mt-3 leading-7 text-slate-300">{text}</p></li>)}</ol>
      </section>

      <section aria-labelledby="red-principles">
        <h2 id="red-principles" className="font-serif text-4xl">{t.principlesTitle}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">{t.principles.map(([title, text], index) => { const Icon = PRINCIPLE_ICONS[index]; return <article key={title} className="rounded-3xl border border-[#D6B25E]/20 bg-[#0A1424] p-6"><Icon aria-hidden className="h-7 w-7 text-[#D6B25E]" /><h3 className="mt-3 font-serif text-2xl">{title}</h3><p className="mt-2 leading-7 text-slate-300">{text}</p></article>; })}</div>
      </section>

      <section aria-labelledby="red-criteria" className="rounded-3xl border border-[#D6B25E]/25 bg-[#0C1320] p-7 md:p-10">
        <div className="flex items-center gap-3"><Scale aria-hidden className="h-8 w-8 text-[#D6B25E]" /><h2 id="red-criteria" className="font-serif text-4xl">{t.criteriaTitle}</h2></div>
        <p className="mt-3 text-slate-300">{t.criteriaIntro}</p>
        <ul className="mt-5 space-y-3 leading-7 text-slate-200">{t.criteria.map(item => <li key={item} className="flex gap-3"><span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#D6B25E]" />{item}</li>)}</ul>
        <p className="mt-5 text-sm leading-6 text-[#F0D893]">{t.criteriaNote}</p>
      </section>

      <section id="unete" aria-labelledby="red-form" className="scroll-mt-28">
        <h2 id="red-form" className="font-serif text-4xl">{t.formTitle}</h2>
        <p className="mt-3 max-w-2xl leading-7 text-slate-300">{t.formText}</p>
        <div className="mt-6"><RequestForm initialType="organizacion" network /></div>
      </section>
    </div>
    <CtaBand /><SiteFooter />
  </main>;
}
