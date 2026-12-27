"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "nya_shoot_cookie_consent_v1";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        const timer = window.setTimeout(() => setVisible(true), 900);
        return () => window.clearTimeout(timer);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    const reopen = () => setVisible(true);
    window.addEventListener("nya-open-cookie-banner", reopen);
    return () => window.removeEventListener("nya-open-cookie-banner", reopen);
  }, []);

  const saveChoice = (choice: "essential" | "accepted") => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ choice, updatedAt: new Date().toISOString() })
      );
    } catch {
      // ignore storage quota errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-label="Gestion des cookies"
      className="fixed bottom-4 right-4 z-50 max-w-[320px] rounded-2xl border border-black/10 bg-white/95 p-4 text-[#141413] shadow-[0_12px_32px_-12px_rgba(20,20,19,0.18)] backdrop-blur-md"
    >
      <p className="text-[12px] font-light leading-relaxed text-[#4A4843]">
        Ce site utilise uniquement des cookies techniques nécessaires à son bon
        fonctionnement.{" "}
        <Link
          href="/politique-de-confidentialite"
          className="underline underline-offset-2 text-[#141413]"
        >
          En savoir plus
        </Link>
      </p>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => saveChoice("essential")}
          className="flex-1 rounded-full border border-black/15 px-3 py-1.5 text-[11px] font-normal text-[#141413] transition-colors hover:border-black/40"
        >
          Essentiels
        </button>
        <button
          type="button"
          onClick={() => saveChoice("accepted")}
          className="flex-1 rounded-full bg-[#141413] px-3 py-1.5 text-[11px] font-normal text-white transition-opacity hover:opacity-85"
        >
          Accepter
        </button>
      </div>
    </aside>
  );
}
