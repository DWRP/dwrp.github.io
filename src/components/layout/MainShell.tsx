"use client";

import { useEffect, useRef } from "react";
import { useActiveNav } from "@/components/providers/ActiveNavProvider";
import { anchorProps } from "@/lib/anchors";
import type { Locale } from "@/locales";

function panelIsHidden(node: HTMLElement | null) {
  const panel = node?.closest("[data-locale-panel]");
  if (!(panel instanceof HTMLElement)) return false;
  return getComputedStyle(panel).display === "none";
}

export function MainShell({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: Locale;
}) {
  const { setActiveMenu } = useActiveNav();
  const activeRef = useRef("");
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;

    const sections = Array.from(
      root.querySelectorAll<HTMLElement>("section[data-anchor]")
    );
    if (!sections.length) return;

    const heights = new Map<Element, number>();

    const chooseActive = () => {
      if (panelIsHidden(root)) return;

      let best: HTMLElement | null = null;
      let bestHeight = 0;
      for (const [element, height] of heights) {
        if (height > bestHeight && element instanceof HTMLElement) {
          best = element;
          bestHeight = height;
        }
      }
      if (!best) return;

      const id = best.getAttribute("data-anchor") || "";
      if (!id || id === activeRef.current) return;

      activeRef.current = id;
      window.history.replaceState(null, "", `#${id}`);
      setActiveMenu(id);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRect.height > 0) {
            heights.set(entry.target, entry.intersectionRect.height);
          } else {
            heights.delete(entry.target);
          }
        }
        chooseActive();
      },
      {
        rootMargin: "-15% 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 1],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [setActiveMenu]);

  useEffect(() => {
    if (location.hash && !panelIsHidden(mainRef.current)) {
      const target = document.querySelector(location.hash);
      target?.scrollIntoView({ behavior: "smooth" });
    }

    return () => setActiveMenu("");
  }, [setActiveMenu]);

  return (
    <main
      ref={mainRef}
      {...anchorProps(locale, "main-content")}
      className="mt-14 flex-1"
    >
      {children}
    </main>
  );
}
