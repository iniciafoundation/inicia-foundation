import { Link } from "wouter";
import { ArrowRight, Briefcase, Building2, Check, Globe2, HandHeart, HeartHandshake, Lightbulb, MessageCircle, Send, Users } from "lucide-react";
import { useSiteContent } from "@/lib/content";
import { CONTACT } from "@/lib/siteConfig";
import { type Locale, useLocale } from "@/lib/i18n";
import { PROJECT_ENGAGE, type RoleKey } from "@/lib/projectEngage";

type Copy = {
  journey: string; stages: [string, string, string, string, string]; now: string;
  joinTitle: string; joinLead: string;
  roles: Record<RoleKey, { title: string; text: string; cta: string }>;
  waTitle: string; waText: string; waCta: string; waMsg: (title: string) => string;
  tgTitle: string; tgText: string; tgCta: string;
  worldTitle: string; worldText: string; worldCta: string;
};

const copy: Record<Locale, Copy> = {
  es: {
    journey: "En qué punto está", stages: ["Idea", "Diseño", "Piloto", "En marcha", "Crecimiento"], now: "ahora",
    joinTitle: "Súmate a este proyecto", joinLead: "Elige cómo quieres participar. Te respondemos personalmente y te contamos el siguiente paso.",
    roles: {
      voluntariado: { title: "Voluntariado", text: "Dedica unas horas al mes, presencial u online.", cta: "Quiero ser voluntario/a" },
      talento: { title: "Talento profesional", text: "Mentoría, formación, diseño, tecnología o asesoría.", cta: "Aportar mi experiencia" },
      participar: { title: "Participar", text: "Si el proyecto es para ti, apúntate a sus actividades.", cta: "Quiero participar" },
      entidad: { title: "Entidad o empresa", text: "Alianzas, espacios, materiales, RSC o cofinanciación.", cta: "Proponer una alianza" },
      idea: { title: "Una idea", text: "¿Ves cómo mejorarlo o llevarlo más lejos? Cuéntanoslo.", cta: "Enviar mi idea" },
      donar: { title: "Donación", text: "Cada aportación se destina a este proyecto.", cta: "Donar a este proyecto" },
    },
    waTitle: "Únete al grupo del proyecto en WhatsApp", waText: "Novedades, convocatorias de actividades y conversación directa con el equipo.", waCta: "Entrar en el grupo",
    waMsg: title => `Hola, quiero unirme al proyecto «${title}» de Inicia Foundation.`,
    tgTitle: "Síguelo en Telegram", tgText: "Canal y grupo con novedades del proyecto, también en ucraniano y ruso.", tgCta: "Abrir Telegram",
    worldTitle: "Explóralo en INICIA World", worldText: "El mapa interactivo donde cada proyecto es un mundo que crece con quien participa.", worldCta: "Abrir el mapa",
  },
  en: {
    journey: "Where it stands", stages: ["Idea", "Design", "Pilot", "Running", "Growing"], now: "now",
    joinTitle: "Join this project", joinLead: "Choose how you want to take part. We answer personally and tell you the next step.",
    roles: {
      voluntariado: { title: "Volunteering", text: "A few hours a month, in person or online.", cta: "I want to volunteer" },
      talento: { title: "Professional talent", text: "Mentoring, training, design, technology or advice.", cta: "Offer my expertise" },
      participar: { title: "Take part", text: "If the project is for you, sign up for its activities.", cta: "I want to take part" },
      entidad: { title: "Organisation or company", text: "Partnerships, spaces, materials, CSR or co-funding.", cta: "Propose a partnership" },
      idea: { title: "An idea", text: "See a way to improve it or take it further? Tell us.", cta: "Send my idea" },
      donar: { title: "Donation", text: "Every contribution goes to this project.", cta: "Donate to this project" },
    },
    waTitle: "Join the project's WhatsApp group", waText: "News, calls for activities and direct conversation with the team.", waCta: "Join the group",
    waMsg: title => `Hello, I would like to join the Inicia Foundation project "${title}".`,
    tgTitle: "Follow it on Telegram", tgText: "Channel and group with project news, also in Ukrainian and Russian.", tgCta: "Open Telegram",
    worldTitle: "Explore it in INICIA World", worldText: "The interactive map where every project is a world that grows with the people who take part.", worldCta: "Open the map",
  },
  ru: {
    journey: "На каком этапе", stages: ["Идея", "Проект", "Пилот", "Работает", "Рост"], now: "сейчас",
    joinTitle: "Присоединяйтесь к проекту", joinLead: "Выберите, как хотите участвовать. Мы ответим лично и расскажем о следующем шаге.",
    roles: {
      voluntariado: { title: "Волонтёрство", text: "Несколько часов в месяц, очно или онлайн.", cta: "Хочу быть волонтёром" },
      talento: { title: "Профессиональный опыт", text: "Наставничество, обучение, дизайн, технологии, консультации.", cta: "Поделиться опытом" },
      participar: { title: "Участвовать", text: "Если проект для вас — запишитесь на его занятия.", cta: "Хочу участвовать" },
      entidad: { title: "Организация или компания", text: "Партнёрство, помещения, материалы, КСО или софинансирование.", cta: "Предложить партнёрство" },
      idea: { title: "Идея", text: "Знаете, как улучшить проект? Расскажите нам.", cta: "Отправить идею" },
      donar: { title: "Пожертвование", text: "Каждый взнос идёт на этот проект.", cta: "Пожертвовать на проект" },
    },
    waTitle: "Группа проекта в WhatsApp", waText: "Новости, приглашения на занятия и прямой разговор с командой.", waCta: "Вступить в группу",
    waMsg: title => `Здравствуйте, хочу присоединиться к проекту «${title}» Inicia Foundation.`,
    tgTitle: "Следите в Telegram", tgText: "Канал и группа с новостями проекта — в том числе на украинском и русском.", tgCta: "Открыть Telegram",
    worldTitle: "Откройте его в INICIA World", worldText: "Интерактивная карта, где каждый проект — мир, который растёт вместе с участниками.", worldCta: "Открыть карту",
  },
  uk: {
    journey: "На якому етапі", stages: ["Ідея", "Проєкт", "Пілот", "Працює", "Зростання"], now: "зараз",
    joinTitle: "Долучайтеся до проєкту", joinLead: "Оберіть, як хочете брати участь. Ми відповімо особисто й розповімо про наступний крок.",
    roles: {
      voluntariado: { title: "Волонтерство", text: "Кілька годин на місяць, наживо або онлайн.", cta: "Хочу бути волонтером" },
      talento: { title: "Професійний досвід", text: "Менторство, навчання, дизайн, технології, консультації.", cta: "Поділитися досвідом" },
      participar: { title: "Брати участь", text: "Якщо проєкт для вас — запишіться на його заняття.", cta: "Хочу долучитися" },
      entidad: { title: "Організація чи компанія", text: "Партнерство, приміщення, матеріали, КСВ чи співфінансування.", cta: "Запропонувати партнерство" },
      idea: { title: "Ідея", text: "Знаєте, як покращити проєкт? Розкажіть нам.", cta: "Надіслати ідею" },
      donar: { title: "Пожертва", text: "Кожен внесок іде на цей проєкт.", cta: "Пожертвувати на проєкт" },
    },
    waTitle: "Група проєкту у WhatsApp", waText: "Новини, запрошення на заняття й пряма розмова з командою.", waCta: "Приєднатися до групи",
    waMsg: title => `Вітаю, хочу долучитися до проєкту «${title}» Inicia Foundation.`,
    tgTitle: "Стежте в Telegram", tgText: "Канал і група з новинами проєкту — зокрема українською та російською.", tgCta: "Відкрити Telegram",
    worldTitle: "Відкрийте його в INICIA World", worldText: "Інтерактивна мапа, де кожен проєкт — світ, що зростає разом з учасниками.", worldCta: "Відкрити мапу",
  },
  ast: {
    journey: "En qué puntu ta", stages: ["Idea", "Diseñu", "Pilotu", "En marcha", "Crecimientu"], now: "agora",
    joinTitle: "Xúntate a esti proyeutu", joinLead: "Escueyi cómo quies participar. Respondemos personalmente y cuntámoste'l siguiente pasu.",
    roles: {
      voluntariado: { title: "Voluntariáu", text: "Delles hores al mes, presencial o en llinia.", cta: "Quiero ser voluntariu/a" },
      talento: { title: "Talentu profesional", text: "Mentoría, formación, diseñu, teunoloxía o asesoría.", cta: "Aportar la mio esperiencia" },
      participar: { title: "Participar", text: "Si'l proyeutu ye pa ti, apúntate a les sos actividaes.", cta: "Quiero participar" },
      entidad: { title: "Entidá o empresa", text: "Alianzes, espacios, materiales, RSC o cofinanciación.", cta: "Proponer una alianza" },
      idea: { title: "Una idea", text: "¿Ves cómo ameyoralu? Cuéntanoslo.", cta: "Unviar la mio idea" },
      donar: { title: "Donación", text: "Cada aportación va pa esti proyeutu.", cta: "Donar a esti proyeutu" },
    },
    waTitle: "Xúntate al grupu del proyeutu en WhatsApp", waText: "Novedaes, actividaes y conversación direuta col equipu.", waCta: "Entrar nel grupu",
    waMsg: title => `Hola, quiero xuntame al proyeutu «${title}» d'Inicia Foundation.`,
    tgTitle: "Síguilu en Telegram", tgText: "Canal y grupu con novedaes del proyeutu, tamién n'ucraín y rusu.", tgCta: "Abrir Telegram",
    worldTitle: "Esplóralu n'INICIA World", worldText: "El mapa interactivu onde cada proyeutu ye un mundu que crez con quien participa.", worldCta: "Abrir el mapa",
  },
};

const ROLE_ICONS: Record<RoleKey, typeof Users> = { voluntariado: HandHeart, talento: Briefcase, participar: Users, entidad: Building2, idea: Lightbulb, donar: HeartHandshake };

const STAGE_BY_STATUS: Record<string, number> = { preparation: 1, development: 2, implemented: 3 };

function roleHref(role: RoleKey, slug: string, title: string) {
  const p = encodeURIComponent(title);
  switch (role) {
    case "voluntariado": return `/contacto?tipo=voluntariado&proyecto=${p}`;
    case "talento": return `/contacto?tipo=voluntariado&proyecto=${p}`;
    case "participar": return `/contacto?tipo=ayuda&proyecto=${p}`;
    case "entidad": return `/contacto?tipo=organizacion&proyecto=${p}`;
    case "idea": return `/ideas?proyecto=${p}`;
    case "donar": return `/donar?proyecto=${slug}`;
  }
}

/** Interactive block under every project: stage of the project, ways to join, WhatsApp group and INICIA World. */
export function ProjectEngage({ slug, title, statusKey }: { slug: string; title: string; statusKey?: string }) {
  const [locale] = useLocale();
  const t = copy[locale];
  const cfg = PROJECT_ENGAGE[slug];
  const stage = cfg?.stage ?? STAGE_BY_STATUS[statusKey ?? ""] ?? 1;
  const roles: RoleKey[] = cfg?.roles ?? ["voluntariado", "talento", "entidad", "idea", "donar"];
  const { data } = useSiteContent();
  // A real group link can be added later in the "Ajustes" tab of the sheet (key whatsapp_grupo_<slug>), no republish needed.
  const group = (data?.settings?.[`whatsapp_grupo_${slug}`] || "").trim();
  // Telegram: project group (telegram_grupo_<slug>) or, if none, the main channel (social_telegram). Hidden until one exists.
  const tgGroup = (data?.settings?.[`telegram_grupo_${slug}`] || data?.settings?.social_telegram || "").trim();
  const tgHref = /^https:\/\/t\.me\/[\w+/-]+$/.test(tgGroup) ? tgGroup : "";
  const waHref = /^https:\/\/(chat\.whatsapp\.com|whatsapp\.com\/channel)\//.test(group) ? group : `${CONTACT.whatsapp}?text=${encodeURIComponent(t.waMsg(title))}`;

  return <div className="mt-10 space-y-6">
    <section aria-label={t.journey} className="rounded-3xl bg-[#0C1320] p-6 ring-1 ring-[#D6B25E]/20 sm:p-8">
      <p className="text-xs font-bold uppercase tracking-[.2em] text-[#D6B25E]">{t.journey}</p>
      <ol className="mt-5 grid grid-cols-5 gap-2">
        {t.stages.map((label, i) => {
          const done = i < stage, current = i === stage;
          return <li key={label} className="flex flex-col items-center text-center">
            <span className={`grid h-9 w-9 place-items-center rounded-full text-sm font-bold ${current ? "bg-[#D6B25E] text-[#120D05] ring-4 ring-[#D6B25E]/25" : done ? "bg-[#D6B25E]/30 text-[#F0D893]" : "border border-white/15 text-slate-500"}`}>{done ? <Check className="h-4 w-4" /> : i + 1}</span>
            <span className={`mt-2 text-xs sm:text-sm ${current ? "font-bold text-[#F0D893]" : done ? "text-slate-300" : "text-slate-500"}`}>{label}{current && <span className="block text-[10px] uppercase tracking-wider text-[#D6B25E]">{t.now}</span>}</span>
          </li>;
        })}
      </ol>
    </section>

    <section className="rounded-3xl bg-gradient-to-br from-[#0E1729] to-[#090F1B] p-6 ring-1 ring-[#D6B25E]/25 sm:p-9">
      <h2 className="font-serif text-3xl text-[#EEE7D7] md:text-4xl">{t.joinTitle}</h2>
      <p className="mt-3 max-w-3xl leading-7 text-slate-300">{t.joinLead}</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {roles.map(role => {
          const Icon = ROLE_ICONS[role]; const r = t.roles[role];
          return <Link key={role} href={roleHref(role, slug, title)} className="group flex flex-col rounded-2xl border border-[#D6B25E]/20 bg-[#060A12]/60 p-5 transition hover:-translate-y-0.5 hover:border-[#D6B25E] hover:bg-[#D6B25E]/5">
            <Icon className="h-7 w-7 text-[#D6B25E]" />
            <span className="mt-3 font-serif text-xl text-[#EEE7D7]">{r.title}</span>
            <span className="mt-1 flex-1 text-sm leading-6 text-slate-300">{r.text}</span>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#F0D893]">{r.cta}<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
          </Link>;
        })}
      </div>
    </section>

    <div className={`grid gap-4 ${tgHref ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      <a href={waHref} target="_blank" rel="noreferrer" className="group flex items-start gap-4 rounded-3xl bg-[#0B1A14] p-6 ring-1 ring-[#25D366]/30 transition hover:ring-[#25D366]">
        <MessageCircle className="h-9 w-9 shrink-0 text-[#25D366]" />
        <span><span className="block font-serif text-2xl text-[#EEE7D7]">{t.waTitle}</span><span className="mt-1 block text-sm leading-6 text-slate-300">{t.waText}</span><span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#7BE3A3]">{t.waCta}<ArrowRight className="h-4 w-4" /></span></span>
      </a>
      {tgHref && <a href={tgHref} target="_blank" rel="noreferrer" className="group flex items-start gap-4 rounded-3xl bg-[#0B1624] p-6 ring-1 ring-[#2AABEE]/30 transition hover:ring-[#2AABEE]">
        <Send className="h-9 w-9 shrink-0 text-[#2AABEE]" />
        <span><span className="block font-serif text-2xl text-[#EEE7D7]">{t.tgTitle}</span><span className="mt-1 block text-sm leading-6 text-slate-300">{t.tgText}</span><span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#8FD3F7]">{t.tgCta}<ArrowRight className="h-4 w-4" /></span></span>
      </a>}
      <a href={`https://iniciaworld.com/?lang=${locale === "ast" ? "es" : locale}`} target="_blank" rel="noreferrer" className="group flex items-start gap-4 rounded-3xl bg-[#0C1320] p-6 ring-1 ring-[#D6B25E]/25 transition hover:ring-[#D6B25E]">
        <Globe2 className="h-9 w-9 shrink-0 text-[#D6B25E]" />
        <span><span className="block font-serif text-2xl text-[#EEE7D7]">{t.worldTitle}</span><span className="mt-1 block text-sm leading-6 text-slate-300">{t.worldText}</span><span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#F0D893]">{t.worldCta}<ArrowRight className="h-4 w-4" /></span></span>
      </a>
    </div>
  </div>;
}
