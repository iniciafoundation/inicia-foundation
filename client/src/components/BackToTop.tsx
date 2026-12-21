import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { contentLocale, useLocale } from "@/lib/i18n";
import { showsMobileBar } from "./MobileActionBar";

const label = { es: "Volver arriba", en: "Back to top", ru: "Наверх", uk: "Нагору" } as const;

/** Round "back to top" button. Appears once the visitor has scrolled down more than one screen;
 *  sits just above the «Pregúntanos» assistant button so the two never overlap. */
export function BackToTop() {
  const [location] = useLocation();
  const [locale] = useLocale();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const text = label[contentLocale(locale)];
  const bottom = showsMobileBar(location) ? "bottom-36" : "bottom-20";
  return <button type="button" aria-label={text} title={text}
    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    className={`fixed right-4 z-40 ${bottom} lg:bottom-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#D6B25E]/60 bg-[#08101E]/90 text-[#F0D893] shadow-lg backdrop-blur transition-opacity duration-300 hover:bg-[#D6B25E] hover:text-[#120D05] ${show ? "opacity-100" : "pointer-events-none opacity-0"}`}>
    <ArrowUp className="h-5 w-5" />
  </button>;
}
