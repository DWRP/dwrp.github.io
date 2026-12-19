import type { ReactNode } from "react";
import { Outfit, Source_Sans_3 } from "next/font/google";
import { setRequestLocale } from "next-intl/server";
import { JsonLd } from "@/components/JsonLd";
import { themeBootScript } from "@/components/providers/ThemeProvider";
import { generateSeoMetadata } from "@/lib/metadata";
import { localeBootScript } from "@/lib/localeRedirect";
import { routing } from "@/i18n/routing";
import "../styles/globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export function generateMetadata() {
  return generateSeoMetadata("en");
}

export default function RootLayout({ children }: { children: ReactNode }) {
  setRequestLocale(routing.defaultLocale);
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${sourceSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#090f15" />
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <script dangerouslySetInnerHTML={{ __html: localeBootScript }} />
      </head>
      <body className="font-sans antialiased">
        <JsonLd locale="en" />
        {children}
      </body>
    </html>
  );
}
