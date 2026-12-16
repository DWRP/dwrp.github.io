# Módulo — SEO

## Responsabilidades

- Metadata HTML (title, description, keywords, robots)
- Open Graph e Twitter Cards
- JSON-LD (Person, Breadcrumb, WebSite)
- `robots.txt` e `sitemap.xml` estáticos

## Comportamento esperado

- `src/app/layout.tsx` gera a metadata pública de `/`
- `generateSeoMetadata` lê `messages/en.json` → `Index.seo` e substitui `{years}` pelos anos desde abril de 2019
- Canonical aponta para `/`
- Um script no `<head>` atualiza `document.title` para o idioma ativo antes da pintura
- Imagens sociais: `https://dwrp.github.io/cover.jpeg` e `cover2.jpeg`
- JSON-LD é renderizado no HTML de `/`
- Rotas antigas `/{locale}/` são `noindex` e redirecionam para `/`
- `robots.ts`: allow `/`, sitemap `https://dwrp.github.io/sitemap.xml`
- `sitemap.ts`: uma URL, `https://dwrp.github.io/`

## Restrições

- Manter `dynamic = "force-static"` em robots/sitemap
- Não depender de APIs server em runtime (Pages estático)
- Atualizar textos SEO nos quatro JSON ao mudar positioning

## Arquivos-chave

- `src/lib/metadata.ts`
- `src/app/layout.tsx`
- `src/components/JsonLd.tsx`
- `src/app/robots.ts`
- `src/app/sitemap.ts`
- `messages/*.json` → `Index.seo`
- `public/cover.jpeg`, `public/cover2.jpeg`
