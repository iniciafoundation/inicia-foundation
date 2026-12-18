/* Official brand colours of the networks, so each follow button is recognisable at a glance.
 * Networks whose brand colour is black (X, Threads) use a light grey so they stay readable on the dark site. */
export const SOCIAL_BRAND: Record<string, string> = {
  social_facebook: "#1877F2",
  social_instagram: "#E4405F",
  social_linkedin: "#0A66C2",
  social_youtube: "#FF0000",
  social_tiktok: "#FE2C55",
  social_x: "#E7E9EA",
  social_telegram: "#26A5E4",
  social_whatsapp_canal: "#25D366",
  social_whatsapp_comunidad: "#25D366",
  social_threads: "#E7E9EA",
  social_bluesky: "#1185FE",
};
export const WHATSAPP_GREEN = "#25D366";
export const brandOf = (key: string): string => SOCIAL_BRAND[key] ?? "#D6B25E";
