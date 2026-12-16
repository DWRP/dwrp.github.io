# Módulo — UI Sections

## Responsabilidades

- Shell da página (Header, MainShell, Footer)
- Seções de conteúdo do portfolio em ordem fixa
- Navegação por âncoras e indicação de seção ativa
- Layout responsivo

## Comportamento esperado

Ordem das seções:

1. Hero
2. About
3. Experience
4. Skills
5. Education
6. Projects
7. Contact

Shell:

- **Header** — nav fixa a partir de `lg`, seletor de idioma, toggle de tema, menu mobile abaixo disso
- **MainShell** — âncoras e seção ativa
- **Footer** — créditos, ano atual e links

Outros:

- Seções são Server Components e usam traduções next-intl
- O HTML estático já mostra o conteúdo; não há tela de loading
- Projetos têm abas: projetos pessoais e empresas atendidas
- Download do currículo aponta para o PDF do locale atual em `/cv/`
- Anos de experiência são calculados desde abril de 2019
- Seção ativa fica em `ActiveNavProvider`
- Ícone de marca em `components/icons/brand.tsx`

## Restrições

- Preferir uma composição de landing (não dashboard)
- Não quebrar âncoras/IDs usados pela navegação
- Novas seções exigem entrada na nav + chaves i18n + esta spec
- Layout não deve gerar overflow horizontal em 320px ou mais

## Arquivos-chave

- `src/app/[locale]/page.tsx`
- `src/components/layout/Header.tsx`, `MainShell.tsx`, `Footer.tsx`
- `src/components/sections/*.tsx`
- `src/components/ui/*`
