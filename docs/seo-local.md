# SEO local — Andreia Barroqueiro

## Implementado no projeto
- Metadados em pt-PT com título e descrição orientados a cabeleireiro/estética em Caldas de São Jorge e Santa Maria da Feira.
- Canonical da homepage quando `NEXT_PUBLIC_SITE_URL` está configurado.
- `metadataBase` usa `http://localhost:3000` apenas em desenvolvimento quando o domínio não está configurado; em produção, definir o domínio público real.
- Open Graph e Twitter Cards usam `public/brand/og-image.png` (1200×630).
- Diretivas de indexação e pré-visualização de imagens grandes para Googlebot.
- Dados estruturados Schema.org `HairSalon` com telefone, morada, mapa, Instagram oficial, área servida e especialidades conhecidas.
- Sitemap XML com URLs absolutas e robots.txt que referencia o sitemap.
- HTML em português de Portugal (`lang="pt-PT"`).

## Configuração obrigatória antes de produção
Definir `NEXT_PUBLIC_SITE_URL` no ambiente Production da Vercel com o domínio público canónico, incluindo `https://` e sem caminho (ex.: `https://www.exemplo.pt`). O domínio não é inferido nem inventado pelo código. Depois de alterar a variável, fazer redeploy.

## Passos externos que exigem acesso/validação da proprietária
1. Verificar a propriedade do domínio no Google Search Console.
2. Submeter `https://DOMINIO/sitemap.xml` no Search Console e inspecionar a homepage.
3. Reivindicar/verificar o Google Business Profile e manter nome, morada, telefone, categoria principal, horários e URL exatamente consistentes com o negócio real.
4. Adicionar fotografias originais autorizadas do espaço, equipa e trabalhos ao website e ao Business Profile, com nomes descritivos e texto alternativo factual.
5. Pedir avaliações genuínas a clientes e responder às avaliações; nunca fabricar avaliações ou marcações `Review` no schema.
6. Confirmar horários diretamente com a proprietária antes de os publicar em dados estruturados.
7. Criar conteúdo útil e original para serviços efetivamente prestados, com páginas próprias apenas quando houver informação suficiente para evitar páginas superficiais ou duplicadas.
8. Procurar citações locais legítimas (associações, diretórios locais relevantes e parceiros), garantindo NAP consistente.

## Palavras e intenções prioritárias
- cabeleireiro em Caldas de São Jorge
- cabeleireiro em Santa Maria da Feira
- salão de cabeleireiro e estética em Caldas de São Jorge
- unhas em Caldas de São Jorge
- pestanas em Caldas de São Jorge
Usar linguagem natural no conteúdo; não repetir termos artificialmente nem criar páginas para localidades onde o salão não atende.

## Limites e medição
SEO não garante posições ou tráfego. Monitorizar no Search Console impressões, cliques, CTR, consultas, páginas indexadas e problemas de experiência. Avaliar evolução ao longo de semanas e meses, não apenas imediatamente após o deploy.
