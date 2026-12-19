# Módulo — Theming

## Responsabilidades

- Alternar tema claro/escuro
- Persistir preferência do usuário
- Expor tokens de cor via CSS variables consumidos pelo Tailwind 4

## Comportamento esperado

- Temas: `light` | `dark`
- Default: `dark`
- Persistência em `localStorage` chave `theme` (migra o formato antigo do Zustand se existir)
- Script no `<head>` aplica `.dark` antes do paint
- Classe `.dark` no `<html>` quando o modo escuro está ativo
- `color-scheme` no `<html>` acompanha o tema (`light` ou `dark`)
- `meta name="theme-color"` acompanha o fundo da página (`#f8fafc` no claro, `#090f15` no escuro)
- Toggle no Header atualiza o tema persistido, a classe, o `color-scheme` e o `theme-color`
- Tokens em `src/styles/globals.css`: `:root` e `.dark`, mapeados com `@theme inline`
- Variante dark: `@custom-variant dark (&:is(.dark *))`
- Sem `tailwind.config.ts` — configuração via CSS + PostCSS (`@tailwindcss/postcss`)

## Restrições

- Mudanças de paleta devem atualizar variáveis CSS, não hardcode espalhado
- Manter contraste adequado em ambos os temas
- Não remover persistência sem atualizar esta spec e a UX documentada

## Arquivos-chave

- `src/components/providers/ThemeProvider.tsx`
- `src/app/layout.tsx`
- `src/components/layout/Header.tsx`
- `src/styles/globals.css`
- `postcss.config.mjs`
