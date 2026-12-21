import { useLocale, type Locale } from "@/lib/i18n";

/** New Year decoration. Switches itself off after the holidays (Reyes). */
const UNTIL = new Date("2027-01-07T00:00:00+01:00").getTime();
export const isFestive = () => Date.now() < UNTIL;
export const GREETING: Record<Locale, string> = { es: "¡Felices Fiestas!", en: "Happy Holidays!", ru: "С праздниками!", uk: "Зі святами!", ast: "¡Felices Fiestes!" };

const CSS = `
@keyframes fx-fall{from{transform:translate3d(0,-5vh,0)}to{transform:translate3d(30px,105vh,0)}}
@keyframes fx-glow{0%,100%{opacity:1;filter:brightness(1.3)}50%{opacity:.35;filter:brightness(.7)}}
.fx-flake{position:absolute;top:0;border-radius:50%;background:#fff;animation:fx-fall linear infinite}
.fx-bulb{width:9px;height:13px;border-radius:50% 50% 60% 60%;background:currentColor;box-shadow:0 0 12px 3px currentColor;animation:fx-glow 1.8s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.fx-flake{display:none}.fx-bulb{animation:none}}
`;
const COLORS = ["#F0D893", "#FF5A5F", "#3DDC97", "#5FA8E8"];

export function Snow({ count = 45 }: { count?: number }) {
  if (!isFestive()) return null;
  return <div aria-hidden className="pointer-events-none fixed inset-0 z-[75] overflow-hidden"><style>{CSS}</style>
    {Array.from({ length: count }, (_, i) => { const size = 2 + (i * 7) % 5; const time = 9 + (i * 13) % 11;
      return <span key={i} className="fx-flake" style={{ left: `${(i * 37) % 100}%`, width: size, height: size, opacity: 0.35 + (i % 4) * 0.15, animationDuration: `${time}s`, animationDelay: `-${(i * 29) % time}s` }} />; })}
  </div>;
}

export function Garland() {
  if (!isFestive()) return null;
  return <div aria-hidden className="pointer-events-none flex h-5 justify-between overflow-hidden border-t border-[#3a5a3a] px-2"><style>{CSS}</style>
    {Array.from({ length: 28 }, (_, i) => <span key={i} className={`fx-bulb shrink-0 ${i % 2 ? "mt-1" : ""} ${i > 13 ? "hidden sm:block" : ""}`} style={{ color: COLORS[i % 4], animationDelay: `${(i % 4) * 0.45}s` }} />)}
  </div>;
}

export function Greeting() {
  const [locale] = useLocale();
  if (!isFestive()) return null;
  return <p className="mb-4 font-serif text-3xl italic text-[#F0D893]">🎄 {GREETING[locale]} 🎁</p>;
}
