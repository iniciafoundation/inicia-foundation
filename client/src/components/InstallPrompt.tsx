import { useEffect, useState } from "react";
import { useT } from "../lib/i18n";

// "Add to home screen" hint. Android/Chrome: real install prompt (beforeinstallprompt).
// iPhone/Safari: short instruction. Shown once per device, never when already installed.
type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
const KEY = "inicia-install-hint";

const TEXT = {
  es: { title: "Instala INICIA en tu móvil", add: "Instalar", ios: "Pulsa Compartir y después «Añadir a pantalla de inicio».", close: "Cerrar" },
  en: { title: "Install INICIA on your phone", add: "Install", ios: "Tap Share, then “Add to Home Screen”.", close: "Close" },
  ru: { title: "Установите INICIA на телефон", add: "Установить", ios: "Нажмите «Поделиться», затем «На экран «Домой»».", close: "Закрыть" },
  uk: { title: "Встановіть INICIA на телефон", add: "Встановити", ios: "Натисніть «Поділитися», потім «На екран «Додому»».", close: "Закрити" },
  ast: { title: "Instala INICIA nel móvil", add: "Instalar", ios: "Primi Compartir y dempués «Amestar a la pantalla d'aniciu».", close: "Zarrar" },
};

export function InstallPrompt() {
  const t = useT(TEXT);
  const [event, setEvent] = useState<InstallEvent | null>(null);
  const [iosHint, setIosHint] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY)) return;
    } catch {
      return;
    }
    const standalone = window.matchMedia("(display-mode: standalone)").matches || (navigator as unknown as { standalone?: boolean }).standalone;
    if (standalone) return;
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setEvent(e as InstallEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    const ua = navigator.userAgent;
    if (/iPhone|iPad|iPod/.test(ua) && /Safari/.test(ua) && !/CriOS|FxiOS/.test(ua)) setIosHint(true);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  const dismiss = () => {
    try { localStorage.setItem(KEY, "1"); } catch { /* ignore */ }
    setEvent(null);
    setIosHint(false);
  };
  if (!event && !iosHint) return null;

  return (
    <div role="dialog" aria-label={t.title} className="fixed left-3 right-3 top-3 z-50 flex items-center gap-3 rounded-xl border border-[#C9A14A]/50 bg-[#060A12] p-3 text-sm text-white shadow-lg md:left-auto md:right-4 md:max-w-sm">
      <img src="/assets/inicia/inicia-pwa-192.png" alt="" width={40} height={40} className="rounded-lg" />
      <div className="flex-1">
        <p className="font-semibold">{t.title}</p>
        {iosHint && !event ? <p className="text-white/80">{t.ios}</p> : null}
      </div>
      {event ? (
        <button type="button" onClick={async () => { await event.prompt(); dismiss(); }} className="rounded-lg bg-[#C9A14A] px-3 py-2 font-semibold text-[#060A12]">{t.add}</button>
      ) : null}
      <button type="button" onClick={dismiss} aria-label={t.close} className="px-1 text-lg leading-none text-white/70">×</button>
    </div>
  );
}
