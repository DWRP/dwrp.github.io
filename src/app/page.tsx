import { localeRedirectScript } from "@/lib/localeRedirect";

/**
 * Static export cannot run middleware. The inline script picks a locale
 * before paint. `scripts/postexport.mjs` rewrites out/index.html with the
 * same script so GitHub Pages serves it at `/`.
 */
export default function RootPage() {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <title>Douglas Pardim</title>
        <script dangerouslySetInnerHTML={{ __html: localeRedirectScript }} />
      </head>
      <body>
        <noscript>
          {/* Plain anchors: this fallback only renders when JavaScript is off. */}
          {/* eslint-disable @next/next/no-html-link-for-pages */}
          <a href="/en/">English</a> <a href="/pt-BR/">Português</a>{" "}
          <a href="/es/">Español</a> <a href="/zh-CN/">中文</a>
          {/* eslint-enable @next/next/no-html-link-for-pages */}
        </noscript>
      </body>
    </html>
  );
}
