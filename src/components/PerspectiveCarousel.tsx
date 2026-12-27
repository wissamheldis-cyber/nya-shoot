"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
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

// Tripled for seamless infinite horizontal looping
const LOOP_ITEMS = [...FEATURED_PHOTOS, ...FEATURED_PHOTOS, ...FEATURED_PHOTOS];

export function PerspectiveCarousel({
  onSelectPhoto,
}: PerspectiveCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [isPaused, setIsPaused] = useState(false);
  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragScrollLeftRef = useRef(0);
  const dragMovedRef = useRef(false);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Start in the middle set so user can scroll infinitely in either direction
    const initScroll = () => {
      const oneSetWidth = track.scrollWidth / 3;
      if (oneSetWidth > 0) {
        track.scrollLeft = oneSetWidth;
      }
    };
    initScroll();

    let rafId = 0;
    const step = () => {
      const el = trackRef.current;
      if (el) {
        const oneSetWidth = el.scrollWidth / 3;
        if (oneSetWidth > 0) {
          if (!isPausedRef.current && !isDraggingRef.current) {
            el.scrollLeft += 0.65;
          }
          // Seamless wrap
          if (el.scrollLeft >= oneSetWidth * 2) {
            el.scrollLeft -= oneSetWidth;
          } else if (el.scrollLeft <= oneSetWidth * 0.25) {
            el.scrollLeft += oneSetWidth;
          }
        }

        // Apply true 3D perspective curve relative to viewport center (Video 1)
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const halfWidth = Math.max(rect.width / 2, 1);

        for (let i = 0; i < cardRefs.current.length; i++) {
          const card = cardRefs.current[i];
          if (!card) continue;
          const cardRect = card.getBoundingClientRect();
          const cardCenter = cardRect.left + cardRect.width / 2;
          const rawNorm = (cardCenter - centerX) / halfWidth;
          const norm = Math.max(-1.2, Math.min(1.2, rawNorm));
          const absNorm = Math.abs(norm);

          const rotateY = -norm * 24;
          const scale = 1 - absNorm * 0.085;
          const translateZ = -absNorm * 48;
          const opacity = Math.max(0.55, 1 - absNorm * 0.26);

          card.style.transform = `perspective(1100px) translateZ(${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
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
    track.scrollBy({ left: direction * 340, behavior: "smooth" });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    const track = trackRef.current;
    if (!track) return;
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    dragStartXRef.current = e.pageX;
    dragScrollLeftRef.current = track.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    const dx = e.pageX - dragStartXRef.current;
    if (Math.abs(dx) > 5) dragMovedRef.current = true;
    trackRef.current.scrollLeft = dragScrollLeftRef.current - dx;
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <section
      id="selection"
      className="relative overflow-hidden bg-[#F8F7F4] py-20 sm:py-28"
    >
      <div className="mx-auto mb-10 flex max-w-[1440px] items-end justify-between px-6 sm:mb-14 sm:px-10 lg:px-14">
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
      </div>

      {/* 3D Curved Horizontal Carousel Track — pure photography, zero overlays */}
      <div
        ref={trackRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          setIsPaused(false);
          isDraggingRef.current = false;
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        className="no-scrollbar flex cursor-grab items-center gap-5 overflow-x-auto px-8 py-6 active:cursor-grabbing sm:gap-7 sm:py-8"
        style={{ perspective: "1200px" }}
      >
        {LOOP_ITEMS.map((photo, idx) => (
          <button
            key={`${photo.id}-${idx}`}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            type="button"
            onClick={() => {
              if (!dragMovedRef.current) onSelectPhoto(photo);
            }}
            className="group relative aspect-[3/4] w-[220px] shrink-0 overflow-hidden rounded-[20px] bg-[#E8E5DE] shadow-[0_18px_42px_-20px_rgba(20,20,19,0.22)] transition-shadow duration-300 hover:shadow-[0_26px_54px_-18px_rgba(20,20,19,0.34)] focus:outline-none sm:w-[275px] md:w-[300px]"
            style={{ willChange: "transform, opacity" }}
            aria-label={`Voir ${photo.title}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 640px) 220px, 300px"
              draggable={false}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>
    </section>
  );
}
