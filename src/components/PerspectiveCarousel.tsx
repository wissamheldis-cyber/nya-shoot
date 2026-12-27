"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { GALLERY_PHOTOS, type GalleryPhoto } from "@/data/galleries";
import type { ServiceCategoryId } from "@/data/site";

interface PerspectiveCarouselProps {
  onSelectPhoto: (category: ServiceCategoryId, photoId: string) => void;
}

export function PerspectiveCarousel({ onSelectPhoto }: PerspectiveCarouselProps) {
  const cards: GalleryPhoto[] = GALLERY_PHOTOS.filter((p) => p.featuredInCarousel);
  const total = cards.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(next, 2800);
    return () => clearInterval(id);
  }, [isPaused, next]);

  // Compute circular signed offset from activeIndex (-floor(n/2)..+floor(n/2))
  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="carousel"
      className="relative py-16 sm:py-24 bg-[#070707] border-t border-white/10 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchStartX === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX;
        if (delta > 40) prev();
        else if (delta < -40) next();
        setTouchStartX(null);
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.22em] text-white/45 mb-2">
            IMMERSION 3D · EXTRAITS DU PORTFOLIO
          </p>
          <h2 className="font-[family-name:var(--font-syne)] text-2xl sm:text-4xl font-bold tracking-tight text-[#F7F6F3]">
            Un regard, six univers.
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/5 text-white/80 hover:bg-white/15 transition-colors"
            aria-label={isPaused ? "Reprendre le défilement" : "Mettre en pause"}
          >
            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={prev}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/5 text-white/80 hover:bg-white/15 transition-colors"
            aria-label="Photo précédente"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={next}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/5 text-white/80 hover:bg-white/15 transition-colors"
            aria-label="Photo suivante"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3D Perspective Stage */}
      <div
        className="relative h-[400px] sm:h-[470px] w-full flex items-center justify-center"
        style={{ perspective: "1300px" }}
      >
        {cards.map((photo, idx) => {
          const offset = getOffset(idx);
          const abs = Math.abs(offset);
          const visible = abs <= 3;
          if (!visible) return null;

          const xShift = offset * 215; // px spacing
          const rotateY = offset * -24; // 3D tilt inward toward center
          const scale = offset === 0 ? 1 : Math.max(0.68, 1 - abs * 0.13);
          const zIndex = 30 - abs * 5;
          const opacity = offset === 0 ? 1 : Math.max(0.22, 1 - abs * 0.28);

          return (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => {
                if (offset === 0) {
                  onSelectPhoto(photo.category, photo.id);
                } else {
                  setActiveIndex(idx);
                }
              }}
              initial={false}
              animate={{
                x: xShift,
                scale,
                rotateY,
                opacity,
                zIndex,
              }}
              transition={{
                type: "spring",
                stiffness: 210,
                damping: 26,
                mass: 0.9,
              }}
              style={{ transformStyle: "preserve-3d" }}
              className="group absolute w-[235px] sm:w-[275px] aspect-[3/4] rounded-[24px] overflow-hidden border border-white/20 bg-[#111] shadow-[0_28px_70px_rgba(0,0,0,0.85)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              aria-label={`${photo.title} — ${photo.category}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-left flex items-end justify-between gap-2">
                <div>
                  <span className="inline-block font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.2em] text-white/75 mb-1">
                    {photo.category}
                  </span>
                  <p className="font-[family-name:var(--font-syne)] text-sm sm:text-base font-bold text-white leading-tight">
                    {photo.title}
                  </p>
                </div>
                {offset === 0 && (
                  <span className="font-[family-name:var(--font-jetbrains-mono)] text-[9px] uppercase tracking-widest bg-white/15 backdrop-blur-md px-2 py-1 rounded-full text-white">
                    Voir
                  </span>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Subtle index bar */}
      <div className="mt-6 flex items-center justify-center gap-1.5">
        {cards.map((c, i) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setActiveIndex(i)}
            aria-label={`Aller à la carte ${i + 1}`}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === activeIndex ? "w-8 bg-[#F7F6F3]" : "w-1.5 bg-white/20 hover:bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
