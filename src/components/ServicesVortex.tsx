"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { SERVICES, type ServiceCategoryId } from "@/data/site";
import { GALLERY_PHOTOS } from "@/data/galleries";

interface ServicesVortexProps {
  activeCategory: ServiceCategoryId | "all";
  onSelectService: (category: ServiceCategoryId) => void;
}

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
  const planeRef = useRef<HTMLDivElement | null>(null);

  // Smooth pointer-driven 3D camera tilt state
  const targetTiltRef = useRef({ rx: 0, ry: 0 });
  const currentTiltRef = useRef({ rx: 0, ry: 0 });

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

      const isHovering = hoveredRef.current !== null;
      const speed = isHovering ? 0.08 : 0.28;
      angle += dt * speed;

      // Smoothly lerp 3D camera plane tilt
      currentTiltRef.current.rx +=
        (targetTiltRef.current.rx - currentTiltRef.current.rx) * 0.08;
      currentTiltRef.current.ry +=
        (targetTiltRef.current.ry - currentTiltRef.current.ry) * 0.08;

      if (planeRef.current) {
        planeRef.current.style.transform = `perspective(1200px) rotateX(${currentTiltRef.current.rx.toFixed(2)}deg) rotateY(${currentTiltRef.current.ry.toFixed(2)}deg)`;
      }

      const stage = stageRef.current;
      const stageW = stage ? stage.clientWidth : 960;
      const stageH = stage ? stage.clientHeight : 560;
      const isCompact = stageW < 640;

      // Primary 6 service cards in true 3D orbital depth
      const rx1 = isCompact ? stageW * 0.33 : Math.min(stageW * 0.31, 320);
      const ry1 = isCompact ? stageH * 0.3 : Math.min(stageH * 0.33, 190);

      for (let i = 0; i < SERVICES.length; i++) {
        const el = primaryRefs.current[i];
        if (!el) continue;
        const service = SERVICES[i];
        const isHovered = hoveredRef.current === service.id;

        const theta = angle + (i / SERVICES.length) * Math.PI * 2;
        const pull = isHovered ? 0.88 : 1 + Math.sin(angle * 1.6 + i * 1.1) * 0.065;
        const x = Math.cos(theta) * rx1 * pull;
        const y = Math.sin(theta) * ry1 * pull;
        const depth = (Math.sin(theta) + 1) / 2; // 0 (far back) .. 1 (front)
        const z = (depth - 0.5) * 140;
        const baseScale = 0.78 + depth * 0.32;
        const scale = isHovered ? 1.16 : baseScale;
        const rotateY = -Math.cos(theta) * 16;
        const rotateZ = Math.cos(theta) * 4.5;
        const zIndex = isHovered ? 45 : Math.round(10 + depth * 22);

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotateY.toFixed(1)}deg) rotateZ(${rotateZ.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.zIndex = String(zIndex);
        el.style.opacity = isHovered
          ? "1"
          : (0.68 + depth * 0.32).toFixed(3);
      }

      // Secondary outer depth orbit (counter-swirling 3D ring)
      const rx2 = isCompact ? stageW * 0.45 : Math.min(stageW * 0.44, 470);
      const ry2 = isCompact ? stageH * 0.42 : Math.min(stageH * 0.44, 245);

      for (let i = 0; i < OUTER_TILES.length; i++) {
        const el = outerRefs.current[i];
        if (!el) continue;
        const theta = -angle * 0.52 + (i / OUTER_TILES.length) * Math.PI * 2 + 0.5;
        const x = Math.cos(theta) * rx2;
        const y = Math.sin(theta) * ry2;
        const depth = (Math.cos(theta) + 1) / 2;
        const z = (depth - 0.5) * 120 - 40;
        const scale = 0.58 + depth * 0.2;

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) scale(${scale.toFixed(3)})`;
        el.style.opacity = (0.24 + depth * 0.28).toFixed(3);
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetTiltRef.current = { rx: -ny * 10, ry: nx * 12 };
  };

  const handleStageMouseLeave = () => {
    targetTiltRef.current = { rx: 0, ry: 0 };
  };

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
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col justify-between gap-3 sm:mb-12 sm:flex-row sm:items-end"
        >
          <p className="text-[11px] font-normal tracking-[0.22em] uppercase text-[#8A8780]">
            Prestations
          </p>
          <p className="text-[13px] font-light text-[#66645F]">
            Six univers photographiques — cliquez sur une catégorie pour ouvrir sa galerie.
          </p>
        </motion.div>

        {/* True 3D Orbital Black Hole Vortex Stage (Video 2 elevated) */}
        <div
          ref={stageRef}
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          className="relative flex h-[430px] w-full items-center justify-center overflow-hidden rounded-[28px] border border-black/[0.07] bg-[#EFECE6] sm:h-[580px]"
        >
          <div
            ref={planeRef}
            className="relative flex h-full w-full items-center justify-center"
            style={{ transformStyle: "preserve-3d", willChange: "transform" }}
          >
            {/* Subtle architectural orbital guide rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[300px] w-[300px] rounded-full border border-black/[0.05] sm:h-[460px] sm:w-[680px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[170px] w-[170px] rounded-full border border-black/[0.05] sm:h-[260px] sm:w-[380px]"
            />

            {/* Outer depth vortex tiles */}
            {OUTER_TILES.map((src, idx) => (
              <div
                key={src}
                ref={(el) => {
                  outerRefs.current[idx] = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute h-16 w-16 overflow-hidden rounded-[16px] bg-[#E2DED6] sm:h-24 sm:w-24"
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

            {/* Kinetic centered focal title in the eye of the vortex */}
            <div className="pointer-events-none relative z-30 flex max-w-[230px] flex-col items-center text-center sm:max-w-[330px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={focusedService ? focusedService.id : "default"}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center"
                >
                  <h2 className="font-display text-3xl font-light tracking-[-0.025em] text-[#141413] sm:text-5xl">
                    {focusedService ? focusedService.label : "Prestations"}
                  </h2>
                  <p className="mt-2.5 text-[11px] font-light tracking-[0.02em] text-[#66645F] sm:text-[13px]">
                    {focusedService
                      ? focusedService.shortTagline
                      : "Pilates · Lifestyle · Sports · Mode · Mariage · Events"}
                  </p>
                </motion.div>
              </AnimatePresence>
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
                  data-cursor="view"
                  type="button"
                  onMouseEnter={() => setHoveredId(service.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(service.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => onSelectService(service.id)}
                  className={`group absolute h-[86px] w-[86px] overflow-hidden rounded-[20px] bg-[#DCD8CF] shadow-[0_18px_40px_-14px_rgba(20,20,19,0.3)] transition-shadow duration-300 focus:outline-none sm:h-[128px] sm:w-[128px] ${
                    isHovered
                      ? "ring-2 ring-[#141413]/75 shadow-[0_28px_56px_-12px_rgba(20,20,19,0.42)]"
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
        </div>

        {/* Minimal editorial index row right underneath */}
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
