# Módulo — SEO

## Responsabilidades

- Metadata HTML (title, description, keywords, robots)
- Open Graph e Twitter Cards
- JSON-LD (Person, Breadcrumb, WebSite)
- `robots.txt` e `sitemap.xml` estáticos

## Comportamento esperado

- `src/app/[locale]/layout.tsx` gera metadata do locale da rota
- `generateSeoMetadata` lê `messages/{locale}.json` → `Index.seo` e substitui `{years}` pelos anos desde abril de 2019
- Canonical e hreflang apontam para `/{locale}/`
- Imagens sociais: `https://dwrp.github.io/cover.jpeg` e `cover2.jpeg`
- JSON-LD é renderizado no HTML estático de cada locale
- `robots.ts`: allow `/`, sitemap `https://dwrp.github.io/sitemap.xml`
- `sitemap.ts`: uma URL por locale, com alternates dos quatro idiomas

## Restrições

- Manter `dynamic = "force-static"` em robots/sitemap
- Não depender de APIs server em runtime (Pages estático)
- Atualizar textos SEO nos quatro JSON ao mudar positioning

## Arquivos-chave

- `src/lib/metadata.ts`
- `src/app/[locale]/layout.tsx`
- `src/components/JsonLd.tsx`
- `src/app/robots.ts`
- `src/app/sitemap.ts`
- `messages/*.json` → `Index.seo`
- `public/cover.jpeg`, `public/cover2.jpeg`
