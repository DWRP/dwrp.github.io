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
- Projetos pessoais ficam visíveis; em seguida, o bloco de empresas atendidas
- O bloco de empresas abre com um resumo: quantidade de empresas, quantidade de tecnologias distintas e um parágrafo curto sobre o trabalho feito
- As empresas aparecem em um slider (scroll-snap, setas, pontos, swipe e teclado); `prefers-reduced-motion` desliga o movimento extra
- Cada card mostra a logo original, o nome, a linha "at {employer}" em cor mais clara (ex.: "at Globalsys"), 3 tecnologias principais, um "+N" e um resumo
- "Ver detalhes" abre um `<dialog>` nativo com a descrição longa e a stack completa agrupada (frontend, backend, infra)
- Empresas atuais: Wine (e-commerce de eventos) e GVBus (mobilidade urbana acessível), ambas na Globalsys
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
- `src/components/sections/CompanySlider.tsx`, `CompanyDetails.tsx`
- `src/components/ui/*`
- `src/lib/career.ts` (`CLIENTS`, `EMPLOYERS`)
- `public/companies/`
