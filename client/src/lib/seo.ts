import { areaBySlug } from "./areas";
import { localizeArea } from "./areas.i18n";
import { essayBySlug, essayLang } from "./essays";
import type { Locale } from "./i18n";
import { MANIFESTO_ROUTE, manifestoCopy } from "./manifesto";

export type SiteMetadata = {
  title: string;
  description: string;
  robots: string;
};

const brand = "INICIA Foundation";
const publicSuffix = "ONG en Asturias";

const publicPages: Record<string, Omit<SiteMetadata, "robots">> = {
  "/": {
    title: `${brand} | ONG en Asturias: inclusión y voluntariado`,
    description: "Asociación sin ánimo de lucro de Gijón (Asturias) que desde 2021 acompaña a familias desplazadas por la guerra de Ucrania, migrantes y vecinos vulnerables: trámites, empleo y ayuda material.",
  },
  "/mision": {
    title: `Nuestra misión: acompañar a familias en Asturias | ${brand}`,
    description: "Desde 2021 INICIA Foundation acompaña en Gijón y Asturias a familias desplazadas por la guerra de Ucrania, personas migrantes y vecinos vulnerables: trámites, empleo y ayuda material.",
  },
  "/fines": {
    title: `Fines y objetivos de la asociación | ${brand}`,
    description: "Los 26 fines de Inicia Foundation: derechos humanos, igualdad, inclusión, empleo, economía social, medio ambiente, salud, cultura, IA responsable y cooperación.",
  },
  "/ideologia": {
    title: `Ideología, valores y principios | ${brand}`,
    description: "El ideario de Inicia Foundation: dignidad de cada vida, la palabra dada, la regla de oro, justicia igual para todas las personas y de la asistencia a la autonomía.",
  },
  "/proyectos": {
    title: `Proyectos sociales en Asturias | ${brand}`,
    description: "Conoce los proyectos sociales, comunitarios, rurales y de inclusión de INICIA Foundation en Asturias y España, con su estado declarado.",
  },
  "/alianzas": {
    title: `Alianzas y colaboraciones | ${brand}`,
    description: "Instituciones, entidades sociales, centros educativos y empresas con los que colabora INICIA Foundation en inclusión, formación y desarrollo comunitario.",
  },
  "/colaborar": {
    title: `Voluntariado, socios y colaboración | ${brand}`,
    description: "Información para colaborar con INICIA Foundation mediante voluntariado, participación, colaboración institucional y donaciones.",
  },
  "/contacto": {
    title: `Contacto | ${brand} · ONG Asturias`,
    description: "Contacta con INICIA Foundation en Gijón o por WhatsApp para orientación, colaboración o información sobre proyectos sociales.",
  },
  "/donar": {
    title: `Donar | ${brand} · Bizum y transferencia`,
    description: "Apoya a INICIA Foundation con Bizum, transferencia bancaria, material o alimentos. Cada aportación sostiene el acompañamiento a familias en Asturias.",
  },
  "/laboratorio": {
    title: `Laboratorio de empleo y formación en Asturias | ${brand}`,
    description: "Nuevos caminos hacia el empleo en Asturias: acompañamiento, competencias digitales y mentoría. Participa como alumno/a, mentor/a o empresa colaboradora.",
  },
  "/economia-social": {
    title: `Economía social y empresa de inserción en Asturias | ${brand}`,
    description: "Inicia Foundation prepara una cooperativa, una empresa de inserción y tiendas solidarias de segunda mano en Asturias. Súmate desde el principio.",
  },
  "/ideas": {
    title: `Tu idea cuenta | ${brand}`,
    description: "Propón un proyecto, una mejora o algo que echas en falta. Las mejores ideas para Inicia Foundation vienen de la comunidad.",
  },
  "/altavoz": {
    title: `Sé nuestro altavoz | ${brand}`,
    description: "Comparte Inicia Foundation con tu gente: cada mensaje puede acercar ayuda, formación o empleo a alguien en Asturias.",
  },
  "/cuenta": {
    title: `Tu cuenta Inicia: voluntariado y comunidad | ${brand}`,
    description: "Crea tu cuenta gratuita en Inicia Foundation: perfil de voluntariado, CV, áreas en las que quieres colaborar y control total de tus datos. Sin contraseñas.",
  },
  "/red": {
    title: `Red de organizaciones: súmate | ${brand}`,
    description: "Asociaciones, fundaciones y organizaciones que quieren ayudar a las personas: creemos una red abierta y transparente para llegar más lejos juntos. Súmate.",
  },
  "/redes": {
    title: `Síguenos en redes | ${brand}`,
    description: "Todas las redes oficiales de Inicia Foundation en un solo lugar: Instagram, Facebook, LinkedIn, YouTube, TikTok, X, Telegram, Threads y Bluesky.",
  },
  "/ucrania": {
    title: `Ucrania: protección temporal hasta 2028 | ${brand}`,
    description: "Información en español, inglés, ruso y ucraniano sobre la prórroga de la protección temporal hasta el 4 de marzo de 2028, la tarjeta TIE y dónde pedir ayuda.",
  },
  "/noticias": {
    title: `Noticias | ${brand}`,
    description: "Novedades de INICIA Foundation: actividades, proyectos, convocatorias y resultados.",
  },
  "/privacidad": {
    title: `Política de privacidad | ${brand}`,
    description: "Cómo trata INICIA Foundation los datos personales recogidos en su sitio web y cómo ejercer tus derechos.",
  },
  "/cookies": {
    title: `Política de cookies | ${brand}`,
    description: "Qué cookies y almacenamiento usa el sitio de INICIA Foundation y cómo configurarlos.",
  },
  "/aviso-legal": {
    title: `Aviso legal | ${brand}`,
    description: "Datos identificativos y condiciones de uso del sitio web de Inicia Foundation.",
  },
  "/convenios": {
    title: `Convenios y acuerdos de colaboración | ${brand}`,
    description: "Convenios de colaboración de INICIA Foundation con entidades, centros educativos y empresas: firma online y acuerdos vigentes.",
  },
  "/transparencia": {
    title: `Transparencia: cuentas, actividades y gobierno | ${brand}`,
    description: "Transparencia de INICIA Foundation: datos legales, órganos de gobierno, actividades, financiación y entidades contactadas.",
  },
  "/identidad": {
    title: `Identidad legal | ${brand}`,
    description: "Datos de identidad, registro y contacto de INICIA Foundation en Asturias.",
  },
};

export function getSiteMetadata(pathname: string, locale: Locale = "es"): SiteMetadata {
  if (pathname === "/admin" || pathname === "/login") {
    return { title: `CRM privado | ${brand}`, description: "Acceso administrativo restringido de INICIA Foundation.", robots: "noindex,nofollow,noarchive" };
  }
  if (pathname === "/404") {
    return { title: `Página no encontrada | ${brand}`, description: "La página que buscas no existe en el sitio de INICIA Foundation.", robots: "noindex,follow" };
  }
  if (pathname.startsWith("/solicitud/")) {
    return { title: `Socios y voluntariado | ${brand}`, description: "Solicitud de participación en INICIA Foundation sujeta a documentos jurídicos y consentimientos activados.", robots: "noindex,follow" };
  }
  if (pathname === MANIFESTO_ROUTE) {
    const c = manifestoCopy(locale);
    return { title: c.seoTitle, description: c.seoDescription, robots: "index,follow" };
  }
  if (pathname === "/ideologia/ensayos") {
    const m = { es: ["Ensayos e ideas | INICIA Foundation", "Ensayos de INICIA Foundation sobre sociedad, tecnología, inteligencia artificial y futuro: preguntas incómodas dichas sin rodeos."], en: ["Essays and ideas | INICIA Foundation", "Essays by INICIA Foundation on society, technology, artificial intelligence and the future: uncomfortable questions asked plainly."], ru: ["Эссе и идеи | INICIA Foundation", "Эссе INICIA Foundation об обществе, технологиях, искусственном интеллекте и будущем: неудобные вопросы, сказанные прямо."], uk: ["Есе та ідеї | INICIA Foundation", "Есе INICIA Foundation про суспільство, технології, штучний інтелект і майбутнє: незручні питання, сказані прямо."] }[essayLang(locale)];
    return { title: m[0], description: m[1], robots: "index,follow" };
  }
  if (pathname.startsWith("/ideologia/ensayos/")) {
    const essay = essayBySlug.get(pathname.slice("/ideologia/ensayos/".length));
    if (essay) { const c = essay.copy[essayLang(locale)]; return { title: c.seoTitle, description: c.seoDescription, robots: "index,follow" }; }
  }
  if (pathname.startsWith("/areas/")) {
    const area = areaBySlug.get(pathname.slice("/areas/".length));
    if (area) { const local = localizeArea(area, locale); return { title: local.seoTitle, description: local.seoDescription, robots: "index,follow" }; }
  }
  if (pathname.startsWith("/proyectos/")) {
    return { title: `Proyecto social | ${brand}`, description: "Información verificada sobre un proyecto de INICIA Foundation, su finalidad, territorio y estado declarado.", robots: "index,follow" };
  }
  if (publicPages[pathname]) return { ...publicPages[pathname], robots: "index,follow" };
  return { title: `${brand} | ${publicSuffix}`, description: "INICIA Foundation, ONG en Asturias dedicada a proyectos sociales, inclusión y desarrollo comunitario.", robots: "noindex,follow" };
}

/** Page title within Google's ~70-character display limit: "Name | brand" when it fits; otherwise the
 * name alone, cut at its first natural break (":" or " — ") or at a word boundary. */
export function fitTitle(name: string, max = 70): string {
  const full = `${name} | ${brand}`;
  if (full.length <= max) return full;
  if (name.length <= max) return name;
  const head = name.split(/:\s| — | - /)[0].trim();
  if (head.length >= 20 && head.length <= max) return head.length + brand.length + 3 <= max ? `${head} | ${brand}` : head;
  return name.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
}
