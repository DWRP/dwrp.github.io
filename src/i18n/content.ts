import type { AppLocale } from "@/i18n/routing";
import { catalogs } from "@/i18n/catalogs";

type IndexCopy = {
  (key: string): string;
  raw: (key: string) => unknown;
  has: (key: string) => boolean;
};

function readPath(source: unknown, key: string) {
  return key.split(".").reduce<unknown>((node, part) => {
    if (node && typeof node === "object" && part in node) {
      return (node as Record<string, unknown>)[part];
    }
    return undefined;
  }, source);
}

/** Reads the local catalogs. Avoids next-intl's `headers()` so `/` stays static. */
export function getIndexCopy(locale: AppLocale): IndexCopy {
  const index = catalogs[locale].Index;

  const copy = ((key: string) => {
    const value = readPath(index, key);
    if (typeof value !== "string") {
      throw new Error(`Missing copy: ${locale} ${key}`);
    }
    return value;
  }) as IndexCopy;

  copy.raw = (key: string) => readPath(index, key);
  copy.has = (key: string) => readPath(index, key) !== undefined;
  return copy;
}
