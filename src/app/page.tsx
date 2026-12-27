import React from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PortfolioExperience } from "@/components/PortfolioExperience";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#070707] text-[#F7F6F3]">
      <Header />
      <main>
        <Hero />
        <PortfolioExperience />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
