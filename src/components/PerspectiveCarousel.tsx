"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { GALLERY_PHOTOS, type GalleryPhoto } from "@/data/galleries";

interface PerspectiveCarouselProps {
  onSelectPhoto: (photo: GalleryPhoto) => void;
}

const FEATURED_PHOTOS: GalleryPhoto[] = (() => {
  const featured = GALLERY_PHOTOS.filter((p) => p.featuredInCarousel);
  if (featured.length >= 8) return featured;
  return GALLERY_PHOTOS.slice(0, 10);
})();

const LOOP_ITEMS = [...FEATURED_PHOTOS, ...FEATURED_PHOTOS, ...FEATURED_PHOTOS];

export function PerspectiveCarousel({
  onSelectPhoto,
}: PerspectiveCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hoveredCardRef = useRef<{ idx: number; rx: number; ry: number } | null>(
    null
  );
  const [isPaused, setIsPaused] = useState(false);
  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragScrollLeftRef = useRef(0);
  const dragMovedRef = useRef(false);
  const velocityRef = useRef(0);
  const lastDragXRef = useRef(0);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const oneSetWidthInit = track.scrollWidth / 3;
    if (oneSetWidthInit > 0) {
      track.scrollLeft = oneSetWidthInit;
    }

    let rafId = 0;
    const step = () => {
      const el = trackRef.current;
      if (el) {
        const oneSetWidth = el.scrollWidth / 3;
        if (oneSetWidth > 0) {
          if (isDraggingRef.current) {
            // handled by mousemove
          } else if (Math.abs(velocityRef.current) > 0.15) {
            el.scrollLeft += velocityRef.current;
            velocityRef.current *= 0.92;
          } else if (!isPausedRef.current) {
            el.scrollLeft += 0.85;
          }

          if (el.scrollLeft >= oneSetWidth * 2) {
            el.scrollLeft -= oneSetWidth;
          } else if (el.scrollLeft <= oneSetWidth * 0.25) {
            el.scrollLeft += oneSetWidth;
          }
        }

        // Sculptural 3D cylindrical arc perspective (Video 1 elevated)
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const halfWidth = Math.max(rect.width / 2, 1);

        for (let i = 0; i < cardRefs.current.length; i++) {
          const card = cardRefs.current[i];
          if (!card) continue;
          const cardRect = card.getBoundingClientRect();
          const cardCenter = cardRect.left + cardRect.width / 2;
          const rawNorm = (cardCenter - centerX) / halfWidth;
          const norm = Math.max(-1.25, Math.min(1.25, rawNorm));
          const absNorm = Math.abs(norm);

          const hoverTilt =
            hoveredCardRef.current && hoveredCardRef.current.idx === i
              ? hoveredCardRef.current
              : null;

          const baseRotateY = -norm * 29;
          const rotateY = baseRotateY + (hoverTilt ? hoverTilt.ry : 0);
          const rotateX = hoverTilt ? hoverTilt.rx : 0;
          const scale =
            (1 - absNorm * 0.1) * (hoverTilt ? 1.03 : 1);
          const translateZ = -absNorm * absNorm * 72 + (hoverTilt ? 18 : 0);
          const translateY = absNorm * absNorm * 10;
          const opacity = Math.max(0.5, 1 - absNorm * 0.28);

          card.style.transform = `perspective(1600px) translate3d(0, ${translateY.toFixed(1)}px, ${translateZ.toFixed(1)}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          card.style.opacity = opacity.toFixed(3);
        }
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const nudge = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * 360, behavior: "smooth" });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    const track = trackRef.current;
    if (!track) return;
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    dragStartXRef.current = e.pageX;
    lastDragXRef.current = e.pageX;
    dragScrollLeftRef.current = track.scrollLeft;
    velocityRef.current = 0;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    const dx = e.pageX - dragStartXRef.current;
    if (Math.abs(dx) > 5) dragMovedRef.current = true;
    velocityRef.current = (lastDragXRef.current - e.pageX) * 0.7;
    lastDragXRef.current = e.pageX;
    trackRef.current.scrollLeft = dragScrollLeftRef.current - dx;
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  const handleCardPointerMove = (
    idx: number,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    hoveredCardRef.current = { idx, rx: -ny * 8, ry: nx * 10 };
  };

  return (
    <section
      id="selection"
      className="relative overflow-hidden bg-[#F8F7F4] py-20 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-10 flex max-w-[1440px] items-end justify-between px-6 sm:mb-14 sm:px-10 lg:px-14"
      >
        <div>
          <p className="text-[11px] font-normal tracking-[0.22em] uppercase text-[#8A8780]">
            Sélection
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => nudge(-1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-[#141413]/70 transition-colors hover:border-black/30 hover:text-[#141413]"
            aria-label="Images précédentes"
          >
            <ChevronLeft className="h-4 w-4 stroke-[1.5]" />
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-[#141413]/70 transition-colors hover:border-black/30 hover:text-[#141413]"
            aria-label="Images suivantes"
          >
            <ChevronRight className="h-4 w-4 stroke-[1.5]" />
          </button>
        </div>
      </motion.div>

      {/* Sculptural 3D Curved Horizontal Carousel Track — pure photography */}
      <div
        ref={trackRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          setIsPaused(false);
          isDraggingRef.current = false;
          hoveredCardRef.current = null;
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        className="no-scrollbar flex cursor-grab items-center gap-5 overflow-x-auto px-8 py-8 active:cursor-grabbing sm:gap-7 sm:py-10"
        style={{ perspective: "1600px", transformStyle: "preserve-3d" }}
      >
        {LOOP_ITEMS.map((photo, idx) => (
          <button
            key={`${photo.id}-${idx}`}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            data-cursor="view"
            type="button"
            onMouseMove={(e) => handleCardPointerMove(idx, e)}
            onMouseLeave={() => {
              if (hoveredCardRef.current?.idx === idx) {
                hoveredCardRef.current = null;
              }
            }}
            onClick={() => {
              if (!dragMovedRef.current) onSelectPhoto(photo);
            }}
            className="group relative aspect-[3/4] w-[220px] shrink-0 overflow-hidden rounded-[22px] bg-[#E8E5DE] shadow-[0_24px_54px_-22px_rgba(20,20,19,0.28)] transition-shadow duration-300 hover:shadow-[0_34px_68px_-18px_rgba(20,20,19,0.38)] focus:outline-none sm:w-[275px] md:w-[304px]"
            style={{ willChange: "transform, opacity" }}
            aria-label={`Voir ${photo.title}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 640px) 220px, 304px"
              draggable={false}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          </button>
        ))}
      </div>
    </section>
  );
}
