"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { GALLERY_PHOTOS, type GalleryPhoto } from "@/data/galleries";
import { SERVICES, type ServiceCategoryId } from "@/data/site";

interface ShowcaseGalleryProps {
  activeCategory: ServiceCategoryId | "all";
  onCategoryChange: (category: ServiceCategoryId | "all") => void;
  focusPhotoId: string | null;
  onClearFocusPhoto: () => void;
}

const FILTER_TABS: { id: ServiceCategoryId | "all"; label: string }[] = [
  { id: "all", label: "Tous" },
  ...SERVICES.map((s) => ({ id: s.id, label: s.label })),
];

export function ShowcaseGallery({
  activeCategory,
  onCategoryChange,
  focusPhotoId,
  onClearFocusPhoto,
}: ShowcaseGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const filteredPhotos: GalleryPhoto[] = useMemo(() => {
    if (activeCategory === "all") return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const safeIndex =
    filteredPhotos.length > 0
      ? ((currentIndex % filteredPhotos.length) + filteredPhotos.length) %
        filteredPhotos.length
      : 0;

  const activePhoto = filteredPhotos[safeIndex] ?? filteredPhotos[0];

  const handleSelectCategory = useCallback(
    (cat: ServiceCategoryId | "all") => {
      if (cat === activeCategory) return;
      setDirection(1);
      setCurrentIndex(0);
      onCategoryChange(cat);
    },
    [activeCategory, onCategoryChange]
  );

  const prevCategoryRef = useRef(activeCategory);
  useEffect(() => {
    if (prevCategoryRef.current !== activeCategory) {
      prevCategoryRef.current = activeCategory;
      if (!focusPhotoId) {
        setDirection(1);
        setCurrentIndex(0);
      }
    }
  }, [activeCategory, focusPhotoId]);

  useEffect(() => {
    if (!focusPhotoId) return;
    const idx = filteredPhotos.findIndex((p) => p.id === focusPhotoId);
    if (idx >= 0) {
      setDirection(1);
      setCurrentIndex(idx);
      onClearFocusPhoto();
    }
  }, [focusPhotoId, filteredPhotos, onClearFocusPhoto]);

  const handleNext = useCallback(() => {
    if (filteredPhotos.length <= 1) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % filteredPhotos.length);
  }, [filteredPhotos.length]);

  const handlePrev = useCallback(() => {
    if (filteredPhotos.length <= 1) return;
    setDirection(-1);
    setCurrentIndex(
      (prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  const handlePickIndex = useCallback(
    (idx: number) => {
      setDirection(idx >= safeIndex ? 1 : -1);
      setCurrentIndex(idx);
    },
    [safeIndex]
  );

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, handleNext, handlePrev]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 40) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <section
      id="galerie"
      className="border-t border-black/[0.07] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Top row: quiet eyebrow + minimal underlined category filter tabs */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-black/[0.07] pb-6 md:flex-row md:items-end">
          <p className="text-[11px] font-normal tracking-[0.22em] uppercase text-[#8A8780]">
            Galerie
          </p>

          <div
            role="tablist"
            aria-label="Filtrer par catégorie"
            className="no-scrollbar flex items-center gap-6 overflow-x-auto pb-1 sm:gap-8"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectCategory(tab.id)}
                  className={`relative shrink-0 pb-1.5 text-[13px] transition-colors ${
                    isActive
                      ? "font-medium text-[#141413]"
                      : "font-light text-[#78756E] hover:text-[#141413]"
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeGalleryTab"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#141413]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cinema-Grade 3D Card-Stacking Showcase Stage (Video 3 elevated) */}
        {activePhoto && (
          <div className="mx-auto max-w-[820px]">
            <div
              className="relative flex items-center justify-center gap-4 sm:gap-8"
              style={{ perspective: "1400px" }}
            >
              {/* Previous arrow (desktop) */}
              <button
                type="button"
                onClick={handlePrev}
                data-testid="showcase-prev"
                className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/10 text-[#141413]/75 transition-all hover:scale-105 hover:border-black/35 hover:text-[#141413] sm:flex"
                aria-label="Photo précédente"
              >
                <ChevronLeft className="h-5 w-5 stroke-[1.25]" />
              </button>

              {/* Pure-photo 3D perspective stage */}
              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="relative h-[450px] w-full max-w-[440px] overflow-hidden rounded-[20px] bg-[#F3F1EC] shadow-[0_24px_60px_-24px_rgba(20,20,19,0.22)] sm:h-[520px] sm:max-w-[480px]"
                style={{ perspective: "1400px" }}
              >
                <AnimatePresence
                  initial={false}
                  mode="sync"
                  custom={direction}
                >
                  <motion.div
                    key={activePhoto.id}
                    custom={direction}
                    initial={{
                      opacity: 0,
                      x: direction > 0 ? 78 : -78,
                      rotateY: direction > 0 ? 14 : -14,
                      scale: 0.92,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      rotateY: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      x: direction > 0 ? -72 : 72,
                      rotateY: direction > 0 ? -12 : 12,
                      scale: 0.9,
                    }}
                    transition={{
                      duration: 0.36,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-0 h-full w-full"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <Image
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      fill
                      priority
                      sizes="(max-width: 640px) 92vw, 480px"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="absolute right-3.5 top-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-[#141413] backdrop-blur-sm transition-transform hover:scale-105"
                  aria-label="Agrandir la photo"
                >
                  <Maximize2 className="h-3.5 w-3.5 stroke-[1.5]" />
                </button>
              </div>

              {/* Next arrow (desktop) */}
              <button
                type="button"
                onClick={handleNext}
                data-testid="showcase-next"
                className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/10 text-[#141413]/75 transition-all hover:scale-105 hover:border-black/35 hover:text-[#141413] sm:flex"
                aria-label="Photo suivante"
              >
                <ChevronRight className="h-5 w-5 stroke-[1.25]" />
              </button>
            </div>

            {/* Quiet caption & counter bar under the stage */}
            <div className="mx-auto mt-5 flex max-w-[480px] items-center justify-between text-[12px] text-[#66645F]">
              <span className="font-normal text-[#141413]">
                {activePhoto.title}
              </span>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 text-[#141413] sm:hidden"
                  aria-label="Photo précédente"
                >
                  <ChevronLeft className="h-4 w-4 stroke-[1.5]" />
                </button>
                <span
                  data-testid="showcase-counter"
                  className="tabular-nums text-[12px] font-light text-[#8A8780]"
                >
                  {safeIndex + 1} / {filteredPhotos.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 text-[#141413] sm:hidden"
                  aria-label="Photo suivante"
                >
                  <ChevronRight className="h-4 w-4 stroke-[1.5]" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Airy editorial contact sheet grid with staggered subtle reveals */}
        <div className="mt-16 grid grid-cols-2 gap-4 sm:mt-20 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
          {filteredPhotos.map((photo, idx) => {
            const isCurrent = idx === safeIndex;
            return (
              <motion.button
                key={photo.id}
                data-cursor="view"
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min((idx % 4) * 0.06, 0.24),
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                onClick={() => handlePickIndex(idx)}
                className={`group relative aspect-[3/4] overflow-hidden rounded-[12px] bg-[#F3F1EC] transition-all duration-300 focus:outline-none ${
                  isCurrent
                    ? "ring-2 ring-[#141413] ring-offset-2 ring-offset-white"
                    : "opacity-88 hover:opacity-100"
                }`}
                aria-label={`Afficher ${photo.title}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 23vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Pure minimal fullscreen lightbox */}
      <AnimatePresence>
        {lightboxOpen && activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#F8F7F4]/96 p-4 backdrop-blur-md sm:p-10"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-[#141413] transition-colors hover:bg-black/5"
              aria-label="Fermer"
            >
              <X className="h-5 w-5 stroke-[1.5]" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/15 bg-white/80 text-[#141413] hover:bg-white sm:left-8"
              aria-label="Photo précédente"
            >
              <ChevronLeft className="h-5 w-5 stroke-[1.5]" />
            </button>

            <div
              className="relative h-[82vh] w-full max-w-[900px]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/15 bg-white/80 text-[#141413] hover:bg-white sm:right-8"
              aria-label="Photo suivante"
            >
              <ChevronRight className="h-5 w-5 stroke-[1.5]" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
