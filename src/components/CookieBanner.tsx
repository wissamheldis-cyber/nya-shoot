"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, SlidersHorizontal, X } from "lucide-react";

const STORAGE_KEY = "nyashoot_cookie_consent_v1";

interface ConsentState {
  essential: true;
  analytics: boolean;
  updatedAt: string;
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      } else {
        const parsed = JSON.parse(saved) as ConsentState;
        setAnalyticsEnabled(Boolean(parsed.analytics));
      }
    } catch {
      setVisible(true);
    }

    const onOpenSettings = () => {
      setShowPrefs(true);
      setVisible(true);
    };
    window.addEventListener("nyashoot:open-cookie-settings", onOpenSettings);
    return () => {
      window.removeEventListener("nyashoot:open-cookie-settings", onOpenSettings);
    };
  }, []);

  const saveConsent = (analytics: boolean) => {
    const payload: ConsentState = {
      essential: true,
      analytics,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
    setAnalyticsEnabled(analytics);
    setShowPrefs(false);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-label="Gestion des cookies"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-50 sm:max-w-md rounded-[22px] border border-white/15 bg-[#0d0d0f]/95 backdrop-blur-xl p-5 shadow-[0_24px_80px_rgba(0,0,0,0.9)] text-[#F7F6F3]"
        >
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.2em] text-white/90">
                Respect de votre vie privée
              </span>
            </div>
            {showPrefs && (
              <button
                type="button"
                onClick={() => setVisible(false)}
                className="text-white/50 hover:text-white cursor-pointer"
                aria-label="Fermer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <p className="text-xs leading-relaxed text-white/65">
            Ce site n&apos;active aucun traceur publicitaire par défaut. Seul le
            stockage strictement nécessaire à l&apos;enregistrement de vos
            préférences est utilisé.{" "}
            <Link
              href="/politique-de-confidentialite"
              className="underline underline-offset-2 text-white/90 hover:text-white"
            >
              En savoir plus
            </Link>
            .
          </p>

          {showPrefs && (
            <div className="mt-4 space-y-2.5 border-t border-white/10 pt-3">
              <div className="flex items-center justify-between text-xs">
                <div>
                  <span className="font-medium text-white">Essentiels</span>
                  <span className="block text-[11px] text-white/45">
                    Sécurité et mémorisation de votre choix
                  </span>
                </div>
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase text-emerald-400">
                  Toujours actif
                </span>
              </div>

              <label className="flex items-center justify-between text-xs cursor-pointer">
                <div>
                  <span className="font-medium text-white">Mesure d&apos;audience</span>
                  <span className="block text-[11px] text-white/45">
                    Statistiques anonymisées (désactivé par défaut)
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="h-4 w-4 accent-[#F7F6F3] cursor-pointer"
                />
              </label>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => saveConsent(false)}
              className="flex-1 rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              Tout refuser
            </button>
            <button
              type="button"
              onClick={() => saveConsent(true)}
              className="flex-1 rounded-full bg-[#F7F6F3] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#070707] hover:bg-white transition-colors cursor-pointer"
            >
              Tout accepter
            </button>
            {!showPrefs ? (
              <button
                type="button"
                onClick={() => setShowPrefs(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-full border border-white/10 px-3 py-2 text-[11px] text-white/65 hover:text-white transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="w-3 h-3" />
                Préférences
              </button>
            ) : (
              <button
                type="button"
                onClick={() => saveConsent(analyticsEnabled)}
                className="w-full rounded-full border border-white/25 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                Enregistrer mes choix
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
