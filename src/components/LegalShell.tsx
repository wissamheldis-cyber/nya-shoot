import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

interface LegalShellProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  updatedAt: string;
  children: React.ReactNode;
}

export function LegalShell({
  eyebrow,
  title,
  subtitle,
  updatedAt,
  children,
}: LegalShellProps) {
  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#141413]">
      <header className="border-b border-black/[0.08] bg-[#F8F7F4]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[12px] font-normal tracking-[0.14em] uppercase text-[#66645F] transition-colors hover:text-[#141413]"
          >
            <ArrowLeft className="h-3.5 w-3.5 stroke-[1.5]" />
            Retour au portfolio
          </Link>
          <span className="text-[12px] font-normal tracking-[0.22em] uppercase text-[#141413]">
            {SITE_CONFIG.brandName}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-16 sm:py-24">
        <p className="text-[11px] font-normal tracking-[0.2em] uppercase text-[#8A8780]">
          {eyebrow ? `${eyebrow} · ` : ""}Mise à jour {updatedAt}
        </p>
        <h1 className="mt-4 font-display text-3xl font-light tracking-[-0.025em] text-[#141413] sm:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-[15px] font-light leading-relaxed text-[#66645F]">
            {subtitle}
          </p>
        )}

        <div className="mt-12 space-y-10 border-t border-black/[0.08] pt-10 text-[14px] font-light leading-[1.8] text-[#3E3C38] [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-lg [&_h2]:font-normal [&_h2]:text-[#141413] [&_strong]:font-medium [&_strong]:text-[#141413]">
          {children}
        </div>
      </main>
    </div>
  );
}
