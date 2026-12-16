"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type FadeInViewProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

type Phase = "static" | "wait" | "shown";

/**
 * First paint is the static HTML. Off-screen blocks fade in only after
 * hydration, once they enter the viewport.
 */
export function FadeInView({ children, className, delay = 0 }: FadeInViewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [phase, setPhase] = useState<Phase>("static");

  useEffect(() => {
    if (reduced) return;
    const element = ref.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
    if (inView) {
      setPhase("shown");
      return;
    }

    setPhase("wait");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setPhase("shown");
        observer.disconnect();
      },
      { threshold: 0.12 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [reduced]);

  const style =
    phase === "wait"
      ? { opacity: 0, transform: "translateY(24px)" }
      : phase === "shown"
        ? {
            opacity: 1,
            transform: "none",
            transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
          }
        : undefined;

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
