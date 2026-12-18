import { siBluesky, siFacebook, siInstagram, siTelegram, siThreads, siTiktok, siWhatsapp, siX, siYoutube } from "simple-icons";

/* Official emblem and colour of each network. They only appear on hover: at rest the buttons keep the site's own look.
 * LinkedIn's emblem is not in the icon set, so it keeps the generic icon and only takes the brand colour. */
export type Brand = { color: string; ink: string; path?: string };

export const SOCIAL_BRAND: Record<string, Brand> = {
  social_facebook: { color: "#1877F2", ink: "#FFFFFF", path: siFacebook.path },
  social_instagram: { color: "#E4405F", ink: "#FFFFFF", path: siInstagram.path },
  social_linkedin: { color: "#0A66C2", ink: "#FFFFFF" },
  social_youtube: { color: "#FF0000", ink: "#FFFFFF", path: siYoutube.path },
  social_tiktok: { color: "#FE2C55", ink: "#FFFFFF", path: siTiktok.path },
  social_x: { color: "#F1F3F4", ink: "#000000", path: siX.path },
  social_telegram: { color: "#26A5E4", ink: "#FFFFFF", path: siTelegram.path },
  social_whatsapp_canal: { color: "#25D366", ink: "#06210F", path: siWhatsapp.path },
  social_whatsapp_comunidad: { color: "#25D366", ink: "#06210F", path: siWhatsapp.path },
  social_threads: { color: "#F1F3F4", ink: "#000000", path: siThreads.path },
  social_bluesky: { color: "#1185FE", ink: "#FFFFFF", path: siBluesky.path },
};
export const brandOf = (key: string): Brand | undefined => SOCIAL_BRAND[key];
