import { AtSign, Cloud, Facebook, Instagram, Linkedin, MessageCircle, Music2, Send, Twitter, Youtube, Users } from "lucide-react";
import { useSettings } from "@/lib/content";
import { NetworkIcon, brandVars } from "@/components/NetworkIcon";

const ICONS: Record<string, typeof Facebook> = {
  social_facebook: Facebook, social_instagram: Instagram, social_linkedin: Linkedin, social_youtube: Youtube,
  social_tiktok: Music2, social_x: Twitter, social_telegram: Send, social_whatsapp_canal: MessageCircle, social_whatsapp_comunidad: Users,
  social_threads: AtSign, social_bluesky: Cloud,
};

/** Official profiles. Networks without a link (siteConfig or sheet "Ajustes") are not shown. */
export function SocialLinks({ light = false }: { light?: boolean }) {
  const { social } = useSettings();
  return <div className="flex flex-wrap items-center gap-3" aria-label="Redes sociales oficiales de INICIA Foundation">
    {social.map(({ key, label, href }) => { const Icon = ICONS[key] ?? AtSign; return <a key={key} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label} style={brandVars(key)} className={`group grid h-10 w-10 place-items-center rounded-full border transition duration-200 hover:-translate-y-1 hover:border-[var(--brand)] hover:text-[var(--brand)] hover:shadow-lg hover:shadow-black/40 focus-visible:text-[var(--brand)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${light ? "border-white/35 text-white" : "border-[#D6B25E]/20 text-[#EEE7D7]"}`}><NetworkIcon netKey={key} Icon={Icon} /></a>; })}
  </div>;
}
