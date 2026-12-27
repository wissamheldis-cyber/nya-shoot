"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Zap,
  Pause,
  Grid,
} from "lucide-react";
import { SERVICES, type ServiceCategoryId } from "@/data/site";
import {
  GALLERY_PHOTOS,
  getPhotosByCategory,
  getCategoryCount,
  type GalleryPhoto,
} from "@/data/galleries";

interface ShowcaseGalleryProps {
  activeCategory: ServiceCategoryId | "all";
  onChangeCategory: (cat: ServiceCategoryId | "all") => void;
  selectedPhotoId: string | null;
  onClearSelectedPhoto: () => void;
}

export function ShowcaseGallery({
  activeCategory,
  onChangeCategory,
  selectedPhotoId,
  onClearSelectedPhoto,
}: ShowcaseGalleryProps) {
  const photos: GalleryPhoto[] = getPhotosByCategory(activeCategory);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [rapidMode, setRapidMode] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  // Sync index when category changes or specific photo is requested
  useEffect(() => {
    if (selectedPhotoId) {
      const idx = photos.findIndex((p) => p.id === selectedPhotoId);
      if (idx !== -1) {
        setCurrentIndex(idx);
        onClearSelectedPhoto();
        return;
      }
    }
    setCurrentIndex(0);
  }, [activeCategory, selectedPhotoId, photos, onClearSelectedPhoto]);

  const safeIndex = currentIndex < photos.length ? currentIndex : 0;
  const activePhoto = photos[safeIndex] ?? GALLERY_PHOTOS[0];

  const goNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  }, [photos.length]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, [photos.length]);

  // Rapid Showcase Mode (faithful to Ref Video 3 — snappy Jitter Showcase cadence)
  useEffect(() => {
    if (!rapidMode || lightboxOpen) return;
    const id = setInterval(goNext, 1150);
    return () => clearInterval(id);
  }, [rapidMode, lightboxOpen, goNext]);

  // Keyboard navigation when lightbox is open
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      else if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxOpen, goNext, goPrev]);

  const activeServiceMeta =
    activeCategory === "all"
      ? null
      : SERVICES.find((s) => s.id === activeCategory);

  return (
    <section
      id="galerie"
      className="relative py-20 sm:py-28 bg-[#070707] border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Rapid Showcase toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.26em] text-white/50 mb-2">
              02 — GALERIE DYNAMIQUE · SHOWCASE
            </p>
            <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#F7F6F3]">
              {activeServiceMeta ? activeServiceMeta.label : "TOUTES LES SÉRIES"}
            </h2>
            {activeServiceMeta && (
              <p className="mt-2 text-sm text-white/60 max-w-xl">
                {activeServiceMeta.description}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3 self-start md:self-end">
            <button
              type="button"
              onClick={() => setRapidMode((v) => !v)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.16em] transition-all cursor-pointer ${
                rapidMode
                  ? "bg-[#F7F6F3] text-[#070707] border-[#F7F6F3]"
                  : "bg-white/5 text-white/80 border-white/15 hover:bg-white/10"
              }`}
            >
              {rapidMode ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  Stop Showcase
                </>
              ) : (
                <>
                  <Zap className="w-3.5 h-3.5" />
                  Mode Showcase
                </>
              )}
            </button>
          </div>
        </div>

        {/* Category Filter Pills (clean horizontal scroll on iPhone) */}
        <div
          role="tablist"
          aria-label="Filtrer par catégorie de shooting"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-8"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => onChangeCategory("all")}
            className={`shrink-0 rounded-full px-4 py-2 font-[family-name:var(--font-jetbrains-mono)] text-xs uppercase tracking-[0.16em] transition-all cursor-pointer ${
              activeCategory === "all"
                ? "bg-[#F7F6F3] text-[#070707] font-semibold"
                : "border border-white/15 bg-white/5 text-white/70 hover:text-white hover:border-white/30"
            }`}
          >
            Tous ({GALLERY_PHOTOS.length})
          </button>
          {SERVICES.map((service) => {
            const count = getCategoryCount(service.id);
            const selected = activeCategory === service.id;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onChangeCategory(service.id)}
                className={`shrink-0 rounded-full px-4 py-2 font-[family-name:var(--font-jetbrains-mono)] text-xs uppercase tracking-[0.16em] transition-all cursor-pointer ${
                  selected
                    ? "bg-[#F7F6F3] text-[#070707] font-semibold"
                    : "border border-white/15 bg-white/5 text-white/70 hover:text-white hover:border-white/30"
                }`}
              >
                {service.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Main Kinetic Showcase Frame (Ref Video 3) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div
            className="lg:col-span-8 relative rounded-[24px] border border-white/15 bg-[#0c0c0e] overflow-hidden min-h-[420px] sm:min-h-[560px] flex items-center justify-center p-4 sm:p-8"
            onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStartX === null) return;
              const delta = e.changedTouches[0].clientX - touchStartX;
              if (delta > 40) goPrev();
              else if (delta < -40) goNext();
              setTouchStartX(null);
            }}
          >
            {/* Subtle editorial background glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05),transparent_70%)]"
            />

            {/* Snappy kinetic card stack transition */}
            <div className="relative w-full h-[380px] sm:h-[500px] flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="popLayout" custom={direction}>
                <motion.div
                  key={activePhoto.id}
                  custom={direction}
                  initial={{
                    opacity: 0,
                    x: direction > 0 ? 110 : -110,
                    scale: 0.9,
                    rotate: direction > 0 ? 2.5 : -2.5,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    rotate: 0,
                  }}
                  exit={{
                    opacity: 0,
                    x: direction > 0 ? -110 : 110,
                    scale: 0.9,
                    rotate: direction > 0 ? -2.5 : 2.5,
                  }}
                  transition={{
                    duration: 0.34,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative max-h-full max-w-full flex items-center justify-center"
                >
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    onClick={() => setLightboxOpen(true)}
                    className="max-h-[370px] sm:max-h-[490px] w-auto max-w-full rounded-[16px] object-contain shadow-[0_24px_80px_rgba(0,0,0,0.9)] border border-white/15 cursor-zoom-in"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Top-left counter & Top-right fullscreen */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.2em] rounded-full bg-black/65 backdrop-blur-md border border-white/15 px-3 py-1 text-white/90">
                {String(safeIndex + 1).padStart(2, "0")} /{" "}
                {String(photos.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="pointer-events-auto inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                aria-label="Ouvrir en plein écran"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Left/Right Navigation Controls */}
            <button
              type="button"
              onClick={goPrev}
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/65 backdrop-blur-md border border-white/20 text-white hover:bg-[#F7F6F3] hover:text-[#070707] transition-all cursor-pointer"
              aria-label="Photo précédente"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/65 backdrop-blur-md border border-white/20 text-white hover:bg-[#F7F6F3] hover:text-[#070707] transition-all cursor-pointer"
              aria-label="Photo suivante"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Right Metadata & Quick Thumbnail Rail */}
          <div className="lg:col-span-4 rounded-[24px] border border-white/12 bg-[#0c0c0e] p-5 sm:p-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.2em] text-white/50">
                <span>CLICHÉ ACTIF</span>
                <span className="text-white/90">{activePhoto.category}</span>
              </div>
              <h3 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-[#F7F6F3]">
                {activePhoto.title}
              </h3>
              <p className="text-sm text-white/65 leading-relaxed">
                {activePhoto.alt}
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                  <span className="block font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.18em] text-white/40">
                    LIEU / CONTEXTE
                  </span>
                  <span className="mt-1 block text-xs font-medium text-white/90">
                    {activePhoto.location}
                  </span>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                  <span className="block font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.18em] text-white/40">
                    FORMAT
                  </span>
                  <span className="mt-1 block text-xs font-medium text-white/90 uppercase">
                    {activePhoto.orientation === "landscape" ? "Paysage 4:3" : "Portrait 3:4"}
                  </span>
                </div>
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="space-y-3">
              <div className="flex items-center justify-between font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.2em] text-white/45">
                <span className="inline-flex items-center gap-1.5">
                  <Grid className="w-3 h-3" />
                  SÉLECTION RAPIDE
                </span>
                <span>{photos.length} PHOTOS</span>
              </div>
              <div className="grid grid-cols-4 gap-2 max-h-[210px] overflow-y-auto pr-1">
                {photos.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => {
                      setDirection(idx >= safeIndex ? 1 : -1);
                      setCurrentIndex(idx);
                    }}
                    className={`relative aspect-square rounded-lg overflow-hidden border transition-all cursor-pointer ${
                      idx === safeIndex
                        ? "border-white ring-1 ring-white scale-[0.98]"
                        : "border-white/10 opacity-55 hover:opacity-100"
                    }`}
                    aria-label={`Voir ${photo.title}`}
                  >
                    <img
                      src={photo.src}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Full Editorial Grid View of Active Category */}
        <div className="mt-12">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-6">
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs uppercase tracking-[0.2em] text-white/55">
              PLANCHE CONTACT — {activeServiceMeta ? activeServiceMeta.label : "ARCHIVE COMPLÈTE"}
            </span>
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs text-white/45">
              Cliquez pour agrandir
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {photos.map((photo, idx) => (
              <motion.button
                key={photo.id}
                type="button"
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35 }}
                onClick={() => {
                  setCurrentIndex(idx);
                  setLightboxOpen(true);
                }}
                className="group relative aspect-[3/4] rounded-[16px] overflow-hidden border border-white/10 bg-[#111] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3.5">
                  <span className="font-[family-name:var(--font-jetbrains-mono)] text-[9px] uppercase tracking-[0.2em] text-white/75">
                    {photo.category} · {photo.location}
                  </span>
                  <span className="font-[family-name:var(--font-syne)] text-sm font-bold text-white">
                    {photo.title}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <div className="absolute top-4 left-4 right-4 sm:top-6 sm:left-8 sm:right-8 flex items-center justify-between">
              <div className="font-[family-name:var(--font-jetbrains-mono)] text-xs uppercase tracking-[0.2em] text-white/75">
                {activePhoto.category} — {activePhoto.title} ({safeIndex + 1}/{photos.length})
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-white/10 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                aria-label="Fermer le plein écran"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative max-w-5xl max-h-[82vh] flex items-center justify-center">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[80vh] max-w-full rounded-xl object-contain shadow-2xl"
              />
            </div>

            <div className="mt-4 flex items-center gap-4">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.16em] text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Précédent
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.16em] text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                Suivant
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
