import { useEffect, useRef, useState } from "react";
import { stripLocale, useLocale, type Locale } from "@/lib/i18n";

/** Gold ripples on the empty background + confetti and «¡Gracias!» when someone goes to donate or copies the IBAN.
 *  One canvas for both; it only animates while something is on screen and does nothing for visitors who asked for less motion. */

const THANKS: Record<Locale, string> = { es: "¡Gracias!", en: "Thank you!", ru: "Спасибо!", uk: "Дякуємо!", ast: "¡Gracies!" };
const COLORS = ["#D6B25E", "#F0D893", "#EEE7D7", "#6AA8FF", "#FF8AA8"];
/** Anything a visitor reads or presses is left alone: ripples only run over empty background. */
const NOT_BACKGROUND = "a,button,input,textarea,select,label,summary,[role=button],[role=link],[role=dialog],h1,h2,h3,h4,h5,h6,p,li,img,svg,video,nav,header,footer,form,[class*=rounded]";

/** Any part of the site can ask for the celebration: window.dispatchEvent(new CustomEvent("inicia:gracias", { detail: { x, y } })). */
export const GRACIAS_EVENT = "inicia:gracias";

type Ripple = { x: number; y: number; t: number };
type Piece = { x: number; y: number; vx: number; vy: number; r: number; vr: number; c: string; w: number; l: number };

const hasOwnText = (el: Element) => Array.from(el.childNodes).some(n => n.nodeType === 3 && (n.textContent ?? "").trim());

export function SiteEffects() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [locale] = useLocale();
  const [thanks, setThanks] = useState(false);

  useEffect(() => {
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let ripples: Ripple[] = [];
    let pieces: Piece[] = [];
    let frame = 0;
    let w = 0;
    let h = 0;
    let timer: number | undefined;

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth; h = window.innerHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ripples = ripples.filter(r => r.t < 1);
      for (const r of ripples) {
        r.t += 0.011;
        for (let k = 0; k < 4; k++) {
          const t = r.t - k * 0.07;
          if (t <= 0) continue;
          ctx.strokeStyle = `rgba(214,178,94,${((1 - t) * 0.75) / (k + 1)})`;
          ctx.lineWidth = 3 - k * 0.6;
          ctx.beginPath(); ctx.arc(r.x, r.y, t * 320, 0, Math.PI * 2); ctx.stroke();
        }
      }
      pieces = pieces.filter(p => p.l > 0 && p.y < h + 20);
      for (const p of pieces) {
        p.vy += 0.32; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.l -= 0.0045;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.globalAlpha = Math.min(1, p.l * 2);
        ctx.fillRect(-p.w / 2, -p.w / 4, p.w, p.w / 2); ctx.restore();
      }
      frame = ripples.length || pieces.length ? requestAnimationFrame(draw) : 0;
      if (!frame) ctx.clearRect(0, 0, w, h);
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(draw); };

    const onPointerDown = (e: PointerEvent) => {
      if (calm.matches || e.button > 0) return;
      const el = e.target;
      if (!(el instanceof Element) || el.closest(NOT_BACKGROUND) || hasOwnText(el)) return;
      if (ripples.length < 6) ripples.push({ x: e.clientX, y: e.clientY, t: 0 });
      wake();
    };

    const celebrate = (x: number, y: number) => {
      window.clearTimeout(timer);
      setThanks(true);
      timer = window.setTimeout(() => setThanks(false), 2300);
      if (calm.matches) return;
      for (let i = 0; i < 130; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.8;
        const s = 6 + Math.random() * 10;
        pieces.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.4, c: COLORS[i % COLORS.length], w: 6 + Math.random() * 6, l: 1 });
      }
      wake();
    };

    // Going to the donation page: celebrate, but never hold the visitor back from getting there.
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!link) return;
      let url: URL;
      try { url = new URL((link as HTMLAnchorElement).href, window.location.href); } catch { return; }
      if (url.origin !== window.location.origin || stripLocale(url.pathname).replace(/\/$/, "") !== "/donar" || url.hash || window.location.pathname === url.pathname) return;
      const box = link.getBoundingClientRect();
      celebrate(e.clientX || box.left + box.width / 2, e.clientY || box.top + box.height / 2);
    };
    const onGracias = (e: Event) => {
      const d = (e as CustomEvent<{ x?: number; y?: number }>).detail;
      celebrate(d?.x ?? w / 2, d?.y ?? h * 0.4);
    };

    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("click", onClick, true);
    window.addEventListener(GRACIAS_EVENT, onGracias);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener(GRACIAS_EVENT, onGracias);
      window.removeEventListener("resize", resize);
      window.clearTimeout(timer);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <>
    <canvas ref={canvas} aria-hidden="true" data-keep-colors className="pointer-events-none fixed inset-0 z-30 h-screen w-screen" />
    <div {...(thanks ? { role: "status" } : { "aria-hidden": true })} data-keep-colors className={`pointer-events-none fixed left-1/2 top-24 z-50 -translate-x-1/2 rounded-full bg-[#D6B25E] px-7 py-3 font-sans text-lg font-bold text-[#060A12] shadow-[0_12px_40px_rgba(214,178,94,.4)] transition-all duration-500 ${thanks ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"}`}>{THANKS[locale]}</div>
  </>;
}
