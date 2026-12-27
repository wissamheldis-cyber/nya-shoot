"use client";

import React, { useState, useCallback, useEffect } from "react";
import { PerspectiveCarousel } from "./PerspectiveCarousel";
import { ServicesVortex } from "./ServicesVortex";
import { ShowcaseGallery } from "./ShowcaseGallery";
import { SERVICES, type ServiceCategoryId } from "@/data/site";

const VALID_IDS = new Set<string>(SERVICES.map((s) => s.id));

export function PortfolioExperience() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryId | "all">("all");
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const svc = params.get("service");
    if (svc && VALID_IDS.has(svc)) {
      setActiveCategory(svc as ServiceCategoryId);
    }
  }, []);

  const scrollToGallery = () => {
    const el = document.getElementById("galerie");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSelectService = useCallback((category: ServiceCategoryId) => {
    setActiveCategory(category);
    setSelectedPhotoId(null);
    scrollToGallery();
  }, []);

  const handleSelectPhoto = useCallback(
    (category: ServiceCategoryId, photoId: string) => {
      setActiveCategory(category);
      setSelectedPhotoId(photoId);
      scrollToGallery();
    },
    []
  );

  const handleClearSelectedPhoto = useCallback(() => {
    setSelectedPhotoId(null);
  }, []);

  return (
    <>
      <PerspectiveCarousel onSelectPhoto={handleSelectPhoto} />
      <ServicesVortex
        activeCategory={activeCategory}
        onSelectService={handleSelectService}
      />
      <ShowcaseGallery
        activeCategory={activeCategory}
        onChangeCategory={setActiveCategory}
        selectedPhotoId={selectedPhotoId}
        onClearSelectedPhoto={handleClearSelectedPhoto}
      />
    </>
  );
}
