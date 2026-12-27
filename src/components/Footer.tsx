"use client";

import Link from "next/link";
import { SITE_CONFIG } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  const handleOpenCookiePreferences = () => {
    window.dispatchEvent(new CustomEvent("nya-open-cookie-banner"));
  };

  return (
    <footer className="border-t border-black/[0.08] bg-[#F8F7F4] py-10 text-[#66645F]">
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 px-6 text-[12px] sm:px-10 md:flex-row md:items-center lg:px-14">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="font-normal tracking-[0.18em] uppercase text-[#141413]">
            {SITE_CONFIG.brandName}
          </span>
          <span className="text-[#96938C]">·</span>
          <span className="font-light">
            © {year} — {SITE_CONFIG.location}
          </span>
        </div>

        <nav
          aria-label="Liens légaux"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 font-light"
        >
          <Link
            href="/mentions-legales"
            className="transition-colors hover:text-[#141413]"
          >
            Mentions légales
          </Link>
          <Link
            href="/politique-de-confidentialite"
            className="transition-colors hover:text-[#141413]"
          >
            Confidentialité
          </Link>
          <Link href="/cgv" className="transition-colors hover:text-[#141413]">
            CGV
          </Link>
          <button
            type="button"
            onClick={handleOpenCookiePreferences}
            className="transition-colors hover:text-[#141413]"
          >
            Cookies
          </button>
        </nav>
      </div>
    </footer>
  );
}
