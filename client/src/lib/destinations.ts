// Pages and sections the smart search of the assistant can take a visitor to.
import type { Locale } from "./i18n";

export type Destination = { label: Record<Locale, string>; keys: string; href?: string; action?: "theme" };

export const DESTINATIONS: Destination[] = [
  { label: { es: "Quiénes somos", en: "About us", ru: "О нас", uk: "Про нас", ast: "Quiénes somos" }, keys: "quienes somos nosotros asociacion historia about us who we are о нас кто мы про нас хто ми", href: "/#quienes-somos" },
  { label: { es: "Misión", en: "Mission", ru: "Миссия", uk: "Місія", ast: "Misión" }, keys: "mision objetivos vision mission goals миссия цели місія", href: "/mision" },
  { label: { es: "Ideología", en: "Ideology", ru: "Идеология", uk: "Ідеологія", ast: "Ideoloxía" }, keys: "ideologia valores principios ensayos ideology values principles идеология ценности принципы ідеологія цінності", href: "/ideologia" },
  { label: { es: "Manifiesto Humanity Forward", en: "Humanity Forward manifesto", ru: "Манифест Humanity Forward", uk: "Маніфест Humanity Forward", ast: "Manifiestu Humanity Forward" }, keys: "manifiesto humanity forward humanidad inteligencia artificial manifesto манифест человечество маніфест людство", href: "/humanity-forward" },
  { label: { es: "Proyectos", en: "Projects", ru: "Проекты", uk: "Проєкти", ast: "Proyeutos" }, keys: "proyectos programas iniciativas projects programmes initiatives проекты программы проєкти програми", href: "/proyectos" },
  { label: { es: "Laboratorio de empleo", en: "Employment lab", ru: "Лаборатория занятости", uk: "Лабораторія зайнятості", ast: "Llaboratoriu d'emplegu" }, keys: "laboratorio empleo trabajo empleabilidad seil lab job work laboratory лаборатория работа занятость лабораторія робота", href: "/laboratorio" },
  { label: { es: "Alianzas y socios", en: "Partners and alliances", ru: "Партнёры и альянсы", uk: "Партнери та альянси", ast: "Alianzes y socios" }, keys: "alianzas socios aliados convenios partners alliances партнеры партнёры альянсы партнери альянси", href: "/alianzas" },
  { label: { es: "Red de organizaciones", en: "Network of organisations", ru: "Сеть организаций", uk: "Мережа організацій", ast: "Rede d'organizaciones" }, keys: "red organizaciones entidades network organisations organizations сеть организации мережа організації", href: "/red" },
  { label: { es: "Tu idea", en: "Your idea", ru: "Ваша идея", uk: "Ваша ідея", ast: "La to idea" }, keys: "idea propuesta sugerencia proposal suggestion идея предложение пропозиція", href: "/ideas" },
  { label: { es: "Noticias", en: "News", ru: "Новости", uk: "Новини", ast: "Noticies" }, keys: "noticias novedades prensa news press новости новини", href: "/noticias" },
  { label: { es: "Transparencia", en: "Transparency", ru: "Прозрачность", uk: "Прозорість", ast: "Tresparencia" }, keys: "transparencia cuentas informes estatutos transparency reports accounts прозрачность отчеты отчёты прозорість звіти", href: "/transparencia" },
  { label: { es: "Ucrania", en: "Ukraine", ru: "Украина", uk: "Україна", ast: "Ucraína" }, keys: "ucrania ucranianas refugiados familias ukraine refugees украина беженцы україна біженці", href: "/ucrania" },
  { label: { es: "Mi cuenta", en: "My account", ru: "Мой аккаунт", uk: "Мій акаунт", ast: "La mio cuenta" }, keys: "cuenta entrar acceso registro login account sign in вход аккаунт акаунт увійти", href: "/cuenta" },
  { label: { es: "Contacto", en: "Contact", ru: "Контакты", uk: "Контакти", ast: "Contactu" }, keys: "contacto escribir telefono correo whatsapp contact write email контакты написать контакти", href: "/contacto" },
  { label: { es: "Donar", en: "Donate", ru: "Пожертвовать", uk: "Пожертвувати", ast: "Donar" }, keys: "donar donacion apoyo bizum transferencia donate donation support пожертвовать донат пожертвування", href: "/donar" },
  { label: { es: "Cambiar tema claro / oscuro", en: "Switch light / dark theme", ru: "Светлая / тёмная тема", uk: "Світла / темна тема", ast: "Camudar tema claru / escuru" }, keys: "tema claro oscuro modo noche dia theme light dark mode night тема светлая светлый темная тёмная темный світла темна", action: "theme" },
];

/** Lower case, without accents and punctuation, so "Dónación" matches "donacion". */
export const normalize = (value: string) => value.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’'`ʼ]/g, "").replace(/[.,;:!?¿¡()«»"“”/\\-]/g, " ");

/** Words of a query that are long enough to search with. */
export const queryWords = (query: string) => normalize(query).split(/\s+/).filter(w => w.length >= 3);

const stem = (word: string) => word.slice(0, Math.max(4, word.length - 2));

/** Best pages for a query (prefix match, accent-insensitive); the label counts double. */
export function findDestinations(query: string, locale: Locale, list: Destination[] = DESTINATIONS, limit = 4): Destination[] {
  const words = queryWords(query);
  if (!words.length) return [];
  return list
    .map(item => {
      const label = normalize(item.label[locale]).split(/\s+/);
      const keys = normalize(item.keys).split(/\s+/);
      const score = words.reduce((sum, w) => sum + (label.some(h => h.startsWith(stem(w))) ? 2 : keys.some(h => h.startsWith(stem(w))) ? 1 : 0), 0);
      return { item, score };
    })
    .filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, limit).map(x => x.item);
}
