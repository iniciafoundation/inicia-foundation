import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { isFestive } from "@/components/Festive";
import { useLocale, type Locale } from "@/lib/i18n";

/** Christmas snow globe on the home page. Hidden together with the other decorations (see Festive). */
const SHAKE: Record<Locale, string> = { es: "Agitar la bola de nieve", en: "Shake the snow globe", ru: "Потрясти снежный шар", uk: "Струсити снігову кулю", ast: "Axitar la bola de ñeve" };
const GIFT: Record<Locale, string> = { es: "Tu regalo de Navidad: donar", en: "Your Christmas gift: donate", ru: "Ваш рождественский подарок: пожертвовать", uk: "Ваш різдвяний подарунок: пожертвувати", ast: "El to regalu de Navidá: donar" };
const LIGHTS = [[.5, .17], [.42, .38], [.6, .36], [.3, .6], [.52, .56], [.7, .61], [.2, .86], [.43, .82], [.64, .87], [.8, .83]];
const COLORS = ["#ffe08a", "#ff6b5a", "#8fd8ff"];
const S = 600, C = 300, R = 294;

export function SnowGlobe({ className = "" }: { className?: string }) {
  const [locale] = useLocale();
  const canvas = useRef<HTMLCanvasElement>(null);
  const shake = useRef<() => void>(() => {});

  useEffect(() => {
    const el = canvas.current, x = el?.getContext("2d");
    if (!el || !x) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const flakes = Array.from({ length: 240 }, () => ({ x: C + (Math.random() - .5) * 460, y: C + (Math.random() - .5) * 460, vx: 0, vy: 0, r: 1 + Math.random() * 3.2, p: Math.random() * 7 }));
    let power = 1, last = 0, start = 0, frame = 0, visible = true;
    const tree = new Image();

    const draw = (t: number) => {
      start = start || t;
      const k = Math.min(2, (t - last) / 16.7 || 1); last = t;
      x.clearRect(0, 0, S, S);
      x.save(); x.beginPath(); x.arc(C, C, R, 0, 7); x.clip();
      let g = x.createRadialGradient(C, C + 20, 20, C, C, R);
      g.addColorStop(0, "#cfe6f2"); g.addColorStop(.55, "#4f7fa8"); g.addColorStop(1, "#0d1f3a");
      x.fillStyle = g; x.fillRect(0, 0, S, S);
      x.fillStyle = "#eef6ff"; x.beginPath(); x.moveTo(0, 510); x.quadraticCurveTo(200, 430, 330, 480); x.quadraticCurveTo(460, 525, 600, 465); x.lineTo(S, S); x.lineTo(0, S); x.fill();
      if (tree.complete && tree.width) {
        const w = 350, h = w * tree.height / tree.width, tx = C - w / 2, ty = 488 - h;
        const p = calm ? 1 : Math.min(1, (t - start) / 1800);
        x.save(); x.beginPath(); x.rect(tx, ty + h * (1 - p), w, h * p); x.clip(); x.drawImage(tree, tx, ty, w, h); x.restore();
        if (p === 1) LIGHTS.forEach(([lx, ly], i) => {
          x.globalAlpha = calm ? 1 : .35 + .65 * Math.abs(Math.sin(t / 600 + i * 1.7));
          x.fillStyle = x.shadowColor = COLORS[i % 3]; x.shadowBlur = 18;
          x.beginPath(); x.arc(tx + lx * w, ty + ly * h, 6, 0, 7); x.fill();
        });
        x.globalAlpha = 1; x.shadowBlur = 0;
      }
      power *= Math.pow(.985, k);
      x.fillStyle = "#fff";
      for (const f of flakes) {
        if (!calm) {
          f.vx = (f.vx - (f.y - C) * .0016 * power * k) * .97; f.vy = (f.vy + (f.x - C) * .0016 * power * k) * .97;
          f.x += (f.vx + Math.sin(t / 900 + f.p) * .35) * k; f.y += (f.vy + .35 + f.r * .18) * k;
          const dx = f.x - C, dy = f.y - C, d = Math.hypot(dx, dy);
          if (d > R - 8) {
            if (dy > 150 && power < .2) { f.y = C - 210 - Math.random() * 40; f.x = C + (Math.random() - .5) * 320; f.vx = f.vy = 0; }
            else { f.x = C + dx / d * (R - 9); f.y = C + dy / d * (R - 9); f.vx *= -.4; f.vy *= -.4; }
          }
        }
        x.globalAlpha = .55 + f.r / 10; x.beginPath(); x.arc(f.x, f.y, f.r, 0, 7); x.fill();
      }
      x.restore(); x.globalAlpha = 1;
      x.strokeStyle = "rgba(220,240,255,.55)"; x.lineWidth = 4; x.beginPath(); x.arc(C, C, R, 0, 7); x.stroke();
      x.lineCap = "round"; x.strokeStyle = "rgba(255,255,255,.5)"; x.lineWidth = 14; x.beginPath(); x.arc(C, C, R - 30, 3.55, 4.35); x.stroke();
      if (!calm && visible) frame = requestAnimationFrame(draw);
    };

    shake.current = () => {
      if (calm) return;
      power = 1;
      for (const f of flakes) { f.vx += (Math.random() - .5) * 14 - (f.y - C) * .025; f.vy += (Math.random() - .5) * 14 + (f.x - C) * .025; }
    };
    tree.onload = () => { if (calm) requestAnimationFrame(draw); };
    tree.src = "/assets/inicia/navidad-arbol.webp";
    frame = requestAnimationFrame(draw);
    // no drawing while the globe is scrolled out of view
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === visible) return;
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(draw);
    });
    seen.observe(el);
    const timer = window.setInterval(() => shake.current(), 12000);
    return () => { cancelAnimationFrame(frame); seen.disconnect(); window.clearInterval(timer); };
  }, []);

  if (!isFestive()) return null;
  return <div className={`relative aspect-[100/130] ${className}`}>
    <button type="button" onClick={() => shake.current()} aria-label={SHAKE[locale]} className="block w-full touch-manipulation rounded-full drop-shadow-[0_0_45px_rgba(143,216,255,.25)]">
      <canvas ref={canvas} width={S} height={S} className="block aspect-square w-full" />
    </button>
    <Link href="/donar" aria-label={GIFT[locale]} title={GIFT[locale]} className="absolute bottom-0 left-1/2 block w-[30%] -translate-x-1/2 transition hover:scale-105">
      <img src="/assets/inicia/navidad-lazo.webp" alt="" className="w-full drop-shadow-[0_8px_14px_rgba(0,0,0,.5)]" />
    </Link>
  </div>;
}
