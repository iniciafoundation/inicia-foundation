import { useState } from "react";
import { useT } from "../lib/i18n";
import { promptInstall, useInstall } from "../lib/install";

// "Install the app" hint for phones AND computers.
// Chrome / Edge / Android (desktop included): real install prompt. iPhone and Mac Safari: short instruction.
// Shown once per device, never when already installed. A permanent button lives in the footer (InstallButton).
const KEY = "inicia-install-hint";

export const INSTALL_TEXT = {
  es: { title: "Instala la app de INICIA", sub: "En el móvil o en el ordenador, directo desde la web.", add: "Instalar", ios: "Pulsa Compartir y después «Añadir a pantalla de inicio».", mac: "En Safari: menú Archivo → «Añadir al Dock».", close: "Cerrar" },
  en: { title: "Install the INICIA app", sub: "On your phone or computer, straight from the website.", add: "Install", ios: "Tap Share, then “Add to Home Screen”.", mac: "In Safari: File menu → “Add to Dock”.", close: "Close" },
  ru: { title: "Установите приложение INICIA", sub: "На телефон или компьютер, прямо с сайта.", add: "Установить", ios: "Нажмите «Поделиться», затем «На экран «Домой»».", mac: "В Safari: меню «Файл» → «Добавить в Dock».", close: "Закрыть" },
  uk: { title: "Встановіть застосунок INICIA", sub: "На телефон або комп'ютер, просто з сайту.", add: "Встановити", ios: "Натисніть «Поділитися», потім «На екран «Додому»».", mac: "У Safari: меню «Файл» → «Додати в Dock».", close: "Закрити" },
  ast: { title: "Instala l'app d'INICIA", sub: "Nel móvil o nel ordenador, direutamente dende la web.", add: "Instalar", ios: "Primi Compartir y dempués «Amestar a la pantalla d'aniciu».", mac: "En Safari: menú Archivu → «Amestar al Dock».", close: "Zarrar" },
};

export function InstallPrompt() {
  const t = useT(INSTALL_TEXT);
  const kind = useInstall();
  const [hidden, setHidden] = useState(() => {
    try {
      return !!localStorage.getItem(KEY);
    } catch {
      return true;
    }
  });

  const dismiss = () => {
    try { localStorage.setItem(KEY, "1"); } catch { /* ignore */ }
    setHidden(true);
  };
  if (hidden || kind === "none") return null;

  return (
    <div role="dialog" aria-label={t.title} className="fixed left-3 right-3 top-3 z-50 flex items-center gap-3 rounded-xl border border-[#C9A14A]/50 bg-[#060A12] p-3 text-sm text-white shadow-lg md:left-auto md:right-4 md:max-w-sm">
      <img src="/assets/inicia/inicia-pwa-192.png" alt="" width={40} height={40} className="rounded-lg" />
      <div className="flex-1">
        <p className="font-semibold">{t.title}</p>
        <p className="text-white/80">{kind === "ios" ? t.ios : kind === "mac-safari" ? t.mac : t.sub}</p>
      </div>
      {kind === "native" ? (
        <button type="button" onClick={async () => { await promptInstall(); dismiss(); }} className="rounded-lg bg-[#C9A14A] px-3 py-2 font-semibold text-[#060A12]">{t.add}</button>
      ) : null}
      <button type="button" onClick={dismiss} aria-label={t.close} className="px-1 text-lg leading-none text-white/70">×</button>
    </div>
  );
}

// Permanent "Install the app" link for the footer: works even after the banner was closed.
export function InstallButton({ className = "" }: { className?: string }) {
  const t = useT(INSTALL_TEXT);
  const kind = useInstall();
  const [help, setHelp] = useState(false);
  if (kind === "none") return null;
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2">
      <button
        type="button"
        className={className}
        onClick={() => (kind === "native" ? void promptInstall() : setHelp(open => !open))}
      >
        {t.title}
      </button>
      {help ? <span role="status">{kind === "ios" ? t.ios : t.mac}</span> : null}
    </span>
  );
}
