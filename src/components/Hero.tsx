"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const [frameIndex, setFrameIndex] = useState(0);
  const frames = SITE_CONFIG.hero.featuredFrames;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const frameY = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);

  useEffect(() => {
    const timer = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % frames.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [frames.length]);

  const activeFrame = frames[frameIndex];

  return (
    <section
      ref={containerRef}
      id="accueil"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#070707] pt-20 pb-12 sm:pt-24 sm:pb-16 flex flex-col justify-between"
    >
      {/* Full-bleed atmospheric background photo (Alina Kovaleva editorial contrast) */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <img
          src={SITE_CONFIG.hero.backgroundImage}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-35 grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070707]/80 via-[#070707]/55 to-[#070707]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(247,246,243,0.08),transparent_62%)]" />
      </motion.div>

      {/* Architectural 1px hairline grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="h-full w-full grid grid-cols-2 md:grid-cols-4 border-x border-white/[0.08]">
          <div className="border-r border-white/[0.06]" />
          <div className="hidden md:block border-r border-white/[0.06]" />
          <div className="hidden md:block border-r border-white/[0.06]" />
          <div />
        </div>
      </div>

      {/* Top Editorial Metadata Strip */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 font-[family-name:var(--font-jetbrains-mono)] text-[10px] sm:text-xs uppercase tracking-[0.2em] text-white/60">
          <span className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {SITE_CONFIG.hero.eyebrow}
          </span>
          <span className="hidden sm:inline">{SITE_CONFIG.coordinates}</span>
          <span>{SITE_CONFIG.role}</span>
        </div>
      </div>

      {/* Center Stage: Alina Kovaleva Vertical Editorial Frame + Oversized Title */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 my-auto py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
          {/* Left Editorial Intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 order-2 lg:order-1 space-y-6"
          >
            <p className="text-sm sm:text-base leading-relaxed text-white/75 max-w-sm">
              {SITE_CONFIG.hero.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full bg-[#F7F6F3] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#070707] hover:bg-white transition-all hover:scale-[1.02]"
              >
                Explorer les services
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white hover:bg-white/10 transition-colors"
              >
                Contact
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Center Vertical Editorial Frame */}
          <motion.div
            style={{ y: frameY }}
            className="lg:col-span-4 order-1 lg:order-2 flex justify-center"
          >
            <div className="relative w-full max-w-[300px] sm:max-w-[340px]">
              {/* Outer 1px white architectural frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[4px] border border-white/30 bg-[#111] shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeFrame.src}
                    src={activeFrame.src}
                    alt={activeFrame.caption}
                    initial={{ opacity: 0, scale: 1.07 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* Subtle hairline crosshairs inside frame */}
                <div className="pointer-events-none absolute inset-3 border border-white/15" />

                {/* Top frame metadata */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.16em] text-white/90 drop-shadow">
                  <span className="bg-black/45 backdrop-blur-sm px-2 py-0.5 rounded-sm">
                    0{frameIndex + 1} / 0{frames.length}
                  </span>
                  <span className="bg-black/45 backdrop-blur-sm px-2 py-0.5 rounded-sm uppercase">
                    {activeFrame.caption}
                  </span>
                </div>
              </div>

              {/* Frame selector dots */}
              <div className="mt-3 flex items-center justify-center gap-2">
                {frames.map((frame, i) => (
                  <button
                    key={frame.src}
                    type="button"
                    onClick={() => setFrameIndex(i)}
                    aria-label={`Afficher l'aperçu ${frame.caption}`}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      i === frameIndex ? "w-8 bg-[#F7F6F3]" : "w-2 bg-white/25 hover:bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Oversized Editorial Title anchored bottom-right */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 order-3 text-left lg:text-right flex flex-col lg:items-end justify-end"
          >
            <div className="inline-flex items-center gap-1.5 font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.22em] text-white/55 mb-2">
              <Sparkles className="w-3 h-3" />
              DIRECTION VISUELLE · PARIS
            </div>
            <h1 className="font-[family-name:var(--font-syne)] text-5xl sm:text-6xl xl:text-7xl font-extrabold uppercase leading-[0.88] tracking-[-0.03em] text-[#F7F6F3]">
              NYA
              <br />
              SHOOT
            </h1>
            <p className="mt-3 font-[family-name:var(--font-jetbrains-mono)] text-xs uppercase tracking-[0.2em] text-white/50">
              PILATES · MODE · SPORTS · MARIAGE · EVENTS
            </p>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between border-t border-white/10 pt-4 font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.22em] text-white/45">
          <span>38 CLICHÉS SÉLECTIONNÉS</span>
          <a
            href="#carousel"
            className="inline-flex items-center gap-2 hover:text-white transition-colors"
          >
            SCROLL POUR IMMERSION
            <ArrowDown className="w-3 h-3 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
