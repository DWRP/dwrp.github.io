# Produto — dwrp.github.io

## Visão

Portfolio pessoal estático de Douglas Pardim: apresentar trajetória, skills, educação, projetos e contato, com boa performance, SEO e suporte a múltiplos idiomas.

## Objetivos

- Landing page única com seções (Hero → Contact) e navegação por âncora
- Export estático (`output: "export"`) hospedado no GitHub Pages
- Quatro idiomas com HTML estático por locale: `en`, `pt-BR`, `es`, `zh-CN`
- Tema claro/escuro com persistência
- SEO: meta tags, Open Graph, Twitter Cards, JSON-LD, robots, sitemap
- Currículo ATS gerado no build, um PDF por idioma
- Acessibilidade básica: HTML semântico, labels ARIA onde necessário

## Fora de escopo

- Backend, formulário de contato com API, autenticação
- Middleware de i18n (incompatível com o export estático)
- Blog / MDX, páginas internas de detalhe de projeto
- Dependência de MCP ou banco local para specs (specs vivem em Git em `docs/specs/`)

## Critérios de sucesso

- `pnpm build` gera `./out` deployável, com `/en/`, `/pt-BR/`, `/es/`, `/zh-CN/` e PDFs em `out/cv/`
- Site sobe em https://dwrp.github.io via Actions em push na `main`
- Troca de idioma navega para a URL do locale e atualiza o seletor
- Primeira visita a `/` usa o idioma salvo ou o do navegador
- Troca de tema aplica classe `.dark` no `<html>` e persiste
- A página abre sem tela de loading; o conteúdo já está no HTML estático

## Stack de referência

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4, shadcn/ui, Framer Motion, next-intl
- pnpm como package manager

## Arquivos-chave

- `src/app/[locale]/` — página estática por idioma
- `src/components/sections/` — seções de conteúdo
- `messages/*.json` — conteúdo traduzido
- `scripts/generate-cv.mjs` — PDFs do currículo
- `next.config.mjs` — export estático
- `.github/workflows/main.yml` — CI/CD
