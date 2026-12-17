import { Handshake, HandHeart, HeartHandshake, UsersRound } from "lucide-react";
import { Link, useLocation } from "wouter";
import { type Locale, useT } from "@/lib/i18n";

const copy: Record<Locale, { donate: string; donateProject: string; member: string; volunteer: string; label: string; network: string; networkShort: string }> = {
  es: { donate: "Donar", donateProject: "Donar al proyecto", member: "Hazte socio/a", volunteer: "Voluntariado", label: "Apoya a Inicia", network: "Red de organizaciones", networkShort: "Entidades" },
  en: { donate: "Donate", donateProject: "Donate to this project", member: "Become a member", volunteer: "Volunteer", label: "Support Inicia", network: "Network of organisations", networkShort: "Organisations" },
  ru: { donate: "Пожертвовать", donateProject: "На этот проект", member: "Стать членом", volunteer: "Волонтёрство", label: "Поддержать Inicia", network: "Сеть организаций", networkShort: "Организации" },
  uk: { donate: "Пожертвувати", donateProject: "На цей проєкт", member: "Стати членом", volunteer: "Волонтерство", label: "Підтримати Inicia", network: "Мережа організацій", networkShort: "Організації" },
  ast: { donate: "Donar", donateProject: "Donar al proyeutu", member: "Faite sociu/a", volunteer: "Voluntariáu", label: "Sofita a Inicia", network: "Rede d'organizaciones", networkShort: "Entidaes" },
};

/** Pages where the page itself is the form: the bar would only repeat it. */
export const showsMobileBar = (location: string) => !["/donar", "/contacto", "/admin", "/login"].some(prefix => location.startsWith(prefix));

const projectSlug = (location: string) => location.match(/^\/proyectos\/([a-z0-9-]+)\/?$/)?.[1];

/** Always-visible actions on every screen: a bottom bar on phones and tablets, a compact panel on computers. */
export function MobileActionBar() {
  const t = useT(copy);
  const [location] = useLocation();
  if (!showsMobileBar(location)) return null;
  const slug = projectSlug(location);
  const donateHref = slug ? `/donar?proyecto=${slug}` : "/donar";
  const links = [
    { href: donateHref, label: slug ? t.donateProject : t.donate, short: t.donate, Icon: HeartHandshake, main: true },
    { href: "/contacto?tipo=donar&modo=socio", label: t.member, short: t.member, Icon: UsersRound, main: false },
    { href: "/contacto?tipo=voluntariado", label: t.volunteer, short: t.volunteer, Icon: HandHeart, main: false },
    { href: "/red", label: t.network, short: t.networkShort, Icon: Handshake, main: false },
  ];
  const cls = (main: boolean) => main ? "bg-[#D6B25E] text-[#120D05] hover:bg-[#F0D893]" : "border border-[#D6B25E]/60 text-[#F0D893] hover:bg-[#D6B25E]/10";
  return <>
    <div aria-hidden className="h-20 lg:hidden" />
    <nav aria-label={t.label} className="fixed inset-x-0 bottom-0 z-30 border-t border-[#D6B25E]/25 bg-[#060A12]/95 px-2 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] pt-2 backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-xl gap-1">{links.map(({ href, short, Icon, main }) => <Link key={href} href={href} className={`flex min-h-12 min-w-0 flex-1 items-center justify-center gap-1 rounded-full px-1 text-[11.5px] font-bold leading-tight sm:gap-1.5 sm:px-2 sm:text-[13px] ${cls(main)}`}><Icon className="hidden h-4 w-4 shrink-0 min-[400px]:block" /><span className="truncate">{short}</span></Link>)}</div>
    </nav>
    <nav aria-label={t.label} className="fixed bottom-3 left-1.5 z-30 hidden flex-col gap-1 rounded-full border border-[#D6B25E]/30 bg-[#060A12]/90 p-1 shadow-xl backdrop-blur lg:flex">
      {links.map(({ href, label, Icon, main }) => <div key={href} className="group relative">
        <Link href={href} aria-label={label} className={`flex h-10 w-10 items-center justify-center rounded-full transition ${cls(main)}`}><Icon className="h-[18px] w-[18px]" /></Link>
        {/* Full name slides out to the right on hover or keyboard focus, so the closed panel stays a thin icon strip. */}
        <span aria-hidden className="pointer-events-none absolute left-full top-1/2 ml-2 -translate-x-1 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#D6B25E] px-4 py-2 text-sm font-bold text-[#120D05] opacity-0 shadow-xl transition duration-150 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100">{label}</span>
      </div>)}
    </nav>
  </>;
}
