import type { Locale } from "./i18n";

/** Forms of cooperation an organisation can sign online at /convenios.
 * The clauses are in Spanish: that is the binding text (the PDF built by the Apps Script uses the same keys). */
export type ConvenioKey = "marco" | "proyectos" | "voluntariado" | "recursos" | "mecenazgo" | "practicas" | "red";

type Info = { title: string; summary: string };

export const CONVENIO_KEYS: ConvenioKey[] = ["marco", "proyectos", "red", "voluntariado", "recursos", "mecenazgo", "practicas"];

export const CONVENIO_INFO: Record<ConvenioKey, Record<Locale, Info>> = {
  marco: {
    es: { title: "Convenio marco de colaboración", summary: "La base para trabajar juntos: difusión mutua, actividades y proyectos comunes. Sin obligaciones económicas." },
    en: { title: "Framework cooperation agreement", summary: "The basis for working together: mutual promotion, shared activities and projects. No financial obligations." },
    ru: { title: "Рамочное соглашение о сотрудничестве", summary: "Основа для совместной работы: взаимное продвижение, общие мероприятия и проекты. Без финансовых обязательств." },
    uk: { title: "Рамкова угода про співпрацю", summary: "Основа для спільної роботи: взаємне просування, спільні заходи й проєкти. Без фінансових зобов'язань." },
    ast: { title: "Conveniu marcu de collaboración", summary: "La base pa trabayar xuntos: espardimientu mutuu, actividaes y proyeutos comunes. Ensin obligaciones económiques." },
  },
  proyectos: {
    es: { title: "Socios en proyectos y convocatorias", summary: "Intención de presentarnos juntos a convocatorias (Erasmus+, CERV, LIFE, fundaciones). Las condiciones de cada proyecto se firman aparte." },
    en: { title: "Partners in projects and calls", summary: "Intention to apply together to funding calls (Erasmus+, CERV, LIFE, foundations). Each project's terms are signed separately." },
    ru: { title: "Партнёры в проектах и конкурсах", summary: "Намерение вместе подаваться на конкурсы (Erasmus+, CERV, LIFE, фонды). Условия каждого проекта подписываются отдельно." },
    uk: { title: "Партнери в проєктах і конкурсах", summary: "Намір разом подаватися на конкурси (Erasmus+, CERV, LIFE, фонди). Умови кожного проєкту підписуються окремо." },
    ast: { title: "Socios en proyeutos y convocatories", summary: "Intención de presentanos xuntos a convocatories (Erasmus+, CERV, LIFE, fundaciones). Les condiciones de cada proyeutu róblense aparte." },
  },
  red: {
    es: { title: "Red de derivación y apoyo mutuo", summary: "Para entidades sociales: nos derivamos personas y familias según la necesidad, con protección de datos." },
    en: { title: "Referral and mutual support network", summary: "For social organisations: we refer people and families to each other as needed, with data protection." },
    ru: { title: "Сеть взаимного направления и поддержки", summary: "Для социальных организаций: направляем друг к другу людей и семьи по их потребностям, с защитой данных." },
    uk: { title: "Мережа взаємного скерування й підтримки", summary: "Для соціальних організацій: скеровуємо одне до одного людей і родини за потребою, із захистом даних." },
    ast: { title: "Rede de derivación y sofitu mutuu", summary: "Pa entidaes sociales: derivámonos persones y families según la necesidá, con proteición de datos." },
  },
  voluntariado: {
    es: { title: "Voluntariado corporativo", summary: "El equipo de tu empresa o entidad participa como voluntariado en nuestros proyectos." },
    en: { title: "Corporate volunteering", summary: "Your company's or organisation's staff volunteer in our projects." },
    ru: { title: "Корпоративное волонтёрство", summary: "Сотрудники вашей компании или организации участвуют в наших проектах как волонтёры." },
    uk: { title: "Корпоративне волонтерство", summary: "Працівники вашої компанії чи організації беруть участь у наших проєктах як волонтери." },
    ast: { title: "Voluntariáu corporativu", summary: "L'equipu de la to empresa o entidá participa como voluntariáu nos nuestros proyeutos." },
  },
  recursos: {
    es: { title: "Cesión de espacios y recursos", summary: "Espacios, equipos, vehículos o materiales cedidos para actividades concretas." },
    en: { title: "Loan of spaces and resources", summary: "Spaces, equipment, vehicles or materials lent for specific activities." },
    ru: { title: "Предоставление помещений и ресурсов", summary: "Помещения, оборудование, транспорт или материалы для конкретных мероприятий." },
    uk: { title: "Надання приміщень і ресурсів", summary: "Приміщення, обладнання, транспорт чи матеріали для конкретних заходів." },
    ast: { title: "Cesión d'espacios y recursos", summary: "Espacios, equipos, vehículos o materiales cedíos pa actividaes concretes." },
  },
  mecenazgo: {
    es: { title: "Patrocinio, mecenazgo y RSC", summary: "Apoyo económico o en especie de empresas a un proyecto, con visibilidad pactada." },
    en: { title: "Sponsorship, patronage and CSR", summary: "Financial or in-kind support from companies for a project, with agreed visibility." },
    ru: { title: "Спонсорство, меценатство и КСО", summary: "Финансовая или натуральная поддержка проекта компаниями с согласованной видимостью." },
    uk: { title: "Спонсорство, меценатство і КСВ", summary: "Фінансова чи натуральна підтримка проєкту компаніями з погодженою видимістю." },
    ast: { title: "Patrociniu, mecenazgu y RSC", summary: "Sofitu económicu o n'especie d'empreses a un proyeutu, con visibilidá pactada." },
  },
  practicas: {
    es: { title: "Prácticas y formación", summary: "Para universidades y centros de formación: estudiantes en prácticas en nuestros proyectos." },
    en: { title: "Internships and training", summary: "For universities and training centres: students doing internships in our projects." },
    ru: { title: "Практика и обучение", summary: "Для университетов и учебных центров: студенты проходят практику в наших проектах." },
    uk: { title: "Практика й навчання", summary: "Для університетів і навчальних центрів: студенти проходять практику в наших проєктах." },
    ast: { title: "Práctiques y formación", summary: "Pa universidaes y centros de formación: estudiantes en práctiques nos nuestros proyeutos." },
  },
};

/** Binding clauses (Spanish). Shared by the page (to read before signing) and the PDF. */
export const CONVENIO_CLAUSES: Record<ConvenioKey, string[]> = {
  marco: [
    "Las partes colaborarán en actividades, proyectos y acciones de interés común relacionados con los fines de ambas entidades, que se concretarán en cada caso por escrito.",
    "Cada parte podrá difundir la colaboración y usar el nombre y el logotipo de la otra solo para informar de las acciones conjuntas, previa conformidad por escrito (correo electrónico) de la otra parte.",
    "Este convenio no genera obligaciones económicas ni exclusividad. Cualquier aportación económica se pactará en un documento específico.",
  ],
  proyectos: [
    "Las partes manifiestan su intención de presentarse conjuntamente, como coordinadora o socia, a convocatorias públicas o privadas de financiación cuyo objeto encaje con sus fines.",
    "La participación en cada convocatoria, el reparto de tareas y de presupuesto y las responsabilidades se acordarán por escrito antes de presentar cada solicitud.",
    "Las partes podrán emitir cartas de apoyo o de intención para las solicitudes que acuerden.",
  ],
  red: [
    "Las partes podrán derivarse personas y familias para que reciban la atención que mejor se ajuste a su necesidad, siempre con su consentimiento informado.",
    "Solo se compartirán los datos personales imprescindibles, de forma segura y conforme al Reglamento (UE) 2016/679 y a la Ley Orgánica 3/2018.",
    "Cada parte es responsable de la atención que presta y de sus propios tratamientos de datos.",
  ],
  voluntariado: [
    "La entidad colaboradora promoverá la participación voluntaria de su personal en actividades de Inicia Foundation, que serán siempre libres, gratuitas y compatibles con su jornada.",
    "Las personas voluntarias se incorporarán al programa de voluntariado de Inicia Foundation conforme a la Ley 45/2015, de Voluntariado, con sus derechos, deberes y seguro.",
    "Las actividades, fechas y número de participantes se acordarán por escrito para cada acción.",
  ],
  recursos: [
    "La entidad colaboradora podrá ceder de forma gratuita y temporal espacios, equipos, vehículos o materiales para actividades concretas de Inicia Foundation.",
    "Cada cesión (objeto, fechas, condiciones de uso, seguro y devolución) se detallará por escrito antes de su inicio.",
    "Inicia Foundation hará un uso diligente de lo cedido y lo destinará exclusivamente a la actividad acordada.",
  ],
  mecenazgo: [
    "La entidad colaboradora podrá apoyar proyectos de Inicia Foundation mediante aportaciones económicas o en especie, cuyo importe, destino y plazo se fijarán por escrito.",
    "Inicia Foundation destinará cada aportación al proyecto acordado, informará de su uso y dará la visibilidad pactada.",
    "Inicia Foundation ha solicitado la declaración de utilidad pública. Hasta que se resuelva, las aportaciones no generan los beneficios fiscales de la Ley 49/2002; Inicia Foundation lo comunicará en cuanto cambie.",
  ],
  practicas: [
    "Las partes colaborarán para que estudiantes de la entidad formativa realicen prácticas o proyectos de aprendizaje en Inicia Foundation.",
    "Cada estancia de prácticas se formalizará con el convenio o anexo específico que exija la entidad formativa, con tutor/a designado por cada parte.",
    "Las prácticas tendrán carácter formativo y no generarán relación laboral.",
  ],
};

/** Clauses common to every agreement (Spanish, binding). */
export const CONVENIO_COMMON = [
  "Duración: dos años desde la firma de ambas partes, prorrogables tácitamente por periodos anuales.",
  "Cualquiera de las partes podrá resolverlo comunicándolo por escrito con un mes de antelación, sin perjuicio de terminar las actividades en curso.",
  "Protección de datos: cada parte tratará los datos personales conforme al RGPD y a la LOPDGDD. Los datos de contacto de este convenio se usarán solo para su gestión.",
  "El convenio se perfecciona con la firma de ambas partes. Se firma electrónicamente: la entidad colaboradora firma en iniciafoundation.org y Inicia Foundation contrafirma y remite la copia final.",
];

export const INICIA_PARTY = "ASOCIACIÓN Inicia Foundation, CIF G05426242, inscrita en el Registro de Asociaciones del Principado de Asturias con el n.º 13148, representada por su Presidente, Oleksii Vdovenko";
