import { AtSign, Cloud, Facebook, Instagram, Linkedin, MessageCircle, Music2, Send, Twitter, Youtube, Users } from "lucide-react";
import { useSettings } from "@/lib/content";
import { NetworkButton } from "@/components/NetworkIcon";

const ICONS: Record<string, typeof Facebook> = {
  social_facebook: Facebook, social_instagram: Instagram, social_linkedin: Linkedin, social_youtube: Youtube,
  social_tiktok: Music2, social_x: Twitter, social_telegram: Send, social_whatsapp_canal: MessageCircle, social_whatsapp_comunidad: Users,
  social_threads: AtSign, social_bluesky: Cloud,
};

/** Official profiles. Networks without a link (siteConfig or sheet "Ajustes") are not shown. */
export function SocialLinks({ light = false }: { light?: boolean }) {
  const { social } = useSettings();
  return <div className="dock flex flex-wrap items-end gap-3 pt-2" aria-label="Redes sociales oficiales de INICIA Foundation">
    {social.map(({ key, label, href }) => <NetworkButton key={key} netKey={key} Icon={ICONS[key] ?? AtSign} href={href} label={label} size="sm" light={light} />)}
  </div>;
}
