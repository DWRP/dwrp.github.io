import { Heart } from "lucide-react";
import { YearText } from "@/components/LiveText";
import { getIndexCopy } from "@/i18n/content";
import type { AppLocale } from "@/i18n/routing";

export default async function Footer({ locale }: { locale: AppLocale }) {
  const t = await getIndexCopy(locale);

  return (
    <footer className="w-full border-t bg-muted/50 px-4 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] md:px-6">
      <div className="container mx-auto">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="text-center md:text-left">
            <p className="text-sm text-muted-foreground">
              <YearText template={t.raw("footer.rights") as string} />
            </p>
            <p className="mt-1 flex items-center justify-center gap-1 text-xs text-muted-foreground md:justify-start">
              {t("footer.built")}
              <Heart className="h-3 w-3 fill-current text-accent" aria-hidden />
              {t("footer.and")} {t("footer.madeWith")}
            </p>
          </div>
          <nav className="flex gap-4" aria-label={t("nav.footerNav")}>
            <a
              href="#about"
              className="rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {t("nav.about")}
            </a>
            <a
              href="#projects"
              className="rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {t("nav.projects")}
            </a>
            <a
              href="#contact"
              className="rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {t("nav.contact")}
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
