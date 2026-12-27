"use client";

import React from "react";
import { motion } from "framer-motion";
import { Camera, Aperture, Sparkles, Sliders } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

const GEAR_ICONS = [Camera, Aperture, Sparkles, Sliders];

export function AboutSection() {
  return (
    <section
      id="apropos"
      className="relative py-20 sm:py-28 bg-[#F7F6F3] text-[#111111]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Bio & Editorial Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.26em] text-black/50">
              03 — {SITE_CONFIG.about.eyebrow}
            </p>
            <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-5xl font-extrabold leading-[1.02] tracking-tight text-[#070707]">
              {SITE_CONFIG.about.headline}
            </h2>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-black/75">
              {SITE_CONFIG.about.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className={
                    paragraph.startsWith("[À compléter")
                      ? "rounded-xl border border-dashed border-black/25 bg-black/[0.03] px-4 py-3 text-xs font-[family-name:var(--font-jetbrains-mono)] text-black/65"
                      : ""
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Key Facts Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-black/10">
              {SITE_CONFIG.about.highlights.map((item) => (
                <div key={item.label} className="space-y-1">
                  <span className="block font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.2em] text-black/45">
                    {item.label}
                  </span>
                  <span className="block text-sm font-semibold text-[#070707]">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Matériel & Setup Technical Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="rounded-[24px] bg-[#070707] text-[#F7F6F3] p-6 sm:p-8 shadow-[0_24px_70px_rgba(0,0,0,0.16)] border border-black/10">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div>
                  <span className="block font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.24em] text-white/45">
                    TECH SPECS & SETUP
                  </span>
                  <h3 className="font-[family-name:var(--font-syne)] text-xl sm:text-2xl font-bold mt-1">
                    Matériel & Workflow
                  </h3>
                </div>
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.18em] rounded-full border border-white/15 px-3 py-1 text-white/60">
                  PARIS STUDIO
                </span>
              </div>

              <div className="space-y-4">
                {SITE_CONFIG.about.gear.map((item, idx) => {
                  const Icon = GEAR_ICONS[idx % GEAR_ICONS.length];
                  return (
                    <div
                      key={item.category}
                      className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 text-white shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.2em] text-white/45">
                            {item.category}
                          </span>
                          {item.editable && (
                            <span className="font-[family-name:var(--font-jetbrains-mono)] text-[9px] uppercase tracking-widest text-amber-300/80 border border-amber-300/25 rounded-full px-2 py-0.5">
                              Éditable
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-white/60 mt-0.5">{item.label}</p>
                        <p className="text-sm font-medium text-white mt-1 break-words">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dual visual signature strip */}
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] rounded-[18px] overflow-hidden border border-black/10">
                <img
                  src="/images/pilates/pilates-02-oxyty-studio-lumiere.webp"
                  alt="Lumière naturelle — NYA SHOOT"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2.5 left-2.5 font-[family-name:var(--font-jetbrains-mono)] text-[9px] uppercase tracking-[0.18em] bg-black/70 text-white px-2.5 py-1 rounded-full">
                  Lumière naturelle
                </span>
              </div>
              <div className="relative aspect-[4/3] rounded-[18px] overflow-hidden border border-black/10">
                <img
                  src="/images/mode/mode-02-maison-martineau-dos.webp"
                  alt="Éditorial flash urbain — NYA SHOOT"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2.5 left-2.5 font-[family-name:var(--font-jetbrains-mono)] text-[9px] uppercase tracking-[0.18em] bg-black/70 text-white px-2.5 py-1 rounded-full">
                  Flash éditorial
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
