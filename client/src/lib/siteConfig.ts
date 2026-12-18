/**
 * Central settings for the public site. Edit here, then publish.
 *
 * SHEETS_ENDPOINT: URL of the Google Apps Script web app (see apps-script/README.md).
 *   While it is empty, forms fall back to the previous Formspree inbox and the
 *   news / fundraising blocks stay hidden.
 */
export const SHEETS_ENDPOINT = "https://script.google.com/macros/s/AKfycby8-zwlvbK6Zv56Bqh-oWsL9DFCNMc0xCVoHJBG8oTBzjs1Q5FBLBc0N5Bv5JjbLWls/exec";

/** Previous contact inbox, used only as a fallback while SHEETS_ENDPOINT is empty. */

export const CONTACT = {
  phone: "+34 624 865 051",
  phoneHref: "tel:+34624865051",
  whatsapp: "https://wa.me/34624865051",
  email: "info@iniciafoundation.org",
  requestsEmail: "direccion@iniciafoundation.org",
};

/** Donation details. Leave a value empty ("") to show "coming soon" for that method. */
/** Membership plans shown on the site. Change amounts here (one republish) — see the "socio" step of the form. */
export const MEMBERSHIP = { fullAmount: 100, fullPeriod: "mensual" as const, reducedAmount: 10, companyMin: 50, minAmount: 5, flexibleAmounts: [5, 10, 25, 30, 50, 100] };

/** One-off donation quick amounts. Amounts up to SMALL_MAX are offered only by Bizum or bank transfer (card fees). */
export const QUICK_AMOUNTS = [1, 2, 5, 10, 25, 30, 50, 100];
export const SMALL_MAX = 5;

/** Places where INICIA works; people choose the nearest one in the forms. */
export const ZONES = ["gijon", "aviles", "oviedo", "madrid", "barcelona", "valencia", "online"] as const;

export const DONATION = {
  holder: "Asociación Inicia Foundation",
  iban: "ES50 3007 0100 1421 5938 1827",
  bic: "",
  bank: "Caja Rural de Gijón",
  bizumCode: "15251",
  /** Optional card / international payment link (e.g. Stripe Payment Link). */
  cardLink: "",
  /** Optional Teaming group link for 1 €/month micro-donations. */
  teamingLink: "",
};

/** Reserved places for every bank account INICIA has or plans. An account appears on /donar only when its IBAN
 * is set — here (main account) or in the "Ajustes" tab of the Google Sheet: banco_<key>_iban, optional banco_<key>_bic
 * and banco_<key>_nombre. No republish needed to switch an account on or off. */
export const BANK_ACCOUNTS = [
  { key: "caja_rural", name: "Caja Rural de Gijón", iban: DONATION.iban, bic: DONATION.bic },
  { key: "caja_rural_proyectos", name: "Caja Rural de Gijón · proyectos", iban: "", bic: "" },
  { key: "triodos", name: "Triodos Bank", iban: "", bic: "" },
  { key: "fiare", name: "Fiare Banca Etica", iban: "", bic: "" },
  { key: "ibercaja", name: "Ibercaja", iban: "", bic: "" },
  { key: "revolut", name: "Revolut Business", iban: "", bic: "" },
  { key: "qonto", name: "Qonto", iban: "", bic: "" },
  { key: "wise", name: "Wise", iban: "", bic: "" },
] as const;

/** Social networks with a reserved place on the site. A network appears only when it has a link
 * (here or in the "Ajustes" tab of the Google Sheet), so there are never empty icons. */
export const SOCIAL_NETWORKS = [
  { key: "social_facebook", label: "Facebook" },
  { key: "social_instagram", label: "Instagram" },
  { key: "social_linkedin", label: "LinkedIn" },
  { key: "social_youtube", label: "YouTube" },
  { key: "social_tiktok", label: "TikTok" },
  { key: "social_x", label: "X" },
  { key: "social_telegram", label: "Telegram" },
  { key: "social_whatsapp_canal", label: "WhatsApp (canal)" },
  { key: "social_whatsapp_comunidad", label: "WhatsApp (comunidad)" },
  { key: "social_threads", label: "Threads" },
  { key: "social_bluesky", label: "Bluesky" },
] as const;

/** Defaults used until the Google Sheet is connected. The sheet always wins. */
export const DEFAULT_SETTINGS: Record<string, string> = {
  social_facebook: "https://www.facebook.com/iniciafoundation/",
  social_instagram: "https://www.instagram.com/inicia_found",
  social_linkedin: "https://www.linkedin.com/company/iniciafoundation",
  social_youtube: "https://www.youtube.com/@IniciaFoundation",
  social_whatsapp_canal: "https://whatsapp.com/channel/0029Vb9X7hgJP210G7xdy02r",
  /** WhatsApp community «IF»: general announcements. Not shown on forms; each form has its own space (CommunityInvite). */
  whatsapp_comunidad_invitacion: "https://chat.whatsapp.com/FSywocpGp400svrQFtCrbu",
  pago_bizum_codigo: DONATION.bizumCode,
  pago_tarjeta_enlace: DONATION.cardLink,
  pago_teaming_enlace: DONATION.teamingLink,
};
