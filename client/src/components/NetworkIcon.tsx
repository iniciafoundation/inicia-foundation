import type { ComponentType, CSSProperties } from "react";
import { brandOf } from "@/lib/socialBrand";

type Generic = ComponentType<{ className?: string }>;

/** Round icon button for an official network. At rest: a plain line icon in the site's own style.
 *  On hover or keyboard focus: it lifts (the neighbours rise a little too, like a dock) and the network's
 *  phone-app icon appears: brand-coloured rounded square with the white emblem. Wrap the buttons in a ".dock" container. */
export function NetworkButton({ netKey, Icon, href, label, onClick, size = "lg", light = false }: {
  netKey: string; Icon: Generic; href: string; label: string; onClick?: () => void; size?: "lg" | "sm"; light?: boolean;
}) {
  const brand = brandOf(netKey);
  const box = size === "lg" ? "h-14 w-14" : "h-10 w-10";
  const glyph = size === "lg" ? "h-6 w-6" : "h-[18px] w-[18px]";
  return <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label} onClick={onClick} className={`dock-item group relative grid place-items-center ${box}`}>
    <span className={`absolute inset-0 grid place-items-center rounded-full border bg-[#0C1320] transition duration-200 group-hover:scale-75 group-hover:opacity-0 group-focus-visible:scale-75 group-focus-visible:opacity-0 ${light ? "border-white/35 text-white" : "border-[#D6B25E]/25 text-[#EEE7D7]"}`}>
      <Icon className={glyph} />
    </span>
    <span aria-hidden="true" style={{ background: brand?.bg ?? "#D6B25E" } as CSSProperties} className={`absolute inset-0 grid scale-75 justify-items-center overflow-hidden rounded-[24%] opacity-0 shadow-lg shadow-black/60 ring-1 ring-white/25 transition duration-200 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 ${brand?.bottom ? "items-end" : "items-center"}`}>
      {brand
        ? <svg viewBox="0 0 24 24" style={{ width: `${brand.size}%` }} className="h-auto"><path d={brand.path} fill={brand.fill} /></svg>
        : <Icon className={`${glyph} text-white`} />}
    </span>
    <span className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-black/70 px-1.5 py-0.5 text-[11px] font-semibold text-slate-100 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">{label}</span>
  </a>;
}
