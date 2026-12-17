# Sistema de identidade digital — Andreia Barroqueiro

## Direção de marca

O sistema digital parte do logótipo oficial: monograma AB, assinatura manuscrita Andreia, apelido BARROQUEIRO, pincelada dourada, moldura retangular preta e descriptor do salão. O website não redesenha nem substitui estes elementos. O ficheiro original deve ser integrado como asset e usado em header/footer quando for disponibilizado.

## Paleta oficial

| Token | HEX | Utilização |
|---|---|---|
| Principal | `#E3C26A` | Dourado de assinatura, pinceladas e detalhes |
| Destaque | `#A971F2` | Foco e microestados muito pontuais |
| Claro | `#CFB980` | Superfícies suaves e detalhes secundários |
| Escuro | `#574A28` | Botões principais, estrutura e títulos selecionados |
| Fundo | `#FFFBFA` | Fundo principal |
| Branco | `#FFFFFF` | Cartões e superfícies |
| Texto | `#24211D` | Texto principal |
| Texto secundário | `#766F65` | Texto de apoio |

A paleta está centralizada em `app/globals.css` e espelhada em `lib/design-tokens.ts`. Distribuição orientadora: 55% superfícies claras, 25% família dourada, 15% estrutura/texto escuro e 5% acentos.

## Tipografia

- Títulos e elementos editoriais: Cormorant Garamond.
- Texto, navegação e controlos: DM Sans.
- Itálico serifado apenas para ênfase editorial.
- A assinatura manuscrita pertence exclusivamente ao logótipo original.

## Linguagem visual

- Molduras retangulares finas e linhas de ligação.
- Composições editoriais assimétricas, sobretudo no hero.
- Pincelada orgânica dourada como textura de apoio, sem efeito metálico artificial.
- Fundo marfim luminoso e superfícies brancas.
- Castanho-escuro para CTAs principais.
- Roxo apenas em pequenos estados de foco/seleção.
- Sem paletas ameixa, rosa, terracota ou sálvia.

## Fotografia e autenticidade

Não usar stock como portefólio do salão nem apresentar imagens geradas como trabalhos reais. Até existirem fotografias autorizadas, manter placeholders explicitamente identificados. A fotografia hero real deve ser fornecida pelo negócio.

## Componentes e interação

- Botão principal: fundo `#574A28`, texto branco.
- Botão secundário: transparente, contorno fino e texto escuro.
- Alvos tácteis mínimos: 44 × 44 px.
- Movimento curto, interrompível e não essencial à compreensão.
- Respeitar `prefers-reduced-motion`.
- Contraste WCAG AA para texto e controlos; o dourado claro e o roxo não devem ser usados como texto pequeno sobre fundo claro.

## Responsividade

- Desktop: hero assimétrico de duas colunas, secções editoriais e cartões em grelha.
- Tablet: reduzir gutters, escalas tipográficas e densidade das grelhas.
- Mobile: hero empilhado, CTA de largura total, navegação compacta, galeria em duas colunas e sem overflow horizontal.

## Dados do negócio preservados

- Morada: Rua Domingos Oliveira Santos, 85, 4505-682 Caldas de São Jorge, Portugal.
- Telefone: 915 007 542.
- Instagram: @abcabeleireiroestetica.
- Nails & Lashes: Denise Oliveira, @deniseolinailslashes.
- Serviços de cabeleireiro comunicados: corte feminino, coloração, brushing, secagem, tranças e penteados.
- O horário continua por validar e não deve ser publicado como confirmado.

## Asset oficial pendente

O repositório não contém o ficheiro original do logótipo. Não foi redesenhado nem substituído. Quando recebido, guardar o original em `public/brand/logo.png` (ou manter a extensão/formato original) e configurar `business.brand.logoSrc` em `lib/business.ts`. Não alterar proporções, letras, assinatura ou textura.
