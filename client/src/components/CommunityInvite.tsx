import { Users } from "lucide-react";
import { useSettings } from "@/lib/content";
import { type Locale, useT } from "@/lib/i18n";
import { track } from "@/lib/analytics";

/* Invitation to the WhatsApp community «IF». Shown only after a volunteer, member or
 * participant form has been sent, never in public places (footer, home, contact):
 * the community is the volunteers' common space, so the link is not published openly.
 * The link lives in setting "whatsapp_comunidad_invitacion" (default in siteConfig,
 * the "Ajustes" tab of the Google Sheet wins). Empty link = the block is hidden. */

const copy: Record<Locale, { eyebrow: string; title: string; text: string; cta: string; privacy: string }> = {
  es: { eyebrow: "Comunidad Inicia", title: "Únete a nuestra comunidad de WhatsApp", text: "Es el espacio común de las personas voluntarias y participantes de Inicia: avisos, grupos por ciudad y por área. Entras cuando quieras y sales con un toque.", cta: "Unirme a la comunidad", privacy: "En los avisos generales tu número solo lo ven los administradores; en los grupos a los que te unas lo ven también sus miembros." },
  en: { eyebrow: "Inicia community", title: "Join our WhatsApp community", text: "It is the common space for Inicia volunteers and participants: announcements and groups by city and by area. Join whenever you like and leave with one tap.", cta: "Join the community", privacy: "In general announcements only the admins can see your number; in the groups you join, their members can see it too." },
  ru: { eyebrow: "Сообщество Inicia", title: "Вступайте в наше сообщество в WhatsApp", text: "Это общее пространство волонтёров и участников Inicia: объявления, группы по городам и направлениям. Вступить можно в любой момент, выйти — одним нажатием.", cta: "Вступить в сообщество", privacy: "В общих объявлениях ваш номер видят только администраторы; в группах, в которые вы вступите, его видят и их участники." },
  uk: { eyebrow: "Спільнота Inicia", title: "Приєднуйтеся до нашої спільноти у WhatsApp", text: "Це спільний простір волонтерів і учасників Inicia: оголошення, групи за містами та напрямами. Приєднатися можна будь-коли, вийти — одним натисканням.", cta: "Приєднатися до спільноти", privacy: "У загальних оголошеннях ваш номер бачать лише адміністратори; у групах, до яких ви приєднаєтеся, його бачать і їхні учасники." },
  ast: { eyebrow: "Comunidá Inicia", title: "Xúnite a la nuestra comunidá de WhatsApp", text: "Ye l'espaciu común de les persones voluntaries y participantes d'Inicia: avisos, grupos por ciudá y por área. Entres cuando quieras y sales con un toque.", cta: "Xunime a la comunidá", privacy: "Nos avisos xenerales el to númberu namái lu ven los alministradores; nos grupos a los que te xunas venlu tamién los sos miembros." },
};

export function CommunityInvite({ source }: { source: string }) {
  const t = useT(copy);
  const { communityInvite } = useSettings();
  if (!communityInvite) return null;
  return <section aria-label={t.title} className="mx-auto mt-8 max-w-md rounded-2xl border border-[#25D366]/40 bg-[#060A12] p-5 text-left">
    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#D6B25E]"><Users className="h-4 w-4" />{t.eyebrow}</p>
    <h2 className="mt-2 font-serif text-2xl text-[#EEE7D7]">{t.title}</h2>
    <p className="mt-2 text-sm leading-6 text-slate-300">{t.text}</p>
    <a href={communityInvite} target="_blank" rel="noreferrer" onClick={() => track("community_join_click", { source })} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#25D366] px-5 py-2 text-sm font-bold text-[#06210F] transition hover:brightness-110"><Users className="h-4 w-4" />{t.cta}</a>
    <p className="mt-3 text-xs leading-5 text-slate-400">{t.privacy}</p>
  </section>;
}
