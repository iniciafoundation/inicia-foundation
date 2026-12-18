import { AtSign, Cloud, Facebook, Instagram, Linkedin, MessageCircle, Music2, Send, Twitter, Users, Youtube } from "lucide-react";
import { useSettings } from "@/lib/content";
import { type Locale, useT } from "@/lib/i18n";
import { track } from "@/lib/analytics";
import { brandOf } from "@/lib/socialBrand";

/* "Síguenos" block: one big button per official network, so each follow takes one tap.
 * No network lets a website follow on the visitor's behalf, so this is the shortest path.
 * Plain links only: no third-party scripts or cookies load until the visitor taps. */

const ICONS: Record<string, typeof Facebook> = {
  social_facebook: Facebook, social_instagram: Instagram, social_linkedin: Linkedin, social_youtube: Youtube,
  social_tiktok: Music2, social_x: Twitter, social_telegram: Send, social_whatsapp_canal: MessageCircle, social_whatsapp_comunidad: Users,
  social_threads: AtSign, social_bluesky: Cloud,
};

const copy: Record<Locale, { eyebrow: string; title: string; text: string; hint: string }> = {
  es: { eyebrow: "Síguenos", title: "Sigue a Inicia en tus redes", text: "Así te enterarás de actividades, convocatorias y novedades. Un toque en cada red que uses.", hint: "Se abre la app o la web de cada red." },
  en: { eyebrow: "Follow us", title: "Follow Inicia on your networks", text: "Hear first about activities, calls and news. One tap on each network you use.", hint: "Each network opens in its app or website." },
  ru: { eyebrow: "Подписывайтесь", title: "Подпишитесь на Inicia в своих соцсетях", text: "Так вы узнаете об активностях, конкурсах и новостях. Одно нажатие в каждой сети, которой вы пользуетесь.", hint: "Каждая сеть откроется в приложении или на сайте." },
  uk: { eyebrow: "Підписуйтеся", title: "Підпишіться на Inicia у своїх соцмережах", text: "Так ви дізнаєтеся про активності, конкурси й новини. Одне натискання в кожній мережі, якою ви користуєтеся.", hint: "Кожна мережа відкриється в застосунку чи на сайті." },
  ast: { eyebrow: "Síguinos", title: "Sigui a Inicia nes tos redes", text: "Asina vas enterate d'actividaes, convocatories y novedaes. Un toque en cada rede qu'uses.", hint: "Ábrese l'app o la web de cada rede." },
};

export function FollowUs({ source, compact = false }: { source: string; compact?: boolean }) {
  const t = useT(copy);
  const { social } = useSettings();
  if (!social.length) return null;
  return <section aria-label={t.title} className={`mx-auto rounded-2xl border border-[#D6B25E]/30 bg-[#060A12] text-left ${compact ? "mt-8 max-w-md p-5" : "max-w-5xl p-6 sm:p-9"}`}>
    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#D6B25E]"><Users className="h-4 w-4" />{t.eyebrow}</p>
    <h2 className={`mt-2 font-serif text-[#EEE7D7] ${compact ? "text-2xl" : "text-3xl md:text-4xl"}`}>{t.title}</h2>
    <p className="mt-2 text-sm leading-6 text-slate-300">{t.text}</p>
    <div className={`mt-5 grid gap-2 ${compact ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"}`}>
      {social.map(({ key, label, href }) => { const Icon = ICONS[key] ?? AtSign; return <a key={key} href={href} target="_blank" rel="noreferrer" onClick={() => track("follow_click", { network: label, source })} style={{ "--brand": brandOf(key) } as React.CSSProperties} className="group flex min-h-11 items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--brand)_55%,transparent)] bg-[color-mix(in_srgb,var(--brand)_14%,#0C1320)] px-4 py-2 text-sm font-bold text-[#EEE7D7] transition hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-[#0B0F18]"><Icon className="h-4 w-4 shrink-0 text-[var(--brand)] transition group-hover:text-[#0B0F18]" />{label}</a>; })}
    </div>
    <p className="mt-3 text-xs text-slate-400">{t.hint}</p>
  </section>;
}
