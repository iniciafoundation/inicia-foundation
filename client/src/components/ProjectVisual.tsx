import { BookOpen, Brain, Briefcase, Building2, Eye, Globe2, HandHelping, HeartHandshake, Home, Landmark, Laptop, Leaf, Lightbulb, Microscope, Network, Recycle, ScanSearch, Sparkles, Sprout, Star, Truck, Utensils, type LucideIcon } from "lucide-react";

type ProjectVisualProps = { category: string; status: string; slug?: string; large?: boolean };

// Project photos (WebP 480/960/1600) in client/public/assets/photos/projects/<slug>-<width>.webp. Each image is used once.
const PROJECT_PHOTOS = new Set(["acompanamiento-social-sociosanitario", "apoyo-alimentario", "banco-recursos-rurales", "before-harm-europe", "conecta-asturias", "coopastur-agrosocial", "derechos-movilizacion-ucrania", "inicia-automatizacion-digital", "inicia-civic-ai-commons", "inicia-educacion-oportunidad", "inicia-en-ruta", "inicia-global-justice", "inicia-real-life-lab", "inicia-world", "iniciativa-internacional-anticorrupcion", "integracion-humanitaria-familias", "laboratorio-emprendimiento-social", "laboratorio-innovacion-social", "nucleo", "orientacion-acompanamiento-administrativo", "patrimonio-comunidad-restauracion", "practicas-aprendizaje", "red-internacional-justicia-civica", "reutiliza-y-forma", "rural-futures", "voluntariado-participacion-ciudadana"]);
const projectAssets: Record<string, string> = {
  neara: "/assets/photos/earth-960.webp",
  "juventud-europea": "/assets/photos/bansko-taller-960.webp",
  // Projects added 15.12.2026: a photo where one fits the theme; the others get their own designed tile (below).
  "seil-empleo-nuevos-ingresos": "/assets/photos/team-960.webp",
  "eco-citizens-educacion-ambiental": "/assets/photos/seedling-960.webp",
  "rescate-alimentos": "/assets/photos/planting-960.webp",
  "reciclaje-residuos-construccion": "/assets/photos/energy-960.webp",
  "hub-social-humanitario-gijon": "/assets/photos/community-960.webp",
  "red-logistica-humanitaria": "/assets/photos/horizon-960.webp",
  "oportunidad-digital-jovenes": "/assets/photos/learning-960.webp",
  "alfabetizacion-inteligencia-artificial": "/assets/photos/bansko-ia-960.webp",
  "etica-ia-calidad-informacion": "/assets/photos/vision-960.webp",
  "cooperacion-desarrollo-sostenible": "/assets/photos/sea-logo-960.webp",
  "iniciativa-oportunidad-social": "/assets/photos/bansko-dinamica-960.webp",
};

/** Own icon and colours per project, so cards are not all alike (the icon says what the project does). */
const projectStyle: Record<string, { Icon: LucideIcon; tone?: string }> = {
  "seil-empleo-nuevos-ingresos": { Icon: Briefcase },
  "eco-citizens-educacion-ambiental": { Icon: Leaf },
  "rescate-alimentos": { Icon: Utensils },
  "reciclaje-residuos-construccion": { Icon: Recycle },
  "hub-social-humanitario-gijon": { Icon: Building2 },
  "red-logistica-humanitaria": { Icon: Truck },
  "oportunidad-digital-jovenes": { Icon: Laptop },
  "alfabetizacion-inteligencia-artificial": { Icon: Brain },
  "etica-ia-calidad-informacion": { Icon: ScanSearch },
  "tsmb-investigacion-social": { Icon: Microscope, tone: "from-[#0B1E3A] via-[#2B3F7A] to-[#7C6BC4]" },
  "integracion-comunidad-ucraniana": { Icon: HandHelping, tone: "from-[#0B3A8C] via-[#1F63C6] to-[#F2C230]" },
  "cooperacion-desarrollo-sostenible": { Icon: Globe2 },
  "la-ayuda-que-llega": { Icon: Eye, tone: "from-[#123B5E] via-[#2E78A8] to-[#E7C55A]" },
  "cultura-talento-valor-humano": { Icon: Star, tone: "from-[#5A2A0C] via-[#B5651D] to-[#F3D28A]" },
  "proteccion-habitacional": { Icon: Home, tone: "from-[#3A2F57] via-[#6A4C93] to-[#E8A9A0]" },
  "iniciativa-oportunidad-social": { Icon: Lightbulb },
};
const assetFor = (slug: string, large: boolean) => PROJECT_PHOTOS.has(slug) ? { src: `/assets/photos/projects/${slug}-${large ? 1600 : 960}.webp`, srcSet: `/assets/photos/projects/${slug}-480.webp 480w, /assets/photos/projects/${slug}-960.webp 960w, /assets/photos/projects/${slug}-1600.webp 1600w` } : projectAssets[slug] ? { src: projectAssets[slug], srcSet: undefined } : null;

const pickVisual = (category: string) => {
  const value = category.toLowerCase();
  if (value.includes("rural") || value.includes("ambiental") || value.includes("patrimonio")) return { Icon: Sprout, tone: "from-[#244d44] via-[#42766b] to-[#b8c891]" };
  if (value.includes("digital") || value.includes("inteligencia") || value.includes("innovación")) return { Icon: Network, tone: "from-[#173d63] via-[#286a91] to-[#8ec2cc]" };
  if (value.includes("educación") || value.includes("formación")) return { Icon: BookOpen, tone: "from-[#72523e] via-[#ad7b45] to-[#edcf91]" };
  if (value.includes("transparencia") || value.includes("derechos")) return { Icon: Landmark, tone: "from-[#3f315d] via-[#70539a] to-[#c7a4d9]" };
  if (value.includes("social") || value.includes("famil") || value.includes("comunidad")) return { Icon: HeartHandshake, tone: "from-[#7a433c] via-[#b66755] to-[#e6b08a]" };
  return { Icon: Sparkles, tone: "from-[#0B1E3A] via-[#315d80] to-[#94b9cf]" };
};

export function ProjectVisual({ category, status, slug = "", large = false }: ProjectVisualProps) {
  const base = pickVisual(category);
  const own = projectStyle[slug];
  const Icon = own?.Icon ?? base.Icon;
  const tone = own?.tone ?? base.tone;
  const asset = assetFor(slug, large);
  return <div aria-hidden="true" className={`relative overflow-hidden bg-gradient-to-br ${tone} ${large ? "min-h-64 rounded-3xl" : "min-h-40 rounded-t-3xl"}`}>{asset && <img src={asset.src} srcSet={asset.srcSet} sizes={large ? "(min-width: 1024px) 420px, 100vw" : "(min-width: 768px) 400px, 100vw"} alt="" loading={large ? "eager" : "lazy"} fetchPriority={large ? "high" : "auto"} decoding="async" className="absolute inset-0 h-full w-full object-cover" />}<div className={`absolute inset-0 ${asset ? "bg-[#0B1E3A]/35" : ""}`} /><div className="absolute -right-12 -top-14 h-48 w-48 rounded-full border border-white/25" /><div className="absolute -bottom-24 -left-12 h-48 w-48 rounded-full bg-white/10" /><div className="absolute inset-0 opacity-30 [background-image:linear-gradient(115deg,transparent_0%,transparent_44%,rgba(255,255,255,.7)_45%,transparent_46%),linear-gradient(rgba(255,255,255,.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.18)_1px,transparent_1px)] [background-size:100%_100%,24px_24px,24px_24px]" /><div className={`relative flex h-full flex-col justify-between p-6 ${large ? "min-h-64" : "min-h-40"}`}><span className="w-fit rounded-full border border-white/40 bg-[#0B1E3A]/35 px-3 py-1 text-[10px] font-bold uppercase tracking-[.16em] text-white">{status}</span><div className="flex items-end justify-between"><span className="font-serif text-xl text-white/90">INICIA</span><div className="rounded-2xl bg-white/15 p-3 text-white backdrop-blur-sm"><Icon className={large ? "h-12 w-12" : "h-8 w-8"} strokeWidth={1.4} /></div></div></div></div>;
}
