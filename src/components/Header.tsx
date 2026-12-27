"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { SITE_CONFIG } from "@/data/site";

const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Galerie", href: "/#galerie" },
  { label: "À propos", href: "/#apropos" },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#070707]/85 backdrop-blur-xl border-b border-white/10"
            : "bg-gradient-to-b from-[#070707]/80 to-transparent border-b border-white/5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="NYA SHOOT — Retour à l'accueil"
          >
            <BrandMark
              size={34}
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col leading-none">
              <span className="font-[family-name:var(--font-syne)] text-sm sm:text-base font-bold tracking-[0.18em] text-[#F7F6F3]">
                {SITE_CONFIG.brandName}
              </span>
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.2em] text-white/50 uppercase mt-0.5">
                PARIS · {SITE_CONFIG.handle}
              </span>
            </div>
          </Link>

          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-8"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-[family-name:var(--font-jetbrains-mono)] text-xs uppercase tracking-[0.18em] text-white/70 hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F6F3] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#070707] hover:bg-white transition-all hover:scale-[1.02]"
            >
              Réserver
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/10 transition-colors"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#070707]/98 backdrop-blur-2xl pt-24 pb-10 px-6 flex flex-col justify-between md:hidden"
          >
            <nav className="flex flex-col gap-2" aria-label="Navigation mobile">
              {NAV_LINKS.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.3 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between py-4 border-b border-white/10 font-[family-name:var(--font-syne)] text-3xl font-bold tracking-tight text-[#F7F6F3]"
                  >
                    <span>{item.label}</span>
                    <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs text-white/40">
                      0{idx + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-4">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full rounded-full bg-[#F7F6F3] py-4 text-sm font-semibold uppercase tracking-[0.14em] text-[#070707]"
              >
                Réserver sur WhatsApp
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <div className="flex items-center justify-between text-xs font-[family-name:var(--font-jetbrains-mono)] text-white/50 pt-2">
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white">
                  {SITE_CONFIG.email}
                </a>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {SITE_CONFIG.handle}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
