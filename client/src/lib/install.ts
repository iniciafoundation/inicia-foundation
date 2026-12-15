import { useEffect, useState } from "react";

// One place that knows whether INICIA can be installed as an app on this device
// (phone or computer). The browser fires "beforeinstallprompt" once, often before
// React is mounted, so it is captured here at module load and shared by every component.
export type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
export type InstallKind = "native" | "ios" | "mac-safari" | "none";

let deferred: InstallEvent | null = null;
let installed = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach(listener => listener());

if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    deferred = event as InstallEvent;
    emit();
  });
  window.addEventListener("appinstalled", () => {
    installed = true;
    deferred = null;
    emit();
  });
}

function isStandalone() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(display-mode: standalone)").matches || (navigator as unknown as { standalone?: boolean }).standalone === true;
}

function detectKind(): InstallKind {
  if (installed || isStandalone()) return "none";
  if (deferred) return "native";
  const ua = navigator.userAgent;
  const safari = /Safari/.test(ua) && !/Chrome|Chromium|CriOS|FxiOS|Edg|OPR/.test(ua);
  if (/iPhone|iPad|iPod/.test(ua) && safari) return "ios";
  // Safari 17+ on Mac can add any website to the Dock ("File > Add to Dock").
  if (/Macintosh/.test(ua) && safari && navigator.maxTouchPoints === 0) return "mac-safari";
  return "none";
}

export async function promptInstall() {
  if (!deferred) return;
  const event = deferred;
  deferred = null;
  emit();
  await event.prompt();
}

export function useInstall(): InstallKind {
  const [kind, setKind] = useState<InstallKind>("none");
  useEffect(() => {
    const update = () => setKind(detectKind());
    update();
    listeners.add(update);
    return () => {
      listeners.delete(update);
    };
  }, []);
  return kind;
}
