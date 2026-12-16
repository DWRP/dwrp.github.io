import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { LocaleAnchors } from "@/components/locale/LocaleAnchors";
import { Portfolio } from "@/components/layout/Portfolio";
import { ActiveNavProvider } from "@/components/providers/ActiveNavProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { catalogs } from "@/i18n/catalogs";
import { routing } from "@/i18n/routing";

export default function RootPage() {
  setRequestLocale(routing.defaultLocale);
  return (
    <>
      <LocaleAnchors />
      {routing.locales.map((locale) => (
        <div
          key={locale}
          className="locale-panel"
          data-locale-panel={locale}
          lang={locale}
        >
          <NextIntlClientProvider locale={locale} messages={catalogs[locale]}>
            <ThemeProvider>
              <ActiveNavProvider>
                <Portfolio locale={locale} />
              </ActiveNavProvider>
            </ThemeProvider>
          </NextIntlClientProvider>
        </div>
      ))}
    </>
  );
}
