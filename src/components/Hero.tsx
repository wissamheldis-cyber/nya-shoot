"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function Hero() {
  return (
    <section
      id="top"
      className="relative h-[100svh] min-h-[660px] w-full overflow-hidden bg-[#141413] text-white"
    >
      {/* Full-bleed editorial photograph */}
      <div className="absolute inset-0">
        <Image
          src={SITE_CONFIG.hero.backgroundImage}
          alt="NYA SHOOT — Photographie éditoriale à Paris"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_20%]"
        />
        {/* Subtle natural legibility vignette only where text sits */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/15 to-black/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-black/20" />
      </div>

      {/* Subtle 4-column vertical hairline grid (Alina Kovaleva signature) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]"
      >
        <div className="grid h-full grid-cols-2 md:grid-cols-4">
          <div className="border-r border-white/[0.16]" />
          <div className="hidden border-r border-white/[0.16] md:block" />
          <div className="hidden border-r border-white/[0.16] md:block" />
          <div />
        </div>
      </div>

      {/* Editorial Hero Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-6 pb-10 pt-24 sm:px-10 sm:pb-14 lg:px-14">
        <div />

        {/* Mid-left understated editorial statement */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[300px] sm:max-w-[330px]"
        >
          <p className="text-[13px] font-light leading-relaxed tracking-[0.02em] text-white/85 sm:text-[14px]">
            {SITE_CONFIG.hero.statementLine1}
            <br />
            <span className="text-white/65">
              {SITE_CONFIG.hero.statementLine2}
            </span>
          </p>
        </motion.div>

        {/* Bottom row: delicate scroll button + crisp large editorial title */}
        <div className="flex items-end justify-between gap-6">
          <motion.a
            href="#selection"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.25 }}
            className="group flex flex-col items-center gap-2.5 text-white/75 transition-colors hover:text-white md:ml-[24%]"
            aria-label="Découvrir le portfolio"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/35 transition-all duration-300 group-hover:scale-105 group-hover:border-white/75">
              <ArrowDown className="h-4 w-4 stroke-[1.25] transition-transform duration-300 group-hover:translate-y-0.5" />
            </span>
            <span className="text-[10px] font-normal tracking-[0.22em] uppercase text-white/65 group-hover:text-white">
              Découvrir
            </span>
          </motion.a>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-right text-[clamp(3.25rem,8.5vw,7.5rem)] font-light leading-[0.88] tracking-[-0.03em] text-white"
          >
            NYA
            <br />
            SHOOT
          </motion.h1>
        </div>
      </div>
    </section>
  );
}
