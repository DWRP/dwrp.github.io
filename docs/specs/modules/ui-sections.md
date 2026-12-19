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
- Skip link, nomes de navegação, seletor de idioma e botões do menu vêm dos JSON do idioma ativo

Outros:

- Seções são Server Components e usam traduções next-intl
- O HTML estático já mostra o conteúdo; não há tela de loading
- Hero centralizado em tela cheia, com `gradient-primary`, formas desfocadas na paleta teal/âmbar, saudação, nome, título, subtítulo, descrição, botões e redes
- O `h1` do Hero é o nome; o cargo fica no texto seguinte
- No celular os botões do Hero ficam em coluna
- Cada CTA é um único link estilizado, sem `<button>` dentro de `<a>`
- Abaixo de `lg`, o menu mobile abre um painel na altura da viewport, com overlay, Escape, foco preso no painel e links clicáveis
- Links de navegação, redes e cards de contato mostram foco visível
- Âncoras das seções têm margem superior para o header fixo não cobrir o título
- Anos de experiência no Hero são calculados desde abril de 2019
- Entrada do Hero e a seta animam; seções abaixo da dobra entram ao rolar
- `prefers-reduced-motion` desliga o movimento, e o HTML não nasce com `opacity: 0`
- Projetos pessoais ficam visíveis; em seguida, empresas atendidas em cards com logo, nome, tecnologias e resumo
- A primeira empresa atendida é a Wine, um e-commerce de eventos feito na Globalsys com React e Node.js
- O bootcamp da Gama Academy aparece como certificado, não como graduação
- O item ativo do menu usa a seção que mais ocupa a faixa central da tela, inclusive Experiência e Educação
- Contato mostra e-mail, telefone, LinkedIn e GitHub
- Download do currículo aponta para o PDF do idioma ativo em `/cv/`
- Seção ativa fica em `ActiveNavProvider`
- Ícone de marca em `components/icons/brand.tsx`

## Restrições

- Preferir uma composição de landing (não dashboard)
- Não quebrar âncoras/IDs usados pela navegação
- Novas seções exigem entrada na nav + chaves i18n + esta spec
- Layout não deve gerar overflow horizontal em 320px ou mais

## Arquivos-chave

- `src/app/page.tsx`
- `src/components/layout/Portfolio.tsx`
- `src/components/layout/Header.tsx`, `MainShell.tsx`, `Footer.tsx`
- `src/components/sections/*.tsx`
- `src/components/ui/*`
