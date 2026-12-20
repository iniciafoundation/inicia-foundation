import { CtaBand } from "@/components/CtaBand";
import { ArrowRight, HandHeart, Scale, Sprout, Users } from "lucide-react";
import { Link } from "wouter";
import { OriginalSiteNavigation } from "@/components/OriginalSiteNavigation";
import { SiteFooter } from "@/components/SiteFooter";
import { type Locale, useLocale } from "@/lib/i18n";

const PRINCIPLE_ICONS = [HandHeart, Scale, Sprout, Users];

type IdeologyCopy = {
  title: string;
  intro: string;
  principles: [string, string][];
  practiceTitle: string;
  practiceText: string;
  cta: string;
  ideaTitle: string;
  ideaIntro: string;
  ideas: string[];
  essaysTitle: string;
  essaysText: string;
  essaysCta: string;
};

const copy: Record<Locale, IdeologyCopy> = {
  es: {
    title: "Ideología y principios de acción.",
    intro: "Un compromiso cívico con la dignidad, la cooperación, la igualdad de oportunidades, la sostenibilidad y la mejora responsable de las condiciones de vida.",
    principles: [
      ["Dignidad y solidaridad", "Las personas, sus derechos y su participación activa están en el centro de la acción social y comunitaria."],
      ["Justicia e inclusión", "La organización orienta sus iniciativas a reducir barreras, desigualdades y situaciones de vulnerabilidad mediante información, acompañamiento y cooperación responsable."],
      ["Sostenibilidad y responsabilidad", "La acción cívica incorpora la protección ambiental, el uso responsable de recursos y la conciencia sobre riesgos compartidos por la sociedad."],
      ["Comunidad y participación", "INICIA valora la cooperación entre personas, comunidades, entidades e instituciones para construir respuestas realistas de interés público."],
    ],
    practiceTitle: "De los principios a la práctica.",
    practiceText: "Los principios no sustituyen la evaluación individual de cada situación, la normativa aplicable ni la competencia de servicios públicos o profesionales especializados. Guían la forma en que INICIA informa, colabora y diseña sus iniciativas.",
    cta: "Consultar los fines",
    ideaTitle: "Nuestro ideario.",
    ideaIntro: "Inicia Foundation actúa como integradora: une personas, conocimiento, recursos e instituciones para eliminar las causas de los problemas y no solo sus consecuencias. La ayuda directa es la puerta de entrada; el cambio real en la vida de las personas es la meta.",
    ideas: ["Una persona vale lo que vale su palabra.", "Trata a los demás como quieres que te traten a ti.", "La vida de cada persona tiene un valor propio.", "La justicia es igual para todas las personas.", "La ayuda debe eliminar las causas de los problemas, no convertirlos en una fuente permanente de beneficio.", "El interés personal y el bien común pueden reforzarse mutuamente.", "Crecer por uno mismo, sin pasar por encima de los demás.", "La participación formal no sustituye a la contribución real.", "El apoyo a un pueblo se mide por si las personas corrientes reciben ayuda real.", "La tecnología sirve a las personas y está bajo un control humano responsable.", "El conocimiento debe convertirse en oportunidades prácticas.", "El desarrollo social exige pensamiento sistémico.", "Los recursos sin usar deben convertirse en fuente de nuevas oportunidades.", "La justicia exige reglas iguales y atención a las circunstancias reales.", "El resultado se mide por los cambios reales, no por las declaraciones.", "De la asistencia a la autonomía. De la ayuda puntual a las oportunidades sostenibles."],
    essaysTitle: "Ensayos e ideas.",
    essaysText: "Nuestro ideario, desarrollado en textos que hacen preguntas incómodas sobre la sociedad, la tecnología y el futuro.",
    essaysCta: "Leer los ensayos"
  },
  en: {
    title: "Ideology and principles of action.",
    intro: "A civic commitment to dignity, cooperation, equal opportunities, sustainability and the responsible improvement of living conditions.",
    principles: [
      ["Dignity and solidarity", "People, their rights and their active participation are at the heart of social and community action."],
      ["Justice and inclusion", "The organisation directs its initiatives towards reducing barriers, inequalities and situations of vulnerability through information, support and responsible cooperation."],
      ["Sustainability and responsibility", "Civic action incorporates environmental protection, the responsible use of resources and awareness of the risks shared by society."],
      ["Community and participation", "INICIA values cooperation between people, communities, organisations and institutions to build realistic responses in the public interest."],
    ],
    practiceTitle: "From principles to practice.",
    practiceText: "These principles do not replace the individual assessment of each situation, the applicable regulations or the competence of public services and specialised professionals. They guide the way INICIA informs, collaborates and designs its initiatives.",
    cta: "See our purposes",
    ideaTitle: "Our creed.",
    ideaIntro: "Inicia Foundation acts as an integrator: it brings together people, knowledge, resources and institutions to remove the causes of problems, not only their consequences. Direct help is the way in; real change in people's lives is the goal.",
    ideas: ["A person is worth as much as their word.", "Treat others as you would like to be treated.", "Every person's life has a value of its own.", "Justice is the same for everyone.", "Help should remove the causes of problems, not turn them into a permanent source of profit.", "Personal interest and the common good can strengthen each other.", "Grow for yourself, without stepping over others.", "Formal participation is no substitute for real contribution.", "Support for a people is measured by whether ordinary people receive real help.", "Technology serves people and remains under responsible human control.", "Knowledge must become practical opportunities.", "Social development requires systemic thinking.", "Unused resources should become a source of new opportunities.", "Justice requires equal rules and attention to real circumstances.", "Results are measured by real change, not by declarations.", "From assistance to autonomy. From one-off help to lasting opportunities."],
    essaysTitle: "Essays and ideas.",
    essaysText: "Our creed, developed in texts that ask uncomfortable questions about society, technology and the future.",
    essaysCta: "Read the essays"
  },
  ru: {
    title: "Идеология и принципы деятельности.",
    intro: "Гражданская приверженность достоинству, сотрудничеству, равенству возможностей, устойчивому развитию и ответственному улучшению условий жизни.",
    principles: [
      ["Достоинство и солидарность", "Люди, их права и активное участие находятся в центре социальной и общественной деятельности."],
      ["Справедливость и инклюзия", "Организация направляет свои инициативы на снижение барьеров, неравенства и уязвимости посредством информирования, сопровождения и ответственного сотрудничества."],
      ["Устойчивость и ответственность", "Гражданская деятельность включает защиту окружающей среды, ответственное использование ресурсов и осознание рисков, общих для всего общества."],
      ["Сообщество и участие", "INICIA ценит сотрудничество между людьми, сообществами, организациями и учреждениями для выработки реалистичных решений в общественных интересах."],
    ],
    practiceTitle: "От принципов к практике.",
    practiceText: "Принципы не заменяют индивидуальной оценки каждой ситуации, применимых норм и компетенции государственных служб или профильных специалистов. Они определяют то, как INICIA информирует, сотрудничает и разрабатывает свои инициативы.",
    cta: "Уставные цели",
    ideaTitle: "Наш идеал.",
    ideaIntro: "Inicia Foundation действует как интегратор: соединяет людей, знания, ресурсы и институты, чтобы устранять причины проблем, а не только последствия. Непосредственная помощь — точка входа; реальные изменения в жизни людей — цель.",
    ideas: ["Человек стоит столько, сколько стоит его слово.", "Относись к другим так, как хочешь, чтобы относились к тебе.", "Жизнь каждого человека обладает самостоятельной ценностью.", "Справедливость одинакова для всех людей.", "Помощь должна устранять причины проблем, а не делать их источником постоянной выгоды.", "Личный интерес и общественное благо могут усиливать друг друга.", "Развиваться ради себя, не переступая через других.", "Формальное участие не заменяет реального вклада.", "Поддержка народа измеряется тем, получают ли обычные люди реальную помощь.", "Технологии служат человеку и находятся под ответственным человеческим контролем.", "Знания должны превращаться в практические возможности.", "Общественное развитие требует системного мышления.", "Неиспользованные ресурсы должны становиться источником новых возможностей.", "Справедливость требует равных правил и внимания к реальным обстоятельствам.", "Результат оценивается по фактическим изменениям, а не по декларациям.", "От разовой помощи — к самостоятельности. От временной поддержки — к устойчивым возможностям."],
    essaysTitle: "Эссе и идеи.",
    essaysText: "Наш идеал, развёрнутый в текстах с неудобными вопросами об обществе, технологиях и будущем.",
    essaysCta: "Читать эссе"
  },
  uk: {
    title: "Ідеологія та принципи діяльності.",
    intro: "Громадянська відданість гідності, співпраці, рівності можливостей, сталому розвитку та відповідальному покращенню умов життя.",
    principles: [
      ["Гідність і солідарність", "Люди, їхні права та активна участь перебувають у центрі соціальної та громадської діяльності."],
      ["Справедливість та інклюзія", "Організація спрямовує свої ініціативи на зменшення бар’єрів, нерівності та вразливості шляхом інформування, супроводу та відповідальної співпраці."],
      ["Сталість і відповідальність", "Громадянська діяльність охоплює захист довкілля, відповідальне використання ресурсів та усвідомлення ризиків, спільних для всього суспільства."],
      ["Громада та участь", "INICIA цінує співпрацю між людьми, громадами, організаціями та установами для вироблення реалістичних рішень у суспільних інтересах."],
    ],
    practiceTitle: "Від принципів до практики.",
    practiceText: "Принципи не замінюють індивідуальної оцінки кожної ситуації, чинних норм і компетенції державних служб чи профільних фахівців. Вони визначають те, як INICIA інформує, співпрацює та розробляє свої ініціативи.",
    cta: "Статутні цілі",
    ideaTitle: "Наш ідеал.",
    ideaIntro: "Inicia Foundation діє як інтегратор: поєднує людей, знання, ресурси та інституції, щоб усувати причини проблем, а не лише наслідки. Безпосередня допомога — точка входу; реальні зміни в житті людей — мета.",
    ideas: ["Людина варта стільки, скільки варте її слово.", "Стався до інших так, як хочеш, щоб ставилися до тебе.", "Життя кожної людини має самостійну цінність.", "Справедливість однакова для всіх людей.", "Допомога має усувати причини проблем, а не робити їх джерелом постійної вигоди.", "Особистий інтерес і суспільне благо можуть посилювати одне одного.", "Розвиватися заради себе, не переступаючи через інших.", "Формальна участь не замінює реального внеску.", "Підтримка народу вимірюється тим, чи отримують звичайні люди реальну допомогу.", "Технології служать людині й перебувають під відповідальним людським контролем.", "Знання мають перетворюватися на практичні можливості.", "Суспільний розвиток потребує системного мислення.", "Невикористані ресурси мають ставати джерелом нових можливостей.", "Справедливість вимагає рівних правил і уваги до реальних обставин.", "Результат оцінюється за фактичними змінами, а не за деклараціями.", "Від разової допомоги — до самостійності. Від тимчасової підтримки — до сталих можливостей."],
    essaysTitle: "Есе та ідеї.",
    essaysText: "Наш ідеал, розгорнутий у текстах із незручними питаннями про суспільство, технології та майбутнє.",
    essaysCta: "Читати есе"
  },
  ast: {
    title: "Ideoloxía y principios d'aición.",
    intro: "Un compromisu cívicu cola dignidá, la cooperación, la igualdá d'oportunidaes, la sostenibilidá y la meyora responsable de les condiciones de vida.",
    principles: [
      ["Dignidá y solidaridá", "Les persones, los sos derechos y la so participación activa tán nel centru de l'aición social y comunitaria."],
      ["Xusticia ya inclusión", "La organización orienta les sos iniciatives a amenorgar barreres, desigualdaes y situaciones de vulnerabilidá per aciu d'información, acompañamientu y cooperación responsable."],
      ["Sostenibilidá y responsabilidá", "L'aición cívica incorpora la proteición ambiental, l'usu responsable de recursos y la conciencia sobre los riesgos compartíos pola sociedá."],
      ["Comunidá y participación", "INICIA valora la cooperación ente persones, comunidaes, entidaes ya instituciones pa construyir rempuestes realistes d'interés públicu."],
    ],
    practiceTitle: "De los principios a la práctica.",
    practiceText: "Los principios nun sustituyen la evaluación individual de cada situación, la normativa aplicable nin la competencia de servicios públicos o profesionales especializaos. Guíen la forma na qu'INICIA informa, collabora y diseña les sos iniciatives.",
    cta: "Consultar los fines",
    ideaTitle: "Nuestro ideario.",
    ideaIntro: "Inicia Foundation actúa como integradora: une personas, conocimiento, recursos e instituciones para eliminar las causas de los problemas y no solo sus consecuencias. La ayuda directa es la puerta de entrada; el cambio real en la vida de las personas es la meta.",
    ideas: ["Una persona vale lo que vale su palabra.", "Trata a los demás como quieres que te traten a ti.", "La vida de cada persona tiene un valor propio.", "La justicia es igual para todas las personas.", "La ayuda debe eliminar las causas de los problemas, no convertirlos en una fuente permanente de beneficio.", "El interés personal y el bien común pueden reforzarse mutuamente.", "Crecer por uno mismo, sin pasar por encima de los demás.", "La participación formal no sustituye a la contribución real.", "El apoyo a un pueblo se mide por si las personas corrientes reciben ayuda real.", "La tecnología sirve a las personas y está bajo un control humano responsable.", "El conocimiento debe convertirse en oportunidades prácticas.", "El desarrollo social exige pensamiento sistémico.", "Los recursos sin usar deben convertirse en fuente de nuevas oportunidades.", "La justicia exige reglas iguales y atención a las circunstancias reales.", "El resultado se mide por los cambios reales, no por las declaraciones.", "De la asistencia a la autonomía. De la ayuda puntual a las oportunidades sostenibles."],
    essaysTitle: "Ensayos ya idees.",
    essaysText: "El nuesu ideariu, desendolcáu en testos que faen entrugues incómodes sobre la sociedá, la teunoloxía y el futuru.",
    essaysCta: "Lleer los ensayos"
  },
};

export default function Ideology() {
  const [locale] = useLocale();
  const t = copy[locale];
  return <main className="min-h-screen bg-[#060A12] text-[#EEE7D7]"><OriginalSiteNavigation />
    <section className="relative isolate overflow-hidden bg-[#060A12] text-white pt-28 pb-24"><img src="/assets/photos/river-1920.webp" srcSet="/assets/photos/river-480.webp 480w, /assets/photos/river-720.webp 720w, /assets/photos/river-960.webp 960w, /assets/photos/river-1920.webp 1920w" sizes="100vw" alt="Río entre montañas al amanecer: principios y compromiso cívico de INICIA Foundation" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" /><div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#060A12] via-[#060A12]/80 to-[#060A12]/25" /><div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-[#060A12] to-transparent" /><div className="mx-auto max-w-7xl px-5"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#D6B25E]">INICIA Foundation</p><h1 className="mt-4 max-w-4xl font-serif text-5xl leading-tight md:text-7xl">{t.title}</h1><p className="mt-7 max-w-3xl text-lg leading-8 text-slate-200">{t.intro}</p></div></section>
    <section className="mx-auto max-w-7xl px-5 py-20"><div className="grid gap-5 md:grid-cols-2">{t.principles.map(([title, text], index) => { const Icon = PRINCIPLE_ICONS[index]; return <article key={title} className="rounded-3xl border border-[#D6B25E]/20 bg-[#0C1320] p-8 shadow-sm"><Icon className="h-7 w-7 text-[#D6B25E]" /><h2 className="mt-5 font-serif text-3xl">{title}</h2><p className="mt-4 leading-7 text-slate-300">{text}</p></article>; })}</div>
      <div className="mt-12 rounded-3xl bg-[#08101E] p-8 text-white md:p-10"><h2 className="font-serif text-4xl">{t.practiceTitle}</h2><p className="mt-5 max-w-3xl leading-8 text-slate-200">{t.practiceText}</p><Link href="/fines" className="mt-7 inline-flex items-center rounded-full bg-[#D6B25E] px-5 py-3 text-sm font-bold text-[#120D05]">{t.cta} <ArrowRight className="ml-2 h-4 w-4" /></Link></div>
    </section>
    <section className="mx-auto max-w-7xl px-5 pb-4"><div className="rounded-3xl border border-[#D6B25E]/30 bg-[#0A1424] p-8 md:p-10"><h2 className="font-serif text-4xl text-[#F0D893]">{t.ideaTitle}</h2><p className="mt-4 max-w-4xl leading-8 text-slate-200">{t.ideaIntro}</p><ol className="mt-8 grid gap-x-8 gap-y-4 md:grid-cols-2">{t.ideas.map((idea, i) => <li key={idea} className="flex gap-4 leading-7"><span className="font-serif text-2xl leading-7 text-[#D6B25E]">{i + 1}</span><span className="text-slate-100">{idea}</span></li>)}</ol></div></section>
<section className="mx-auto max-w-7xl px-5 pt-8 pb-4"><div className="flex flex-col gap-6 rounded-3xl bg-[#08101E] p-8 text-white md:flex-row md:items-center md:justify-between md:p-10"><div><h2 className="font-serif text-4xl">{t.essaysTitle}</h2><p className="mt-4 max-w-3xl leading-8 text-slate-200">{t.essaysText}</p></div><Link href="/ideologia/ensayos" className="inline-flex shrink-0 items-center rounded-full bg-[#D6B25E] px-5 py-3 text-sm font-bold text-[#120D05]">{t.essaysCta} <ArrowRight className="ml-2 h-4 w-4" /></Link></div></section>
    <CtaBand /><SiteFooter />
  </main>;
}
