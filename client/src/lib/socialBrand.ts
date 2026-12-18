import { siBluesky, siFacebook, siInstagram, siTelegram, siThreads, siTiktok, siWhatsapp, siX, siYoutube } from "simple-icons";

/* Official emblem and colour of each network. They only appear on hover: at rest the buttons keep the site's own look.
 * LinkedIn's emblem is not in the icon set, so it keeps the generic icon and only takes the brand colour. */
export type Brand = { color: string; ink: string; path?: string; bg: string };

export const SOCIAL_BRAND: Record<string, Brand> = {
  social_facebook: { color: "#1877F2", ink: "#FFFFFF", bg: "#1877F2", path: siFacebook.path },
  social_instagram: { color: "#E4405F", ink: "#FFFFFF", bg: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)", path: siInstagram.path },
  social_linkedin: { color: "#0A66C2", ink: "#FFFFFF", bg: "#0A66C2" },
  social_youtube: { color: "#FF0000", ink: "#FFFFFF", bg: "#FF0000", path: siYoutube.path },
  social_tiktok: { color: "#FE2C55", ink: "#FFFFFF", bg: "#010101", path: siTiktok.path },
  social_x: { color: "#F1F3F4", ink: "#000000", bg: "#000000", path: siX.path },
  social_telegram: { color: "#26A5E4", ink: "#FFFFFF", bg: "linear-gradient(180deg, #37AEE2 0%, #1E96C8 100%)", path: siTelegram.path },
  social_whatsapp_canal: { color: "#25D366", ink: "#06210F", bg: "#25D366", path: siWhatsapp.path },
  social_whatsapp_comunidad: { color: "#25D366", ink: "#06210F", bg: "#25D366", path: siWhatsapp.path },
  social_threads: { color: "#F1F3F4", ink: "#000000", bg: "#000000", path: siThreads.path },
  social_bluesky: { color: "#1185FE", ink: "#FFFFFF", bg: "#1185FE", path: siBluesky.path },
};
export const brandOf = (key: string): Brand | undefined => SOCIAL_BRAND[key];
