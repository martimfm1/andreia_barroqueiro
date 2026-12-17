# Revisão de entrega — rascunho para validação do cliente

Data: 17 de dezembro de 2026  
Branch: `chore/client-draft-polish`

## Alterações incluídas

- Removidas as setas redundantes dos CTAs WhatsApp que já tinham uma seta explícita no próprio conteúdo. Os restantes CTAs mantêm um único indicador visual.
- Melhorada a acessibilidade do menu editorial em ecrã inteiro: foco inicial no botão de fechar, contenção da navegação por teclado, fecho com Escape e reposição do foco no botão que abriu o menu.
- Preservados o logótipo oficial, a paleta dourada/carvão/marfim, a tipografia editorial e os conteúdos comerciais existentes.

## Revisão geral efetuada ao código

- Estrutura da homepage e âncoras de navegação.
- Componentes de cabeçalho, menu, cartões de serviços, equipa, galeria, contactos e rodapé.
- Ligações de telefone, WhatsApp, Instagram e Google Maps.
- Metadados, dados estruturados locais, sitemap e páginas legais.
- Comportamento responsive, estados de movimento reduzido e padrões de foco visível definidos no projeto.

## Itens que precisam de validação da proprietária antes da aprovação final

1. **Fotografias:** a equipa e a galeria ainda usam placeholders. Receber fotografias reais, aprovadas para publicação, e substituir os espaços reservados.
2. **Horário:** continua deliberadamente não publicado porque ainda não foi confirmado pela proprietária.
3. **Serviços:** confirmar nomes, descrição, disponibilidade e se a lista apresentada corresponde ao catálogo atual.
4. **Equipa e redes sociais:** confirmar nomes, funções, perfis e autorização para apresentar os perfis individuais.
5. **Contactos e localização:** confirmar telefone, WhatsApp, morada e ligação do Google Maps.
6. **Identificação legal:** completar a identificação da entidade responsável e rever a política de privacidade com base nos processos reais do estabelecimento.
7. **Cookies e alojamento:** confirmar a configuração efetiva do alojamento e de quaisquer ferramentas de terceiros antes de validar a política de cookies.
8. **Domínio:** definir `NEXT_PUBLIC_SITE_URL` na Vercel com o domínio canónico escolhido; sem esta variável, canonical e sitemap não ficam completamente configurados.
9. **Aprovação editorial:** validar textos, imagens, identidade visual e chamadas à ação com a cliente.

## Estado de QA

Esta revisão é uma inspeção estática do repositório. Não representa uma certificação jurídica nem substitui testes visuais em dispositivos reais. A compilação, lint, typecheck e verificação do deployment devem ser confirmados pelos checks automáticos da pull request antes da apresentação do preview como versão validada.

## Critério de entrega

Manter esta alteração como pull request de rascunho até a cliente validar conteúdos, fotografias, contactos e elementos legais. Não promover para produção nesta fase.
