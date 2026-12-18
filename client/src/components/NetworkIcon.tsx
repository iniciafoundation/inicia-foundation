import type { ComponentType, CSSProperties } from "react";
import { brandOf } from "@/lib/socialBrand";

type Generic = ComponentType<{ className?: string }>;

/** Generic line icon at rest; on hover (parent must have the "group" class) it is replaced by the network's official emblem. */
export function NetworkIcon({ netKey, Icon, className = "h-4 w-4" }: { netKey: string; Icon: Generic; className?: string }) {
  const brand = brandOf(netKey);
  return <span className={`relative inline-grid shrink-0 place-items-center ${className}`} aria-hidden="true">
    <Icon className={`${className} col-start-1 row-start-1 transition duration-200 ${brand?.path ? "group-hover:scale-75 group-hover:opacity-0" : ""}`} />
    {brand?.path && <svg viewBox="0 0 24 24" fill="currentColor" className={`${className} col-start-1 row-start-1 scale-75 opacity-0 transition duration-200 group-hover:scale-100 group-hover:opacity-100`}><path d={brand.path} /></svg>}
  </span>;
}

/** CSS variables used by the hover colours (brand colour and the ink colour that stays readable on it). */
export const brandVars = (netKey: string): CSSProperties => {
  const b = brandOf(netKey);
  return { "--brand": b?.color ?? "#D6B25E", "--ink": b?.ink ?? "#120D05" } as CSSProperties;
};
