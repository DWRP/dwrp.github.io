# Produto — dwrp.github.io

## Visão

Portfolio pessoal estático de Douglas Pardim: apresentar trajetória, skills, educação, projetos e contato, com boa performance, SEO e suporte a múltiplos idiomas.

## Objetivos

- Landing page única com seções (Hero → Contact) e navegação por âncora
- Export estático (`output: "export"`) hospedado no GitHub Pages
- Quatro idiomas no HTML de `/`: `en`, `pt-BR`, `es`, `zh-CN`
- Tema claro/escuro com persistência
- SEO: meta tags, Open Graph, Twitter Cards, JSON-LD, robots, sitemap
- Currículo ATS gerado no build, um PDF por idioma, em duas colunas, com telefone, Find me online, links clicáveis e uma seção curta de skills (Next.js, Vite, NestJS, React Native e C#)
- Acessibilidade básica: HTML semântico, labels ARIA no idioma ativo, menu mobile utilizável e um único controle por CTA

## Fora de escopo

- Backend, formulário de contato com API, autenticação
- Middleware de i18n (incompatível com o export estático)
- Blog / MDX, páginas internas de detalhe de projeto
- Dependência de MCP ou banco local para specs (specs vivem em Git em `docs/specs/`)

## Critérios de sucesso

- `pnpm build` gera `./out` deployável, com o portfólio em `/` e PDFs em `out/cv/`
- Site sobe em https://dwrp.github.io via Actions em push na `main`
- Troca de idioma atualiza o seletor e o texto sem colocar prefixo na URL
- Primeira visita a `/` usa o idioma salvo ou o do navegador
- Troca de tema aplica classe `.dark` no `<html>` e persiste
- A página abre sem tela de loading; o conteúdo já está no HTML estático

## Stack de referência

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4, shadcn/ui, Framer Motion, next-intl
- pnpm como package manager

## Arquivos-chave

- `src/app/page.tsx` — portfólio com os quatro idiomas
- `src/app/[locale]/` — redireciona visitas antigas para `/`
- `src/components/sections/` — seções de conteúdo
- `messages/*.json` — conteúdo traduzido
- `scripts/generate-cv.mjs` — PDFs do currículo
- `next.config.mjs` — export estático
- `.github/workflows/main.yml` — CI/CD
