"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, type ServiceCategoryId } from "@/data/site";
import { getCategoryCount } from "@/data/galleries";

interface ServicesVortexProps {
  activeCategory: ServiceCategoryId | "all";
  onSelectService: (category: ServiceCategoryId) => void;
}

export function ServicesVortex({
  activeCategory,
  onSelectService,
}: ServicesVortexProps) {
  const [hoveredId, setHoveredId] = useState<ServiceCategoryId | null>(null);

  return (
    <section
      id="services"
      className="relative py-20 sm:py-28 bg-[#070707] border-t border-white/10 overflow-hidden"
    >
      {/* Black Hole / Dimension Concentric Swirling Vortex Backdrop (Ref Video 2) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div className="relative w-[780px] h-[780px] sm:w-[1050px] sm:h-[1050px] flex items-center justify-center">
          {/* Outer gravitational ring */}
          <div className="absolute inset-0 rounded-full border border-white/[0.06] animate-orbit-slow" />
          <div className="absolute inset-[11%] rounded-full border border-dashed border-white/[0.08] animate-orbit-reverse" />
          <div className="absolute inset-[24%] rounded-full border border-white/[0.07] animate-orbit-slow" />
          <div className="absolute inset-[37%] rounded-full border border-white/[0.1] animate-orbit-reverse" />
          {/* Event horizon glow */}
          <div className="w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.09)_0%,rgba(7,7,7,0.95)_62%,transparent_100%)] blur-xl" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Fixed Editorial Centerpiece Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <p className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.26em] text-white/50 mb-3">
            01 — SERVICES & PRESTATIONS
          </p>
          <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#F7F6F3]">
            Entrez dans la dimension.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/65 leading-relaxed">
            Cliquez sur une prestation pour ouvrir immédiatement sa galerie dédiée et
            découvrir les shootings réalisés par NYA SHOOT.
          </p>
        </div>

        {/* Interactive Orbital Grid of 6 Clickable Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map((service, idx) => {
            const count = getCategoryCount(service.id);
            const isSelected = activeCategory === service.id;
            const isHovered = hoveredId === service.id;

            // Subtle inward vortex pull vector for each grid position
            const pullX = idx % 3 === 0 ? 4 : idx % 3 === 2 ? -4 : 0;
            const pullY = idx < 3 ? 4 : -4;

            return (
              <motion.button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service.id)}
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{
                  x: pullX,
                  y: pullY,
                  scale: 1.02,
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative text-left rounded-[22px] overflow-hidden border transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer ${
                  isSelected
                    ? "border-white/70 bg-[#121214]"
                    : "border-white/12 bg-[#0d0d0f] hover:border-white/40"
                }`}
              >
                {/* Background cropped photo with vortex zoom */}
                <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                  <img
                    src={service.coverImage}
                    alt={`Prestation ${service.label} — NYA SHOOT`}
                    loading="lazy"
                    className={`w-full h-full object-cover transition-all duration-700 ${
                      isHovered
                        ? "scale-110 brightness-95"
                        : "scale-100 brightness-75"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-[#070707]/45 to-black/20" />

                  {/* Top metadata pills */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.2em]">
                    <span className="rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-2.5 py-1 text-white/90">
                      {service.index}
                    </span>
                    <span className="rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-2.5 py-1 text-white/80">
                      {count} {count > 1 ? "PHOTOS" : "PHOTO"}
                    </span>
                  </div>

                  {/* Floating category title */}
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                    <div>
                      <p className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.2em] text-white/65 mb-1">
                        {service.shortTagline}
                      </p>
                      <h3 className="font-[family-name:var(--font-syne)] text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
                        {service.label}
                      </h3>
                    </div>
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/25 bg-white/10 backdrop-blur-md text-white transition-all duration-300 group-hover:bg-[#F7F6F3] group-hover:text-[#070707] group-hover:rotate-12 shrink-0">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                {/* Concise service description & deliverables */}
                <div className="p-5 space-y-3 bg-[#0b0b0d]">
                  <p className="text-xs sm:text-sm text-white/65 leading-relaxed line-clamp-2">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {service.deliverables.map((d) => (
                      <span
                        key={d}
                        className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-white/55 border border-white/10 rounded-full px-2.5 py-0.5"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
