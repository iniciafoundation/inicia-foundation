import { siBluesky, siInstagram, siThreads, siTiktok, siWhatsapp, siX, siYoutube } from "simple-icons";

/* The phone-app icon of each network, shown when the visitor hovers its button: background, emblem colour and
 * how much of the tile the emblem fills (as in the real app icons). */
export type Brand = {
  bg: string;       // tile background (colour or gradient)
  path: string;     // emblem, 24x24 viewBox
  fill: string;     // emblem colour
  size: number;     // emblem width, % of the tile
  bottom?: boolean; // emblem sits on the bottom edge (Facebook's "f")
};

const LINKEDIN_IN = "M4.98 3.5a2.5 2.5 0 1 1-.001 5.001A2.5 2.5 0 0 1 4.98 3.5zM3 9.75h4v11H3v-11zm6.5 0h3.8v1.6h.05c.53-1 1.84-2.05 3.8-2.05 4.06 0 4.8 2.67 4.8 6.14v5.31h-4v-4.7c0-1.12-.02-2.56-1.56-2.56-1.56 0-1.8 1.22-1.8 2.48v4.78h-4v-11z";
const FACEBOOK_F = "M13.4 24V13.2h3.7l.6-4.3h-4.3V6.3c0-1.2.4-2.1 2.2-2.1h2.2V.4C17.4.3 16.1.2 14.6.2c-3.2 0-5.4 2-5.4 5.5v3.2H5.6v4.3h3.6V24h4.2z";
// Telegram: only the paper plane (the app icon has no disc).
const TELEGRAM = "M16.906 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z";

export const SOCIAL_BRAND: Record<string, Brand> = {
  social_facebook: { bg: "#1877F2", path: FACEBOOK_F, fill: "#fff", size: 66, bottom: true },
  social_instagram: { bg: "linear-gradient(45deg, #FEDA75 0%, #FA7E1E 26%, #D62976 52%, #962FBF 76%, #4F5BD5 100%)", path: siInstagram.path, fill: "#fff", size: 66 },
  social_linkedin: { bg: "#0A66C2", path: LINKEDIN_IN, fill: "#fff", size: 62 },
  social_youtube: { bg: "#FFFFFF", path: siYoutube.path, fill: "#FF0000", size: 74 },
  social_tiktok: { bg: "#010101", path: siTiktok.path, fill: "#fff", size: 54 },
  social_x: { bg: "#000000", path: siX.path, fill: "#fff", size: 52 },
  social_telegram: { bg: "linear-gradient(180deg, #2AABEE 0%, #229ED9 100%)", path: TELEGRAM, fill: "#fff", size: 108 },
  social_whatsapp_canal: { bg: "#25D366", path: siWhatsapp.path, fill: "#fff", size: 68 },
  social_whatsapp_comunidad: { bg: "#25D366", path: siWhatsapp.path, fill: "#fff", size: 68 },
  social_threads: { bg: "#000000", path: siThreads.path, fill: "#fff", size: 56 },
  social_bluesky: { bg: "#1185FE", path: siBluesky.path, fill: "#fff", size: 64 },
};
export const brandOf = (key: string): Brand | undefined => SOCIAL_BRAND[key];
