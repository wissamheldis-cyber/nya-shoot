"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/site";

interface PreloaderProps {
  onComplete: () => void;
}

const FLASH_FRAMES = [
  "/images/mode/mode-03-metro-editorial-bleu.webp",
  "/images/mariage/mariage-06-portrait-maries.webp",
  "/images/pilates/pilates-01-gotham-portrait.webp",
  "/images/lifestyle/lifestyle-01-nuit-paris-flash.webp",
];

export function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [frameIdx, setFrameIdx] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setProgress(100);
      const t = window.setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 220);
      return () => window.clearTimeout(t);
    }

    const duration = 1750; // ~1.75s count + 0.65s curtain lift = ~2.0s perceived load
    const start = performance.now();
    let rafId = 0;
    let done = false;

    const frameTimer = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % FLASH_FRAMES.length);
    }, 340);

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Smooth expo-out acceleration curve
      const eased = t < 1 ? 1 - Math.pow(1 - t, 2.4) : 1;
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else if (!done) {
        done = true;
        window.clearInterval(frameTimer);
        window.setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 160);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(frameTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="nya-preloader"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-[#0B0B0C] text-[#F8F7F4]"
          aria-hidden="true"
        >
          {/* Architectural 4-column hairline grid matching the Hero underneath */}
          <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]">
            <div className="grid h-full grid-cols-2 md:grid-cols-4">
              <div className="border-r border-white/[0.08]" />
              <div className="hidden border-r border-white/[0.08] md:block" />
              <div className="hidden border-r border-white/[0.08] md:block" />
              <div />
            </div>
          </div>

          {/* Top bar */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 pt-7 sm:px-10 lg:px-14">
            <span className="text-[11px] font-normal tracking-[0.24em] uppercase text-white/80">
              {SITE_CONFIG.brandName}
            </span>
            <span className="text-[11px] font-light tracking-[0.22em] uppercase text-white/45">
              Paris
            </span>
          </div>

          {/* Center contact-sheet editorial flash frame */}
          <div className="relative z-10 flex flex-col items-center justify-center px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-[185px] w-[142px] overflow-hidden rounded-[14px] bg-[#18181A] ring-1 ring-white/15 sm:h-[225px] sm:w-[172px]"
            >
              {FLASH_FRAMES.map((src, idx) => (
                <div
                  key={src}
                  className={`absolute inset-0 transition-opacity duration-200 ${
                    idx === frameIdx ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    priority
                    sizes="180px"
                    className="object-cover"
                  />
                </div>
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-5 text-[11px] font-light tracking-[0.28em] uppercase text-white/55"
            >
              Portfolio Photographique
            </motion.p>
          </div>

          {/* Bottom bar: sleek tabular counter + hairline progress */}
          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-8 sm:px-10 lg:px-14">
            <div className="flex items-end justify-between">
              <span className="text-[11px] font-light tracking-[0.2em] uppercase text-white/40">
                {SITE_CONFIG.handle}
              </span>
              <span className="font-display text-4xl font-light tabular-nums tracking-[-0.04em] text-white sm:text-6xl">
                {String(progress).padStart(2, "0")}
              </span>
            </div>

            <div className="mt-4 h-[1px] w-full overflow-hidden bg-white/10">
              <div
                className="h-full bg-white/85 transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
