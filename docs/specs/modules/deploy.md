# Módulo — Deploy

## Responsabilidades

- Gerar site estático
- Publicar no GitHub Pages via Actions
- Manter config Next compatível com hosting estático

## Comportamento esperado

`next.config.mjs`:

- `output: "export"`
- `trailingSlash: true`
- `images.unoptimized: true` (necessário para export)
- `assetPrefix: "/"`
- Bundle analyzer opcional via `ANALYZE=true`

CI (`.github/workflows/main.yml`):

- Trigger: push `main`, `pull_request` ou `workflow_dispatch`
- pnpm + Node 22
- `pnpm install --frozen-lockfile`
- `pnpm lint` e `pnpm typecheck` antes do build
- `pnpm build` (inclui `postexport.mjs` e `generate-cv.mjs`)
- Playwright E2E (`pnpm test:e2e`) após o build
- Upload de artifact `./out` e deploy só em `push` / `workflow_dispatch` (PRs rodam lint+typecheck+build+e2e sem publicar)
- Permissão padrão do workflow: `contents: read`. `pages: write` e `id-token: write` só no job de deploy
- Environment `github-pages` apenas no job de deploy

Ambiente:

- Site estático puro; sem variáveis de ambiente obrigatórias
- `out/index.html` redireciona `/` com um script síncrono: locale salvo, senão idioma do navegador (`pt` → `pt-BR`, `es` → `es`, `zh` → `zh-CN`), senão `en`. Sem middleware
- `generate-cv.mjs` grava um PDF ATS por idioma em `out/cv/`, em duas colunas, com telefone, Find me online, links clicáveis e uma seção curta de skills na coluna direita, depois do resumo: Next.js, Vite, NestJS, React Native e C# (fontes baixadas em `scripts/fonts/`, fora do git)

## Restrições

- Não adicionar features que exijam Node server em runtime (SSR dinâmico, Route Handlers com estado, middleware i18n)
- Lockfile deve permanecer pnpm (`pnpm-lock.yaml`)
- Deploy artifact é sempre `./out`

## Arquivos-chave

- `next.config.mjs`
- `.github/workflows/main.yml`
- `package.json` (`packageManager`, scripts)
- `pnpm-lock.yaml`
