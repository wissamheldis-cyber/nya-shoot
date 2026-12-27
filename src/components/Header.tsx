"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

const NAV_ITEMS = [
  { label: "Portfolio", href: "#selection" },
  { label: "Prestations", href: "#prestations" },
  { label: "À propos", href: "#a-propos" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [pastHero, setPastHero] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      const threshold = Math.max(window.innerHeight * 0.78, 520);
      setPastHero(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          pastHero
            ? "bg-[#F8F7F4]/90 backdrop-blur-md border-b border-black/[0.07] text-[#141413]"
            : "bg-transparent text-white"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          <a
            href="#top"
            className="text-[12px] font-normal tracking-[0.22em] uppercase transition-opacity hover:opacity-70"
            aria-label="NYA SHOOT — Accueil"
          >
            {pastHero ? SITE_CONFIG.brandName : SITE_CONFIG.handle}
          </a>

          <nav
            className="hidden items-center gap-9 md:flex"
            aria-label="Navigation principale"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-[12px] font-normal tracking-[0.14em] uppercase transition-opacity hover:opacity-100 ${
                  pastHero
                    ? "text-[#141413]/70 hover:text-[#141413]"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center md:hidden"
            aria-label="Ouvrir le menu"
          >
            <Menu className="h-5 w-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Hairline scroll progress bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
          className={`h-[1.5px] w-full transition-opacity duration-500 ${
            pastHero ? "bg-[#141413]/75 opacity-100" : "opacity-0"
          }`}
        />
      </header>

      {/* Mobile full-screen editorial drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-between bg-[#F8F7F4] px-7 py-6 text-[#141413] md:hidden">
          <div className="flex items-center justify-between">
            <span className="text-[12px] tracking-[0.22em] uppercase">
              {SITE_CONFIG.brandName}
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center"
              aria-label="Fermer le menu"
            >
              <X className="h-5 w-5 stroke-[1.5]" />
            </button>
          </div>

          <nav className="flex flex-col gap-7" aria-label="Navigation mobile">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-3xl font-light tracking-[-0.02em] text-[#141413] transition-opacity hover:opacity-60"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-5 text-[12px] tracking-[0.14em] uppercase text-[#66645F]">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {SITE_CONFIG.handle}
            </a>
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </>
  );
}
