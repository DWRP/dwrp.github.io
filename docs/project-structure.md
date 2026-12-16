# Project Structure

Portfolio site built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**. Static export (`output: "export"`) for GitHub Pages.

## Architecture

- App Router + static export. The public page is `/`, with all four locales in the HTML
- **next-intl v4** with `createNextIntlPlugin` and `i18n/{routing,request,navigation}.ts` (no middleware — required for static export)
- SEO metadata + JSON-LD on `/`; a head script sets the active language before paint
- Theme via `ThemeProvider` + localStorage; active nav via React context

Related docs:

- [Spec-Driven Development](./sdd.md)
- [Product and module specs](./specs/)
- [Changelog](./CHANGELOG.md)
- [AGENTS.md](../AGENTS.md)

## Root

```
dwrp.github.io/
├── .github/workflows/main.yml   # lint, typecheck, build, e2e, deploy
├── .cursor/rules/sdd.mdc        # Spec → Implement → Verify
├── docs/                        # READMEs, SDD, specs, changelog
├── e2e/                         # Playwright suites
├── messages/                    # en, pt-BR, es, zh-CN
├── public/                      # static assets
├── scripts/
│   ├── analyze.mjs              # bundle analyzer helper
│   ├── generate-cv.mjs          # locale CV PDFs into out/cv/
│   └── postexport.mjs           # checks that `/` is the portfolio, not a redirect
├── src/
├── AGENTS.md
├── LICENSE
├── next.config.mjs              # export + trailingSlash + next-intl plugin
├── package.json                 # packageManager: pnpm
├── playwright.config.ts
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── postcss.config.mjs
└── tsconfig.json
```

## Source (`src/`)

```
src/
├── app/
│   ├── layout.tsx              # html, fonts, theme and locale boot scripts
│   ├── page.tsx                # portfolio: four locale panels
│   ├── [locale]/
│   │   ├── layout.tsx          # validates the locale
│   │   └── page.tsx            # stores the locale and redirects to `/`
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── JsonLd.tsx
│   ├── LiveText.tsx            # years of experience and copyright year
│   ├── layout/                 # Header, Footer, MainShell
│   ├── motion/                 # FadeIn, FadeInView, BounceHint
│   ├── providers/              # ThemeProvider, ActiveNavProvider
│   ├── sections/               # Hero…Contact, tabs, SectionHeader
│   ├── icons/
│   └── ui/                     # shadcn primitives
├── hooks/
│   └── usePrefersReducedMotion.ts
├── i18n/
│   ├── routing.ts
│   ├── request.ts
│   └── navigation.ts
├── lib/
│   ├── career.ts
│   ├── localeRedirect.ts
│   ├── metadata.ts
│   ├── siteConfig.ts
│   └── utils.ts
├── styles/globals.css
└── locales.ts                  # re-exports from i18n/routing
```

## Notes

- Tailwind v4 is CSS-first (`globals.css`); there is no `tailwind.config.ts`.
- Package manager of truth is **pnpm** (`pnpm-lock.yaml` + CI).
- The public URL is `/`. Language comes from the button, the browser, or the last choice.
- `/en/`, `/pt-BR/`, `/es/` and `/zh-CN/` redirect to `/` and store that language.
- Changelog lives at [`docs/CHANGELOG.md`](./CHANGELOG.md).

## Scripts

- `pnpm dev` — development server at `/`
- `pnpm build` — static export and CV PDFs → `/out`
- `pnpm lint` / `pnpm typecheck`
- `pnpm test:e2e` — Playwright against `out/`

---

**Last updated:** December 2026  
**Maintainer:** Douglas Pardim
