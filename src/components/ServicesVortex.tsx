"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { SERVICES, type ServiceCategoryId } from "@/data/site";
import { GALLERY_PHOTOS } from "@/data/galleries";

interface ServicesVortexProps {
  activeCategory: ServiceCategoryId | "all";
  onSelectService: (category: ServiceCategoryId) => void;
}

// Secondary outer-ring ambient tiles for true layered "Black Hole" vortex depth (Video 2)
const OUTER_TILES = [
  "/images/mariage/mariage-09-robe-escalier-chateau.webp",
  "/images/pilates/pilates-05-gotham-tapis.webp",
  "/images/mode/mode-02-maison-martineau-dos.webp",
  "/images/sports/sports-02-combattant-maillot.webp",
  "/images/events/events-02-equipe-event-flash.webp",
  "/images/lifestyle/lifestyle-02-portrait-flash-pierre.webp",
];

export function ServicesVortex({
  activeCategory,
  onSelectService,
}: ServicesVortexProps) {
  const [hoveredId, setHoveredId] = useState<ServiceCategoryId | null>(null);
  const hoveredRef = useRef<ServiceCategoryId | null>(null);
  const primaryRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const outerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of GALLERY_PHOTOS) {
      map[p.category] = (map[p.category] ?? 0) + 1;
    }
    return map;
  }, []);

  useEffect(() => {
    hoveredRef.current = hoveredId;
  }, [hoveredId]);

  useEffect(() => {
    let rafId = 0;
    let angle = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Slow down gracefully on hover
      const speed = hoveredRef.current ? 0.065 : 0.24;
      angle += dt * speed;

      const stage = stageRef.current;
      const stageW = stage ? stage.clientWidth : 960;
      const stageH = stage ? stage.clientHeight : 540;
      const isCompact = stageW < 640;

      // Primary 6 service cards swirling in a 3D radial vortex around the centered title
      const rx1 = isCompact ? stageW * 0.34 : Math.min(stageW * 0.31, 310);
      const ry1 = isCompact ? stageH * 0.31 : Math.min(stageH * 0.34, 185);

      for (let i = 0; i < SERVICES.length; i++) {
        const el = primaryRefs.current[i];
        if (!el) continue;
        const service = SERVICES[i];
        const isHovered = hoveredRef.current === service.id;

        const theta = angle + (i / SERVICES.length) * Math.PI * 2;
        // Subtle radial vortex breathing pulse
        const breathe = 1 + Math.sin(angle * 1.4 + i * 1.1) * 0.06;
        const x = Math.cos(theta) * rx1 * breathe;
        const y = Math.sin(theta) * ry1 * breathe;
        const depth = (Math.sin(theta) + 1) / 2; // 0 (back) .. 1 (front)
        const baseScale = 0.84 + depth * 0.24;
        const scale = isHovered ? 1.14 : baseScale;
        const tilt = Math.cos(theta) * 5;
        const zIndex = isHovered ? 40 : Math.round(12 + depth * 18);

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotate(${tilt.toFixed(2)}deg)`;
        el.style.zIndex = String(zIndex);
        el.style.opacity = isHovered
          ? "1"
          : (0.76 + depth * 0.24).toFixed(3);
      }

      // Outer depth ring (counter-drifting subtly for true Black Hole vortex motion)
      const rx2 = isCompact ? stageW * 0.48 : Math.min(stageW * 0.44, 460);
      const ry2 = isCompact ? stageH * 0.43 : Math.min(stageH * 0.44, 240);

      for (let i = 0; i < OUTER_TILES.length; i++) {
        const el = outerRefs.current[i];
        if (!el) continue;
        const theta = -angle * 0.55 + (i / OUTER_TILES.length) * Math.PI * 2 + 0.5;
        const x = Math.cos(theta) * rx2;
        const y = Math.sin(theta) * ry2;
        const depth = (Math.cos(theta) + 1) / 2;
        const scale = 0.62 + depth * 0.16;

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = (0.28 + depth * 0.24).toFixed(3);
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const focusedService = useMemo(
    () => SERVICES.find((s) => s.id === hoveredId) ?? null,
    [hoveredId]
  );

  return (
    <section
      id="prestations"
      className="border-t border-black/[0.07] bg-[#F8F7F4] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Quiet editorial section header */}
        <div className="mb-10 flex flex-col justify-between gap-3 sm:mb-12 sm:flex-row sm:items-end">
          <p className="text-[11px] font-normal tracking-[0.22em] uppercase text-[#8A8780]">
            Prestations
          </p>
          <p className="text-[13px] font-light text-[#66645F]">
            Six univers photographiques — cliquez sur une catégorie pour ouvrir sa galerie.
          </p>
        </div>

        {/* True Black Hole Radial Vortex Stage (faithful to Video 2) */}
        <div
          ref={stageRef}
          className="relative flex h-[440px] w-full items-center justify-center overflow-hidden rounded-[28px] border border-black/[0.07] bg-[#EFECE6] sm:h-[560px]"
        >
          {/* Subtle architectural radial guide rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[320px] w-[320px] rounded-full border border-black/[0.045] sm:h-[460px] sm:w-[680px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[180px] w-[180px] rounded-full border border-black/[0.045] sm:h-[260px] sm:w-[380px]"
          />

          {/* Outer depth vortex tiles */}
          {OUTER_TILES.map((src, idx) => (
            <div
              key={src}
              ref={(el) => {
                outerRefs.current[idx] = el;
              }}
              aria-hidden="true"
              className="pointer-events-none absolute h-20 w-20 overflow-hidden rounded-[18px] bg-[#E2DED6] sm:h-24 sm:w-24"
              style={{ willChange: "transform, opacity" }}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
          ))}

          {/* Centered focal title in the eye of the vortex */}
          <div className="pointer-events-none relative z-30 flex max-w-[260px] flex-col items-center text-center sm:max-w-[320px]">
            <h2 className="font-display text-3xl font-light tracking-[-0.025em] text-[#141413] transition-all duration-300 sm:text-5xl">
              {focusedService ? focusedService.label : "Prestations"}
            </h2>
            <p className="mt-2.5 text-[12px] font-light tracking-[0.02em] text-[#66645F] transition-opacity duration-300 sm:text-[13px]">
              {focusedService
                ? focusedService.shortTagline
                : "Pilates · Lifestyle · Sports · Mode · Mariage · Events"}
            </p>
          </div>

          {/* Primary 6 interactive orbiting service cards */}
          {SERVICES.map((service, idx) => {
            const isHovered = hoveredId === service.id;
            return (
              <button
                key={service.id}
                ref={(el) => {
                  primaryRefs.current[idx] = el;
                }}
                type="button"
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(service.id)}
                onBlur={() => setHoveredId(null)}
                onClick={() => onSelectService(service.id)}
                className={`group absolute h-[96px] w-[96px] overflow-hidden rounded-[22px] bg-[#DCD8CF] shadow-[0_16px_38px_-14px_rgba(20,20,19,0.28)] transition-shadow duration-300 focus:outline-none sm:h-[124px] sm:w-[124px] ${
                  isHovered
                    ? "ring-2 ring-[#141413]/70 shadow-[0_24px_48px_-12px_rgba(20,20,19,0.38)]"
                    : "ring-1 ring-black/[0.06]"
                }`}
                style={{ willChange: "transform, opacity" }}
                aria-label={`Explorer la galerie ${service.label}`}
              >
                <Image
                  src={service.coverImage}
                  alt={service.label}
                  fill
                  sizes="128px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            );
          })}
        </div>

        {/* Minimal editorial index row right underneath (clean on desktop & iPhone) */}
        <div className="mt-10 grid grid-cols-2 border-t border-black/[0.08] sm:grid-cols-3 lg:grid-cols-6">
          {SERVICES.map((service) => {
            const isSelected = activeCategory === service.id;
            const isHover = hoveredId === service.id;
            return (
              <button
                key={service.id}
                type="button"
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onSelectService(service.id)}
                className={`group flex items-baseline justify-between border-b border-black/[0.08] py-4 pr-5 text-left transition-colors ${
                  isSelected || isHover
                    ? "text-[#141413]"
                    : "text-[#66645F] hover:text-[#141413]"
                }`}
              >
                <span
                  className={`text-[14px] font-normal tracking-[-0.01em] transition-all ${
                    isSelected ? "underline underline-offset-4" : ""
                  }`}
                >
                  {service.label}
                </span>
                <span className="text-[11px] font-light text-[#96938C]">
                  {counts[service.id] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
