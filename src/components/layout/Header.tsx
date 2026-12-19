"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { type Locale, locales } from "@/locales";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useActiveNav } from "@/components/providers/ActiveNavProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import {
  LOCALE_CHANGE_EVENT,
  LOCALE_STORAGE_KEY,
  localeDocumentTitles,
} from "@/lib/localeRedirect";
import { siteConfig } from "@/lib/siteConfig";

const NAV_LINKS = [
  "about",
  "experience",
  "skills",
  "education",
  "projects",
  "contact",
] as const;

const NAV_LINK_CLASS =
  "rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Header() {
  const t = useTranslations("Index");
  const locale = useLocale() as Locale;
  const { activeMenu, setActiveMenu } = useActiveNav();
  const { isDarkMode, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const closeMenu = () => setIsMenuOpen(false);
  const toggleMenu = () => setIsMenuOpen((open) => !open);

  useEffect(() => {
    if (!isMenuOpen) return;

    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((element) => !element.hasAttribute("disabled"));

      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const checkActiveLink = (link: string) =>
    activeMenu === link
      ? "text-primary font-semibold"
      : "text-foreground/80";

  const updateActiveLink = (link?: string) => setActiveMenu(link || "");

  const changeLanguage = (nextLocale: Locale) => {
    if (nextLocale === locale) return;
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // ignore
    }
    document.documentElement.lang = nextLocale;
    document.documentElement.dataset.locale = nextLocale;
    document.title = localeDocumentTitles[nextLocale];
    window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
  };

  return (
    <>
      {isMenuOpen && (
        <button
          type="button"
          className="fixed inset-0 z-[90] bg-black/50 lg:hidden"
          aria-label={t("nav.closeMenu")}
          onClick={closeMenu}
        />
      )}

      <header className="fixed z-50 flex h-14 w-full items-center justify-between gap-2 border-b border-border/80 bg-background/90 px-3 pt-[env(safe-area-inset-top)] backdrop-blur-md sm:px-4 lg:px-6">
        <a
          className="flex items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          href="#home"
          aria-label={siteConfig.name}
          onClick={() => updateActiveLink()}
        >
          <Image
            src="/dwrp.svg"
            alt=""
            width={40}
            height={40}
            aria-hidden
            priority
          />
          <span className="font-display ml-2 hidden font-bold tracking-tight xl:inline">
            {siteConfig.name}
          </span>
        </a>

        <nav
          className="ml-auto hidden gap-4 lg:flex xl:gap-6"
          aria-label={t("nav.primaryNav")}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              className={`${NAV_LINK_CLASS} ${checkActiveLink(link)}`}
              href={`#${link}`}
              onClick={() => updateActiveLink(link)}
            >
              {t(`nav.${link}`)}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2 lg:ml-4">
          <Select
            key={locale}
            value={locale}
            onValueChange={(value) => changeLanguage(value as Locale)}
          >
            <SelectTrigger
              className="w-[7.25rem] sm:w-32"
              aria-label={t("nav.language")}
            >
              <SelectValue placeholder={t("nav.language")} />
            </SelectTrigger>
            <SelectContent>
              {locales.map((item) => (
                <SelectItem value={item} key={item}>
                  {t(`nav.locales.${item}`)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={
              isDarkMode ? t("switchToLightMode") : t("switchToDarkMode")
            }
          >
            {isDarkMode ? (
              <Sun className="h-5 w-5" aria-hidden />
            ) : (
              <Moon className="h-5 w-5" aria-hidden />
            )}
          </Button>
          <Button
            ref={menuButtonRef}
            variant="ghost"
            size="icon"
            className="flex items-center justify-center lg:hidden"
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls={menuId}
            aria-label={isMenuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" aria-hidden />
            ) : (
              <Menu className="h-5 w-5" aria-hidden />
            )}
          </Button>
        </div>
      </header>

      <div
        ref={dialogRef}
        id={menuId}
        role="dialog"
        aria-modal="true"
        aria-label={t("nav.mobileNav")}
        hidden={!isMenuOpen}
        className={`fixed inset-y-0 right-0 z-[100] h-dvh w-[min(16rem,85vw)] transform overflow-y-auto overscroll-contain bg-background shadow-lg transition-transform duration-300 ease-in-out lg:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={closeMenu}
          className="absolute top-4 right-4 rounded-md p-2 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          aria-label={t("nav.closeMenu")}
        >
          <X className="h-5 w-5" aria-hidden />
        </button>
        <nav
          className="mt-8 flex flex-col items-start space-y-4 p-4"
          aria-label={t("nav.mobileNav")}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              className={`${NAV_LINK_CLASS} ${checkActiveLink(link)}`}
              href={`#${link}`}
              onClick={() => {
                updateActiveLink(link);
                closeMenu();
              }}
            >
              {t(`nav.${link}`)}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
