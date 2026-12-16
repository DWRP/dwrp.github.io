"use client";

import { useEffect } from "react";
import { LOCALE_CHANGE_EVENT } from "@/lib/localeRedirect";

function applyAnchors() {
  const active = document.documentElement.dataset.locale || "en";

  document.querySelectorAll<HTMLElement>("[data-locale-panel]").forEach((panel) => {
    const on = panel.getAttribute("data-locale-panel") === active;
    panel.querySelectorAll<HTMLElement>("[data-anchor]").forEach((element) => {
      const name = element.dataset.anchor;
      if (!name) return;
      if (on) element.id = name;
      else element.removeAttribute("id");
    });
  });
}

/** Keeps section ids on the visible language so hashes are unique. */
export function LocaleAnchors() {
  useEffect(() => {
    applyAnchors();

    if (location.hash.length > 1) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }

    window.addEventListener(LOCALE_CHANGE_EVENT, applyAnchors);
    return () => window.removeEventListener(LOCALE_CHANGE_EVENT, applyAnchors);
  }, []);

  return null;
}
