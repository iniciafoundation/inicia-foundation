import type { PhotoName } from "@/lib/photos";
import type { Locale } from "@/lib/i18n";

/**
 * Seven areas of work (pillar pages /areas/<slug>). Approved by the President on 06.12.2026
 * (hub «INICIA — Estrategia de promoción web y redes 2026-2027», section 13).
 * Each area has its own search intent: one page = one main query, no two pages competing.
 * Area pages are in Spanish (indexed language); names and one-liners are translated for the home block.
 * Figures must match «Cifras anuales» (3.941 familias hasta 31.12.2025; 48 voluntarios 2024–2025).
 */
export type Area = {
  slug: string;
  photo: PhotoName;
  /** <title> (≤ 70 chars incl. brand) and meta description (≤ 160 chars) */
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  /** What we do — short, concrete lines */
  whatWeDo: string[];
  /** Who it is for */
  forWhom: string[];
  /** Project slugs (existing /proyectos/<slug> URLs — never change them) */
  projects: string[];
  /** Related existing pages */
  related?: { href: string; label: string }[];
  /** Primary call to action */
  cta: { href: string; label: string };
  secondaryCta: { href: string; label: string };
  faq: { q: string; a: string }[];
  /** Extra content blocks shown after «Qué hacemos» (optional; position "before-projects" puts it above the project list) */
  blocks?: { title: string; text?: string; items?: string[]; points?: [string, string][]; note?: string; cta?: { href: string; label: string }; position?: "after-what" | "before-projects" }[];
  /** Home block: name + one-liner per locale */
  card: Record<Locale, [string, string]>;
};

export const AREAS: Area[] = [
  {
    slug: "inclusion-social",
    photo: "community",
    seoTitle: "Ayuda a familias vulnerables y refugiados en Asturias | INICIA",
    seoDescription: "Acompañamos a familias desplazadas por la guerra de Ucrania, migrantes y vecinos vulnerables de Asturias: trámites, ayuda alimentaria y orientación. Gratis.",
    eyebrow: "Inclusión social y familias",
    title: "Nadie empieza de nuevo",
    accent: "en soledad.",
    intro: "Desde 2021 hemos acompañado a 3.941 familias en Asturias: 2.561 familias ucranianas desplazadas por la guerra y 1.380 familias migrantes y vecinas. Orientamos en trámites, conectamos con recursos y apoyamos con ayuda material.",
    whatWeDo: [
      "Orientación y acompañamiento en trámites: empadronamiento, protección temporal, citas, documentación.",
      "Ayuda alimentaria y material para familias en situación de necesidad.",
      "Acompañamiento social y sociosanitario: conexión con servicios públicos y entidades.",
      "Integración de familias recién llegadas: idioma, entorno, primeros pasos.",
    ],
    forWhom: ["Familias desplazadas por la guerra de Ucrania", "Personas migrantes y refugiadas", "Vecinos y vecinas de Asturias en situación vulnerable"],
    projects: ["integracion-humanitaria-familias", "orientacion-acompanamiento-administrativo", "apoyo-alimentario", "acompanamiento-social-sociosanitario", "conecta-asturias"],
    cta: { href: "/contacto?tipo=ayuda", label: "Necesito ayuda" },
    secondaryCta: { href: "/donar", label: "Apoyar a una familia" },
    faq: [
      { q: "¿La ayuda tiene algún coste?", a: "No. El acompañamiento de INICIA Foundation es gratuito." },
      { q: "¿Atendéis solo a personas ucranianas?", a: "No. Acompañamos a familias desplazadas, personas migrantes y vecinos de Asturias en situación vulnerable." },
      { q: "¿Cómo pido ayuda?", a: "Rellena el formulario de solicitud o escríbenos por WhatsApp al +34 624 86 50 51. Te responderemos lo antes posible." },
    ],
    card: {
      es: ["Inclusión y familias", "Trámites, ayuda alimentaria y acompañamiento."],
      en: ["Inclusion and families", "Paperwork, food aid and accompaniment."],
      ru: ["Инклюзия и семьи", "Документы, продуктовая помощь, сопровождение."],
      uk: ["Інклюзія та родини", "Документи, продуктова допомога, супровід."],
      ast: ["Inclusión y families", "Trámites, ayuda alimentaria y acompañamientu."],
    },
  },
  {
    slug: "juventud-educacion",
    photo: "learning",
    seoTitle: "Talleres gratis y Erasmus+ para jóvenes en Asturias | INICIA",
    seoDescription: "Talleres gratuitos, formación, prácticas y movilidad europea Erasmus+ para jóvenes de Gijón y Asturias con INICIA Foundation.",
    eyebrow: "Juventud y educación",
    title: "Aprender haciendo,",
    accent: "con Europa al lado.",
    intro: "Creamos oportunidades para que la gente joven aprenda, pruebe y se forme: talleres prácticos gratuitos, prácticas y experiencias europeas de movilidad.",
    whatWeDo: [
      "Talleres prácticos gratuitos de reutilización, creatividad y competencias para la vida.",
      "Prácticas y aprendizaje en proyectos reales de la asociación.",
      "Movilidad y formación europea (Erasmus+ Juventud, intercambios y cursos).",
      "Educación como oportunidad para quienes lo tienen más difícil.",
    ],
    forWhom: ["Jóvenes de Gijón y Asturias", "Estudiantes que buscan prácticas", "Centros educativos y entidades juveniles"],
    projects: ["reutiliza-y-forma", "juventud-europea", "inicia-educacion-oportunidad", "practicas-aprendizaje", "inicia-en-ruta"],
    related: [{ href: "https://iniciajoven.org/es/", label: "Inicia Joven: talleres para jóvenes" }],
    cta: { href: "/contacto?tipo=voluntariado", label: "Quiero participar" },
    secondaryCta: { href: "/contacto?tipo=organizacion", label: "Soy un centro o entidad" },
    faq: [
      { q: "¿Los talleres son gratuitos?", a: "Sí. Los talleres juveniles de INICIA Foundation son gratuitos para las personas participantes." },
      { q: "¿Puedo hacer prácticas en INICIA Foundation?", a: "Sí, en proyectos reales de la asociación. Escríbenos con tu centro de estudios y lo que te interesa." },
    ],
    card: {
      es: ["Juventud y educación", "Talleres gratis, prácticas y Erasmus+."],
      en: ["Youth and education", "Free workshops, internships and Erasmus+."],
      ru: ["Молодёжь и образование", "Бесплатные мастерские, практика, Erasmus+."],
      uk: ["Молодь та освіта", "Безкоштовні майстерні, практика, Erasmus+."],
      ast: ["Mocedá y educación", "Talleres de baldre, práutiques y Erasmus+."],
    },
  },
  {
    slug: "empleo-economia-social",
    photo: "team",
    seoTitle: "Orientación laboral gratuita y economía social en Asturias | INICIA",
    seoDescription: "Orientación laboral gratuita, emprendimiento social y nuevas iniciativas de economía social (cooperativa, empresa de inserción) en Asturias.",
    eyebrow: "Empleo y economía social",
    title: "Un trabajo digno",
    accent: "cambia una vida.",
    intro: "Acompañamos a personas que buscan empleo y preparamos iniciativas de economía social que crean trabajo real y sostienen nuestros programas con recursos propios.",
    whatWeDo: [
      "Orientación laboral y acompañamiento hacia el empleo.",
      "Competencias digitales y mentoría con personas y empresas colaboradoras.",
      "Laboratorio de emprendimiento social para nuevas ideas con impacto.",
      "Cooperativa, empresa de inserción y tiendas solidarias de segunda mano (en preparación).",
    ],
    forWhom: ["Personas en búsqueda de empleo", "Personas emprendedoras con proyectos sociales", "Empresas que quieren contratar o colaborar"],
    projects: ["laboratorio-emprendimiento-social", "coopastur-agrosocial", "nucleo"],
    related: [{ href: "/laboratorio", label: "Laboratorio de Innovación Social" }, { href: "/economia-social", label: "Economía social" }],
    cta: { href: "/laboratorio", label: "Quiero orientación laboral" },
    secondaryCta: { href: "/contacto?tipo=organizacion", label: "Soy una empresa" },
    faq: [
      { q: "¿La orientación laboral es gratuita?", a: "Sí, el acompañamiento hacia el empleo de INICIA Foundation es gratuito." },
      { q: "¿Cuándo abren la cooperativa y las tiendas?", a: "Están en preparación. Publicaremos cada paso en Noticias; puedes apuntarte ya en la página de Economía social." },
    ],
    card: {
      es: ["Empleo y economía social", "Orientación laboral, emprendimiento, cooperativa."],
      en: ["Jobs and social economy", "Job guidance, social enterprise, cooperative."],
      ru: ["Работа и социальная экономика", "Профориентация, соцпредпринимательство, кооператив."],
      uk: ["Робота та соціальна економіка", "Профорієнтація, соцпідприємництво, кооператив."],
      ast: ["Emplegu y economía social", "Orientación llaboral, emprendimientu, cooperativa."],
    },
  },
  {
    slug: "rural-medio-ambiente",
    photo: "planting",
    seoTitle: "Desarrollo rural, agroecología y patrimonio en Asturias | INICIA",
    seoDescription: "Proyectos de desarrollo rural, agroecología, recursos compartidos y restauración del patrimonio con la comunidad en la Asturias rural.",
    eyebrow: "Desarrollo rural y medio ambiente",
    title: "Un futuro vivo",
    accent: "para los pueblos.",
    intro: "Trabajamos para que los pueblos de Asturias tengan futuro: agricultura sostenible, recursos compartidos, nuevos pobladores y patrimonio cuidado por su comunidad.",
    whatWeDo: [
      "Formación agroecológica y agricultura social.",
      "Banco de recursos rurales: herramientas, espacios y saberes compartidos.",
      "Restauración del patrimonio con la comunidad y el voluntariado.",
      "Iniciativas para atraer y arraigar población en el medio rural.",
    ],
    forWhom: ["Vecinos y vecinas de zonas rurales", "Personas que quieren vivir o trabajar en el campo", "Ayuntamientos y grupos de desarrollo rural"],
    projects: ["rural-futures", "banco-recursos-rurales", "patrimonio-comunidad-restauracion", "coopastur-agrosocial"],
    cta: { href: "/contacto?tipo=organizacion", label: "Colaborar en un proyecto rural" },
    secondaryCta: { href: "/contacto?tipo=voluntariado", label: "Ser voluntario/a" },
    faq: [
      { q: "¿Dónde se desarrollan estos proyectos?", a: "En la Asturias rural, en colaboración con entidades y ayuntamientos locales." },
    ],
    card: {
      es: ["Rural y medio ambiente", "Agroecología, pueblos vivos y patrimonio."],
      en: ["Rural and environment", "Agroecology, living villages, heritage."],
      ru: ["Село и экология", "Агроэкология, живые деревни, наследие."],
      uk: ["Село та довкілля", "Агроекологія, живі села, спадщина."],
      ast: ["Rural y mediu ambiente", "Agroecoloxía, pueblos vivos y patrimoniu."],
    },
  },
  {
    slug: "digital-ia",
    photo: "energy",
    seoTitle: "Inclusión digital e inteligencia artificial responsable | INICIA",
    seoDescription: "Competencias digitales gratuitas, automatización para entidades sociales e inteligencia artificial abierta y responsable para la sociedad civil.",
    eyebrow: "Inclusión digital e IA",
    title: "La tecnología,",
    accent: "al servicio de las personas.",
    intro: "Que nadie se quede fuera de lo digital y que la inteligencia artificial sirva al bien común: formación accesible, herramientas abiertas y proyectos de innovación social.",
    whatWeDo: [
      "Competencias digitales básicas y avanzadas para quien más lo necesita.",
      "Automatización digital para pequeñas entidades sociales.",
      "Civic AI Commons: IA abierta y gobernada por la comunidad para la sociedad civil.",
      "INICIA World: plataforma interactiva para aprender y participar.",
    ],
    forWhom: ["Personas con poca experiencia digital", "Entidades sociales y asociaciones", "Desarrolladores y voluntarios tecnológicos"],
    projects: ["inicia-civic-ai-commons", "inicia-automatizacion-digital", "inicia-world", "laboratorio-innovacion-social", "neara"],
    related: [{ href: "https://iniciaworld.com/", label: "INICIA World" }],
    cta: { href: "/contacto?tipo=voluntariado", label: "Sumarme como voluntario/a tech" },
    secondaryCta: { href: "/contacto?tipo=organizacion", label: "Soy una entidad" },
    faq: [
      { q: "¿Qué es Civic AI Commons?", a: "Una iniciativa de INICIA Foundation para desarrollar inteligencia artificial abierta, gobernada por la comunidad y útil para entidades de la sociedad civil." },
    ],
    card: {
      es: ["Digital e IA", "Competencias digitales e IA responsable."],
      en: ["Digital and AI", "Digital skills and responsible AI."],
      ru: ["Цифра и ИИ", "Цифровые навыки и ответственный ИИ."],
      uk: ["Цифра та ШІ", "Цифрові навички та відповідальний ШІ."],
      ast: ["Dixital ya IA", "Competencies dixitales ya IA responsable."],
    },
  },
  {
    slug: "derechos-justicia",
    photo: "horizon",
    seoTitle: "Derechos humanos, prevención de la violencia y justicia | INICIA",
    seoDescription: "Iniciativas de INICIA Foundation por los derechos humanos, la prevención de la violencia, la transparencia y la justicia cívica en España y Europa.",
    eyebrow: "Derechos y justicia",
    title: "Dignidad y justicia",
    accent: "para todas las personas.",
    intro: "Defendemos los derechos humanos y una sociedad más justa: prevención de la violencia, vigilancia de la legalidad, transparencia y redes de justicia cívica.",
    whatWeDo: [
      "Prevención de la violencia y protección de personas en riesgo.",
      "Seguimiento de derechos humanos y legalidad en la movilización en Ucrania.",
      "Transparencia y lucha contra la corrupción desde la sociedad civil.",
      "Red internacional de justicia cívica y apoyo a quien defiende derechos.",
    ],
    forWhom: ["Personas cuyos derechos están en riesgo", "Entidades de derechos humanos", "Juristas, investigadores y periodistas"],
    projects: ["punto-derechos-red-civica", "inicia-global-justice", "before-harm-europe", "derechos-movilizacion-ucrania", "iniciativa-internacional-anticorrupcion", "red-internacional-justicia-civica"],
    related: [{ href: "/transparencia", label: "Transparencia de INICIA Foundation" }],
    cta: { href: "/contacto?tipo=organizacion", label: "Colaborar con nosotros" },
    secondaryCta: { href: "/contacto?tipo=voluntariado", label: "Ser voluntario/a" },
    blocks: [
      {
        title: "Únete a la Red Cívica INICIA",
        text: "Muchas personas pierden derechos no porque no los tengan, sino porque nadie documenta lo que les pasa, nadie verifica los hechos y nadie las acompaña hasta el final. La Red Cívica INICIA es la comunidad de voluntariado de nuestra área de Derechos y Justicia. Puedes sumarte en:",
        items: ["Investigación y documentación de hechos", "Orientación sobre derechos y trámites", "Juristas pro bono", "Transparencia y datos públicos", "Acompañamiento e idiomas", "Comunicación e incidencia"],
        note: "Formación inicial en línea y mentoría. Desde 2 horas a la semana, en línea o en tu ciudad.",
        cta: { href: "/contacto?tipo=voluntariado&area=derechos", label: "Quiero unirme" },
      },
      {
        title: "Cómo trabajamos",
        points: [
          ["Hechos, no acusaciones.", "Documentamos lo que pasó, cuándo y dónde, con pruebas. Señalar responsabilidades corresponde a los tribunales y a las autoridades."],
          ["Verificamos antes de hablar.", "Cada dato pasa por niveles de verificación; solo publicamos lo documentado."],
          ["Protegemos a las personas.", "Consentimiento informado, confidencialidad y cumplimiento del RGPD."],
          ["Llevamos cada caso a quien puede resolverlo.", "Servicios de orientación jurídica, abogacía, Defensor del Pueblo e instituciones. No sustituimos a la abogacía: la complementamos."],
          ["Independencia.", "Sin afiliación partidista; criterios técnicos y públicos."],
        ],
      },
      {
        title: "Punto de Derechos — en preparación",
        text: "Estamos preparando un servicio gratuito de orientación y acompañamiento para personas que necesitan entender sus derechos, preparar un trámite ante la administración o llegar al servicio jurídico que les corresponde.",
        note: "Inicia Foundation no presta defensa letrada ni representa en juicio. Si necesitas abogado, te orientamos para solicitar la asistencia jurídica gratuita en el Colegio de la Abogacía que te corresponda.",
        cta: { href: "/contacto?tipo=ayuda", label: "Necesito ayuda" },
        position: "before-projects",
      },
    ],
    faq: [
      { q: "¿En qué territorio trabajan estas iniciativas?", a: "En España y en red con entidades europeas e internacionales." },
      { q: "¿Qué es la Red Cívica INICIA?", a: "La comunidad de personas voluntarias del área de Derechos y Justicia de Inicia Foundation: investigan y documentan hechos, orientan sobre derechos, analizan datos públicos y acompañan a personas." },
      { q: "¿Necesito ser jurista para participar?", a: "No. Buscamos también perfiles de periodismo, trabajo social, datos, idiomas y comunicación. Los juristas colegiados pueden colaborar pro bono revisando casos." },
      { q: "¿Ofrecéis asesoramiento legal o abogado?", a: "No prestamos defensa letrada ni representamos en juicio. Orientamos, ayudamos con trámites administrativos y derivamos al servicio de orientación jurídica y a la asistencia jurídica gratuita." },
      { q: "¿Cómo tratáis la información que nos dais?", a: "Con consentimiento informado, confidencialidad y conforme al RGPD. No publicamos datos personales; los informes usan datos agregados y verificados." },
      { q: "¿Puedo participar desde fuera de España?", a: "Sí, la mayoría de tareas son en línea. Las actividades presenciales se organizan por ciudades." },
      { q: "¿Qué formación recibe el voluntariado?", a: "Formación inicial en línea sobre ética, protección de datos, documentación de derechos y verificación de información, con mentoría. Según la participación, puede acreditarse con un certificado." },
    ],
    card: {
      es: ["Derechos y justicia", "Derechos humanos y prevención de la violencia."],
      en: ["Rights and justice", "Human rights and violence prevention."],
      ru: ["Права и справедливость", "Права человека, профилактика насилия."],
      uk: ["Права та справедливість", "Права людини, запобігання насильству."],
      ast: ["Derechos y xusticia", "Derechos humanos y prevención de la violencia."],
    },
  },
  {
    slug: "voluntariado",
    photo: "seedling",
    seoTitle: "Voluntariado en Gijón y Asturias: hazte voluntario/a | INICIA",
    seoDescription: "Hazte voluntario o voluntaria en Gijón y Asturias con INICIA Foundation: ayuda a familias, talleres, proyectos rurales, digitales y comunicación.",
    eyebrow: "Voluntariado y participación",
    title: "Tu tiempo",
    accent: "cambia historias.",
    intro: "48 personas voluntarias han sostenido nuestro trabajo en 2024 y 2025. Hay sitio para ti: unas horas al mes, presencial u online, en lo que mejor se te dé.",
    whatWeDo: [
      "Acompañamiento a familias y apoyo en la entrega de ayuda.",
      "Talleres con jóvenes, idiomas y competencias digitales.",
      "Proyectos rurales, de patrimonio y medio ambiente.",
      "Comunicación, diseño, vídeo y tecnología, también a distancia.",
    ],
    forWhom: ["Cualquier persona mayor de edad con ganas de ayudar", "Estudiantes y personas jubiladas", "Profesionales que quieren aportar su experiencia"],
    projects: ["voluntariado-participacion-ciudadana", "inicia-real-life-lab"],
    related: [{ href: "/colaborar", label: "Otras formas de colaborar" }, { href: "/altavoz", label: "Sé nuestro altavoz" }],
    cta: { href: "/contacto?tipo=voluntariado", label: "Quiero ser voluntario/a" },
    secondaryCta: { href: "/donar", label: "Hacerme socio/a" },
    faq: [
      { q: "¿Cuánto tiempo tengo que dedicar?", a: "Lo que puedas: desde unas horas al mes. Buscamos juntos la actividad que encaje contigo." },
      { q: "¿Se puede hacer voluntariado online?", a: "Sí: comunicación, diseño, traducción y tecnología se pueden hacer a distancia." },
    ],
    card: {
      es: ["Voluntariado", "Unas horas al mes, presencial u online."],
      en: ["Volunteering", "A few hours a month, on site or online."],
      ru: ["Волонтёрство", "Несколько часов в месяц, очно или онлайн."],
      uk: ["Волонтерство", "Кілька годин на місяць, очно чи онлайн."],
      ast: ["Voluntariáu", "Delles hores al mes, presencial o en llinia."],
    },
  },
];

export const areaBySlug = new Map(AREAS.map(a => [a.slug, a]));
export const AREA_ROUTES = AREAS.map(a => `/areas/${a.slug}`);
