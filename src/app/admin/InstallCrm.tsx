"use client";

import { useEffect, useState } from "react";

interface InstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function InstallCrm() {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [isPrompting, setIsPrompting] = useState(false);

  useEffect(() => {
    const onPrompt = (event: Event) => {
      if (window.matchMedia("(display-mode: standalone)").matches) return;
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    const onInstalled = () => setInstallPrompt(null);

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);

    if ("serviceWorker" in navigator && window.isSecureContext) {
      void navigator.serviceWorker.register("/crm-admin-sw.js", {
        scope: "/admin",
        updateViaCache: "none",
      }).catch(() => {
        // Installation is optional; CRM access must never depend on the worker.
      });
    }
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (!installPrompt) return null;

  async function install() {
    if (!installPrompt || isPrompting) return;
    setIsPrompting(true);
    try {
      await installPrompt.prompt();
      await installPrompt.userChoice;
    } finally {
      setInstallPrompt(null);
      setIsPrompting(false);
    }
  }

  return (
    <aside aria-label="Install Supraja CRM" className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900">
      <span>Use Supraja CRM directly from your home screen.</span>
      <button type="button" disabled={isPrompting} onClick={() => void install().catch(() => {})}
        className="rounded-lg bg-[#0B1633] px-4 py-2.5 font-semibold text-white disabled:opacity-60">
        Install app
      </button>
    </aside>
  );
}
