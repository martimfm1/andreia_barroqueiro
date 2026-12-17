# Andreia Barroqueiro — Cabeleireiro e Estética

Website institucional desenvolvido com Next.js App Router, React, TypeScript e Tailwind CSS 4.

## Requisitos
- Node.js 20.9 ou superior
- npm 10 ou superior (ou pnpm equivalente)

## Desenvolvimento
Executar: npm install
Depois: npm run dev

## Verificações
- npm run typecheck
- npm run lint
- npm run build

## Configuração de produção
Copiar .env.example para .env.local e definir NEXT_PUBLIC_SITE_URL com o domínio público real. Esta variável alimenta os URLs canónicos, o sitemap e a referência do website nos dados estruturados. Não foi inventado um domínio para o negócio.

## Conteúdo centralizado
- lib/business.ts: contactos, morada, redes sociais, equipa, serviços, galeria, textos da homepage e estado de validação do horário.
- lib/design-tokens.ts: paleta e valores de referência da identidade.
- app/globals.css: tokens CSS, layout, componentes visuais e responsive design.
- Os campos visible controlam a publicação de cada serviço, profissional e item da galeria.
- Os campos photoSrc e imageSrc permitem adicionar fotografias reais sem alterar a estrutura das secções.
- Os serviços individuais só aparecem quando o catálogo e os respetivos itens estiverem confirmados.

## Assets de marca e fotografia
O logótipo oficial está integrado em `public/brand/IMG_2678.png`. A galeria utiliza fotografias reais adicionadas a `public/images/`; não são usadas imagens de stock nem retratos fictícios.

- Colocar o logótipo oficial em public/brand/ e configurar logoSrc em lib/business.ts.
- As fotografias de cabelo, unhas e pestanas atualmente publicadas estão associadas em `business.gallery` dentro de `lib/business.ts`.
- Adicionar novos retratos apenas quando forem fornecidos e autorizados, configurando `photoSrc` na equipa.
- Não publicar os horários enquanto openingHours.confirmed for false.

## Privacidade
O website não inclui formulários, autenticação, analytics ou cookies de publicidade. As páginas de privacidade e cookies descrevem o comportamento atual e devem ser revistas pela proprietária antes da publicação definitiva.
