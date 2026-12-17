# Princípios de UI/UX e motion — Andreia Barroqueiro

Este documento transforma as referências visuais partilhadas numa norma prática para o website. O objetivo é reforçar clareza, confiança e facilidade de marcação sem descaracterizar a identidade editorial, quente e premium do salão.

## 1. Princípios de interação e animação

- **Exaggeration / feedback proporcional:** realçar uma ação importante o suficiente para ser percebida, sem saltos, flashes ou escalas exageradas.
- **Origin awareness / continuidade:** abrir menus, diálogos e imagens a partir do contexto de origem; fechar pelo percurso inverso.
- **Staging:** uma ação primária por área; reduzir competição visual e destacar o próximo passo.
- **Squash & stretch / rubber banding:** usar deformação elástica apenas em elementos lúdicos e não críticos. Não aplicar a texto, formulários ou navegação.
- **Anticipation:** preparar visualmente uma mudança com estado hover/focus/pressed previsível, sem atrasar a ação.
- **Fitts:** alvos de toque confortáveis, idealmente 44×44 CSS px ou maiores, sobretudo em mobile.
- **Hick:** limitar escolhas simultâneas e agrupar serviços por especialidade; não esconder opções essenciais.
- **Slow in / slow out:** easing natural; entrada e saída não devem parecer mecânicas.
- **Follow-through / secondary action:** detalhes secundários podem completar a transição, nunca competir com a ação principal.
- **Arcs:** movimentos curvos só quando ajudam a explicar deslocação; evitar movimento decorativo gratuito.
- **Von Restorff:** usar contraste para destacar o CTA de marcação, não para tornar todos os elementos chamativos.
- **Timing:** feedback frequente muito curto; transições normais ~160–300 ms; transições grandes até ~380–400 ms.
- **Interruptible motion:** a pessoa pode continuar a interagir sem esperar que a animação termine.
- **Solid drawing / appeal:** cartões, imagens e ícones devem manter proporções, alinhamento, profundidade e legibilidade coerentes.
- **Frequency of use:** reduzir animações em controlos usados repetidamente; reservar movimento mais expressivo para transições relevantes.
- **Peak-end rule:** cuidar especialmente da primeira impressão e do fim do percurso de contacto/marcação.

## 2. Leis e heurísticas de UX

- **Visibilidade do estado:** mostrar feedback de foco, seleção, abertura e resultado de ações.
- **Correspondência com o mundo real:** linguagem familiar em português de Portugal e organização por especialidade.
- **Controlo e liberdade:** permitir fechar overlays, cancelar e regressar sem perder contexto.
- **Consistência:** mesmos padrões de botões, links, filtros, espaçamento e hierarquia em todas as secções.
- **Prevenção de erros:** não publicar preços, serviços ou horários não confirmados; usar destinos de contacto claros.
- **Reconhecimento em vez de memória:** manter rótulos e contexto visíveis.
- **Doherty threshold:** feedback imediato; estados de carregamento se uma operação futura demorar.
- **Miller's law:** dividir conteúdo em grupos curtos; não apresentar listas longas sem categorias.
- **Postel's law:** aceitar entradas válidas em formatos humanos comuns, normalizando-as com segurança.
- **Jakob's law:** respeitar padrões web/mobile conhecidos, como links identificáveis, navegação previsível e botão de fechar visível.

## 3. Direção visual

- Preservar a paleta quente e editorial existente; usar OKLCH para novos tokens e ajustes de cor perceptualmente consistentes.
- Transparência apenas em superfícies com contraste suficiente; o vidro não pode prejudicar a leitura.
- Profundidade com bordas subtis, sombras suaves e camadas bem definidas — evitar sombras pesadas.
- Tipografia com hierarquia clara: serif display para expressão da marca, sans-serif para leitura e ações.
- Espaçamento baseado numa escala consistente; proximidade para elementos relacionados e separação para grupos diferentes.
- Ícones sempre acompanhados por rótulo quando o significado não for universal.
- Evitar layout shift: reservar dimensões para imagens, cartões e estados vazios.
- Em mobile, respeitar safe areas, evitar scroll horizontal e garantir controlos confortáveis.

## 4. Acessibilidade e movimento

- Suportar teclado e foco visível.
- Não comunicar estado apenas por cor ou movimento.
- Respeitar a preferência de movimento reduzido do sistema; a experiência deve continuar completa sem animações.
- Manter contraste WCAG AA para texto normal e controlos.
- Alvos de toque de pelo menos 44×44 CSS px como regra prática do projeto.
- Não bloquear ações enquanto uma transição decorativa decorre.

## 5. Segurança: checklist de QA

O screenshot de segurança é uma lista de testes de abuso, não um conjunto de técnicas de UI. Executar apenas em ambiente de teste e com contas/dados controlados.

- [ ] Injeção de script em campos de texto e nomes; confirmar escaping e ausência de execução.
- [ ] Alterar IDs em URLs e pedidos para confirmar autorização por recurso (IDOR).
- [ ] Tentar aceder a rotas administrativas sem sessão e com uma conta sem privilégios.
- [ ] Confirmar que chaves privadas e tokens nunca aparecem no browser, bundle público, logs ou repositório.
- [ ] Testar prompt injection apenas se for adicionada uma integração de IA; tratar conteúdo externo como dados não confiáveis.
- [ ] Confirmar que o registo público não permite atribuir privilégios administrativos.
- [ ] Validar preços e totais no servidor se existir checkout; nunca confiar em valores enviados pelo cliente.
- [ ] Testar pagamentos com o sandbox do fornecedor, incluindo callbacks/webhooks repetidos e estados inválidos.
- [ ] Testar limites de utilização e idempotência para impedir resgates/ações repetidas.
- [ ] Rejeitar quantidades negativas, valores fora de intervalo e transições de estado inválidas.
- [ ] Proteger códigos de acesso contra tentativa automatizada; usar expiração e rate limiting.
- [ ] Confirmar que consultas a dados não permitem leitura ou alteração de registos de terceiros.
- [ ] Verificar que ficheiros de ambiente, credenciais e dumps não são versionados.
- [ ] Validar uploads por tipo real de conteúdo, tamanho, extensão permitida e armazenamento seguro.

### Âmbito atual do website

Este repositório é atualmente um website institucional sem autenticação, base de dados, backoffice, checkout ou upload público. Por isso, testes de administração, IDOR, pagamentos, códigos de login e consultas à base de dados são **não aplicáveis à implementação atual**. Devem tornar-se critérios obrigatórios se essas funcionalidades forem introduzidas. A checklist não substitui uma auditoria de segurança.

## 6. Regras de implementação no projeto

- Movimento pequeno: 100–160 ms.
- Mudança normal de estado: 160–300 ms.
- Transição de secção/overlay: 300–400 ms no máximo.
- Entrada usa easing de desaceleração; saída é mais rápida e discreta.
- Hover apenas em dispositivos que suportam hover; mobile recebe estados pressed.
- A ação primária é sempre mais evidente que ações secundárias.
- Não adicionar animações em loop a elementos decorativos.
- Testar em 320 px, 390 px, tablet e desktop; teclado e redução de movimento.
- Não substituir fotografias reais por imagens de stock nem inventar informação comercial.

## Referências

- Nielsen Norman Group — [10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)
- Apple — [Human Interface Guidelines: Motion](https://developer.apple.com/design/human-interface-guidelines/motion)
- Material Design — [Duration & easing](https://m1.material.io/motion/duration-easing.html)
- OWASP — [Web Security Testing Guide](https://wstg.owasp.org/latest/02-Introduction/)
- OWASP — [Insecure Direct Object References](https://wstg.owasp.org/latest/09-Authorization/04-Insecure_Direct_Object_References/)
- OWASP — [Secure Code Review Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secure_Code_Review_Cheat_Sheet.html)
