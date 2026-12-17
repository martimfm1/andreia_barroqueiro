# Sistema de identidade digital — Andreia Barroqueiro

## Direção de marca

O sistema digital parte do logótipo oficial: monograma AB, assinatura manuscrita Andreia, apelido BARROQUEIRO, pincelada dourada, moldura retangular preta e descriptor do salão. O website não redesenha nem substitui estes elementos. O ficheiro original está integrado em `public/brand/IMG_2678.png` e é usado no header, footer, hero e metadados sem alterar a arte.

## Paleta oficial

| Token | HEX | Utilização |
|---|---|---|
| Dourado principal | `#D7B34B` | Tom médio da pincelada dourada, aproximado visualmente |
| Dourado profundo | `#A77D2B` | Sombras da pincelada e microdestaques |
| Dourado claro | `#EBD58B` | Partes luminosas da textura e superfícies suaves |
| Tinta / estrutura | `#1D1A15` | Letras, moldura e botões principais |
| Fundo | `#FFFEFC` | Fundo principal, próximo do papel do logótipo |
| Branco | `#FFFFFF` | Cartões e superfícies |
| Texto | `#1D1A15` | Texto principal |
| Texto secundário | `#70685B` | Texto de apoio |

A paleta foi ajustada por inspeção visual da imagem original: dourado médio aproximado `#D7B34B`, dourado claro `#EBD58B`, dourado profundo `#A77D2B` e tinta `#1D1A15`. Não há roxo no logótipo, por isso o acento violeta foi removido. Os HEX são aproximações de design e não uma amostragem pixel-perfect da fotografia JPEG. A paleta está centralizada em `app/globals.css` e espelhada em `lib/design-tokens.ts`. Distribuição orientadora: 55% superfícies claras, 25% família dourada, 15% estrutura/texto escuro e 5% acentos.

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

A galeria utiliza fotografias reais adicionadas em `public/images/`: `cabelo.jpg`, `unhas.jpg` e `sobrancelhas.jpg`. As imagens estão associadas às categorias de cabeleireiro, unhas e pestanas, com recorte vertical consistente e lightbox. Não usar stock nem apresentar imagens geradas como trabalhos reais. Os cartões da equipa mantêm placeholders até existirem retratos individuais autorizados; não reutilizar fotografias de trabalhos como retratos das profissionais.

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

## Asset oficial

O logótipo oficial é `public/brand/IMG_2678.png`, referenciado por `business.brand.logoSrc` em `lib/business.ts`. Não alterar proporções, letras, assinatura ou textura.
