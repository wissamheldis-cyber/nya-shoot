"use client";

import { useCallback, useState } from "react";
import type { ServiceCategoryId } from "@/data/site";
import type { GalleryPhoto } from "@/data/galleries";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PerspectiveCarousel } from "@/components/PerspectiveCarousel";
import { ServicesVortex } from "@/components/ServicesVortex";
import { ShowcaseGallery } from "@/components/ShowcaseGallery";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export function PortfolioExperience() {
  const [activeCategory, setActiveCategory] = useState<
    ServiceCategoryId | "all"
  >("all");
  const [focusPhotoId, setFocusPhotoId] = useState<string | null>(null);

  const scrollToGallery = useCallback(() => {
    const el = document.getElementById("galerie");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleSelectService = useCallback(
    (category: ServiceCategoryId) => {
      setFocusPhotoId(null);
      setActiveCategory(category);
      scrollToGallery();
    },
    [scrollToGallery]
  );

  const handleSelectCarouselPhoto = useCallback(
    (photo: GalleryPhoto) => {
      setActiveCategory(photo.category);
      setFocusPhotoId(photo.id);
      scrollToGallery();
    },
    [scrollToGallery]
  );

  const handleClearFocusPhoto = useCallback(() => {
    setFocusPhotoId(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#141413]">
      <Header />
      <main>
        <Hero />
        <PerspectiveCarousel onSelectPhoto={handleSelectCarouselPhoto} />
        <ServicesVortex
          activeCategory={activeCategory}
          onSelectService={handleSelectService}
        />
        <ShowcaseGallery
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          focusPhotoId={focusPhotoId}
          onClearFocusPhoto={handleClearFocusPhoto}
        />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
