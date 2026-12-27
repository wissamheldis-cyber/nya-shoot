import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface LegalShellProps {
  eyebrow: string;
  title: string;
  updatedAt: string;
  children: React.ReactNode;
}

export function LegalShell({
  eyebrow,
  title,
  updatedAt,
  children,
}: LegalShellProps) {
  return (
    <div className="min-h-screen bg-[#070707] text-[#F7F6F3] flex flex-col">
      <Header />
      <main className="flex-1 pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-[family-name:var(--font-jetbrains-mono)] text-xs uppercase tracking-[0.2em] text-white/55 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Retour au portfolio
          </Link>

          <p className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.25em] text-white/45 mb-3">
            {eyebrow}
          </p>
          <h1 className="font-[family-name:var(--font-syne)] text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F7F6F3]">
            {title}
          </h1>
          <p className="mt-3 font-[family-name:var(--font-jetbrains-mono)] text-xs text-white/45">
            Dernière mise à jour : {updatedAt}
          </p>

          <div className="mt-10 space-y-8 text-sm sm:text-base leading-relaxed text-white/75 [&_h2]:font-[family-name:var(--font-syne)] [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#F7F6F3] [&_h2]:mb-3 [&_strong]:text-white [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5">
            {children}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
