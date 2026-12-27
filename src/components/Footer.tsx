"use client";

import React from "react";
import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { SERVICES, SITE_CONFIG } from "@/data/site";

export function Footer() {
  const openCookiePreferences = () => {
    window.dispatchEvent(new CustomEvent("nyashoot:open-cookie-settings"));
  };

  return (
    <footer className="bg-[#050505] border-t border-white/10 text-white/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand column */}
          <div className="md:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark size={36} />
              <div>
                <span className="block font-[family-name:var(--font-syne)] text-base font-bold tracking-[0.18em] text-[#F7F6F3]">
                  {SITE_CONFIG.brandName}
                </span>
                <span className="block font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.2em] text-white/45">
                  {SITE_CONFIG.role} · {SITE_CONFIG.location}
                </span>
              </div>
            </Link>
            <p className="text-xs leading-relaxed text-white/55 max-w-xs">
              Direction visuelle, photographie éditoriale, reportages et contenus
              vidéo sur-mesure à Paris et en déplacement.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.22em] text-white/40">
              Navigation
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/#accueil" className="hover:text-white transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/#galerie" className="hover:text-white transition-colors">
                  Galerie
                </Link>
              </li>
              <li>
                <Link href="/#apropos" className="hover:text-white transition-colors">
                  À propos & Matériel
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.22em] text-white/40">
              Prestations
            </h3>
            <ul className="grid grid-cols-2 gap-2 text-xs">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/?service=${s.id}#galerie`}
                    className="hover:text-white transition-colors"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.22em] text-white/40">
              Contact Direct
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp Professionnel
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Instagram {SITE_CONFIG.handle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Compliance Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] font-[family-name:var(--font-jetbrains-mono)] text-white/45">
          <p>© 2026 {SITE_CONFIG.brandName} — Tous droits réservés.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/mentions-legales"
              className="hover:text-white transition-colors"
            >
              Mentions légales
            </Link>
            <Link
              href="/politique-de-confidentialite"
              className="hover:text-white transition-colors"
            >
              Confidentialité (RGPD)
            </Link>
            <Link href="/cgv" className="hover:text-white transition-colors">
              CGV
            </Link>
            <button
              type="button"
              onClick={openCookiePreferences}
              className="hover:text-white transition-colors underline underline-offset-4 cursor-pointer"
            >
              Gérer les cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
