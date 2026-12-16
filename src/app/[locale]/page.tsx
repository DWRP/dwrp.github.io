import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import Link from "next/link";
import { routing } from "@/i18n/routing";
import { localeHandoffScript } from "@/lib/localeRedirect";

type LocalePageProps = {
  params: Promise<{ locale: string }>;
};

export default async function LocaleRedirectPage({ params }: LocalePageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: localeHandoffScript(locale) }} />
      <noscript>
        <Link href="/">Douglas Pardim</Link>
      </noscript>
    </>
  );
}
