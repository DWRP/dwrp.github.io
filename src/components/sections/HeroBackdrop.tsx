"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const float = (duration: number) => ({
  duration,
  repeat: Infinity,
  ease: "easeInOut" as const,
});

export function HeroBackdrop() {
  const reduced = usePrefersReducedMotion();

  return (
    <div className="absolute inset-0" aria-hidden>
      <div className="gradient-primary absolute inset-0" />
      <motion.div
        className="absolute -left-16 top-16 h-72 w-72 rounded-full bg-[hsl(168_70%_72%)]/45 blur-3xl"
        initial={false}
        animate={reduced ? undefined : { x: [0, 48, 0], y: [0, 36, 0] }}
        transition={reduced ? undefined : float(16)}
      />
      <motion.div
        className="absolute -right-10 bottom-8 h-80 w-80 rounded-full bg-[hsl(32_95%_62%)]/40 blur-3xl"
        initial={false}
        animate={reduced ? undefined : { x: [0, -40, 0], y: [0, -28, 0] }}
        transition={reduced ? undefined : float(20)}
      />
      <motion.div
        className="absolute top-1/3 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[hsl(190_80%_74%)]/30 blur-3xl"
        initial={false}
        animate={reduced ? undefined : { x: [0, 24, 0], y: [0, -20, 0] }}
        transition={reduced ? undefined : float(18)}
      />
    </div>
  );
}
