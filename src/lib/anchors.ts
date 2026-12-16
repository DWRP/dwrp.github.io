import { defaultLocale, type Locale } from "@/locales";

export function anchorProps(locale: Locale, name: string) {
  return {
    "data-anchor": name,
    id: locale === defaultLocale ? name : undefined,
  };
}
