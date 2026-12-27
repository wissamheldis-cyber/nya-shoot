"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

interface HeroProps {
  revealed: boolean;
}

export function Hero({ revealed }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Scroll-linked parallax on the full-bleed Hero photograph
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const bgScaleScroll = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  // Subtle magnetic pull on the circular Discover button
  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const smoothMagX = useSpring(magX, { stiffness: 260, damping: 20 });
  const smoothMagY = useSpring(magY, { stiffness: 260, damping: 20 });

  const handleMagneticMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    magX.set(dx * 0.24);
    magY.set(dy * 0.24);
  };

  const handleMagneticLeave = () => {
    magX.set(0);
    magY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative h-[100svh] min-h-[660px] w-full overflow-hidden bg-[#141413] text-white"
    >
      {/* Full-bleed editorial photograph with cinematic preloader scale-out + scroll parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScaleScroll }}
        className="absolute inset-0 will-change-transform"
      >
        <motion.div
          initial={{ scale: 1.09 }}
          animate={{ scale: revealed ? 1 : 1.09 }}
          transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full w-full"
        >
          <Image
            src={SITE_CONFIG.hero.backgroundImage}
            alt="NYA SHOOT — Photographie éditoriale à Paris"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_38%]"
          />
        </motion.div>
        {/* Natural legibility vignette only where text sits */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/25" />
      </motion.div>

      {/* Subtle 4-column vertical hairline grid (Alina Kovaleva signature) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]"
      >
        <div className="grid h-full grid-cols-2 md:grid-cols-4">
          <div className="border-r border-white/[0.16]" />
          <div className="hidden border-r border-white/[0.16] md:block" />
          <div className="hidden border-r border-white/[0.16] md:block" />
          <div />
        </div>
      </div>

      {/* Editorial Hero Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-6 pb-10 pt-24 sm:px-10 sm:pb-14 lg:px-14"
      >
        <div />

        {/* Mid-left understated editorial statement with masked reveal */}
        <div className="max-w-[300px] sm:max-w-[330px]">
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: "100%", opacity: 0 }}
              animate={revealed ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
              transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="text-[13px] font-light leading-relaxed tracking-[0.02em] text-white/90 sm:text-[14px]"
            >
              {SITE_CONFIG.hero.statementLine1}
            </motion.p>
          </div>
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: "100%", opacity: 0 }}
              animate={revealed ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
              transition={{ duration: 0.85, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="text-[13px] font-light leading-relaxed tracking-[0.02em] text-white/70 sm:text-[14px]"
            >
              {SITE_CONFIG.hero.statementLine2}
            </motion.p>
          </div>
        </div>

        {/* Bottom row: magnetic circular scroll button + masked large editorial title */}
        <div className="flex items-end justify-between gap-6">
          <motion.a
            href="#selection"
            style={{ x: smoothMagX, y: smoothMagY }}
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
            initial={{ opacity: 0, y: 12 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.9, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="group flex flex-col items-center gap-2.5 text-white/80 transition-colors hover:text-white md:ml-[24%]"
            aria-label="Découvrir le portfolio"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/35 backdrop-blur-[2px] transition-all duration-300 group-hover:scale-105 group-hover:border-white/80">
              <motion.span
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown className="h-4 w-4 stroke-[1.25]" />
              </motion.span>
            </span>
            <span className="text-[10px] font-normal tracking-[0.22em] uppercase text-white/70 group-hover:text-white">
              Découvrir
            </span>
          </motion.a>

          <h1 className="font-display text-right text-[clamp(3.25rem,8.5vw,7.5rem)] font-light leading-[0.88] tracking-[-0.03em] text-white">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "105%" }}
                animate={revealed ? { y: "0%" } : { y: "105%" }}
                transition={{ duration: 0.95, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                NYA
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "105%" }}
                animate={revealed ? { y: "0%" } : { y: "105%" }}
                transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                SHOOT
              </motion.span>
            </span>
          </h1>
        </div>
      </motion.div>
    </section>
  );
}
