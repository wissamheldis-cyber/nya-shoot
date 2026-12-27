"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function EditorialCursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<"default" | "view" | "link">("default");
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 420, damping: 34, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 420, damping: 34, mass: 0.45 });

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setMode("default");
        return;
      }
      if (target.closest("[data-cursor='view']")) {
        setMode("view");
      } else if (target.closest("a, button")) {
        setMode("link");
      } else {
        setMode("default");
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  const size = mode === "view" ? 64 : mode === "link" ? 36 : 22;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={`pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full border transition-colors duration-200 ${
        mode === "view"
          ? "border-[#141413]/80 bg-[#141413]/85 text-[#F8F7F4] backdrop-blur-sm"
          : "border-[#141413]/35 bg-transparent mix-blend-difference border-white/75"
      }`}
    >
      {mode === "view" && (
        <span className="text-[9px] font-medium tracking-[0.22em] uppercase">
          Voir
        </span>
      )}
    </motion.div>
  );
}
