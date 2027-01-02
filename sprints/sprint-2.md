# Sprint 2 — Ciclo 2

## 1. Identificação
Sprint 2 do Ciclo 2 · grupo G3M1.

## 2. Datas
24/12/2026 a 27/12/2026.

## 3. Objectivo
**Acessibilidade, testes e estabilização.** Verificar os seis pontos de
acessibilidade e responsividade, executar os testes dos módulos do MVP, corrigir os
defeitos encontrados e estabilizar autenticação, permissões e dados fictícios.

## 4. Product Backlog Items seleccionados

| Item | Descrição | Responsável |
| --- | --- | --- |
| #25 | Acessibilidade e interface responsiva (6 pontos do Lab02). | Michele |
| #26 | Testes dos 5 módulos e relatório de testes. | Michele |
| #69 | Corrigir defeitos encontrados nos testes funcionais. | José |
| #70 | Validar as permissões dos perfis Coordenador e Direcção. | Adianeth |
| #71 | Validar autenticação, sessão, logout e protecção das rotas. | Adianeth |
| #72 | Verificar a integridade dos dados fictícios e a preparação da base de dados. | Michele |
| #73 | Testar os cenários completos do coordenador e da direcção. | José |
| #74 | Validar e uniformizar a arquitectura tecnológica do projecto. | José |

## 5. Sprint Backlog
| Tarefa | Responsável | Estado |
| --- | --- | --- |
| Acessibilidade e interface responsiva (#25). | Michele | Transitada para a Sprint 5; issue aberta. |
| Testes dos 5 módulos e relatório de testes (#26). | Michele | Transitado para a Sprint 5; issue aberta. |
| Corrigir defeitos dos testes funcionais (#69). | José | Concluída pela PR #95. |
| Validar permissões de perfis (#70). | Adianeth | Concluída pela PR #96. |
| Validar autenticação, sessão e rotas (#71). | Adianeth | Concluída pela PR #94; issue fechada em 28/12. |
| Verificar dados fictícios e base de dados (#72). | Michele | Concluída pela PR #98 em 28/12, após o fim da Sprint. |
| Testar cenários completos (#73). | José | Fechada no quadro em 26/12. |
| Validar e uniformizar a arquitectura tecnológica (#74). | José | Fechada no quadro em 26/12. |

## 6. Responsáveis
- Adianeth — Scrum Master e Developer.
- José — Product Owner e Developer.
- Michele — Developer.

## 7. Critérios de aceitação
- **Acessibilidade (#25):** contraste, texto alternativo, utilização apenas com
  teclado, etiquetas dos campos, mensagens de erro úteis e funcionamento em
  computador e telemóvel (incluindo largura de 360 px).
- **Testes (#26):** cenários T01 a T17, com resultado esperado e obtido e evidência;
  cada falha gera uma issue de defeito.
- **#69:** o teste repetível de turmas passa com nome único e limpeza do registo criado.
- **#70:** a Direcção recebe 403 nas operações reservadas ao Coordenador; o Coordenador
  mantém acesso às operações autorizadas.
- **#71:** páginas e rotas internas exigem sessão activa e o logout impede novo acesso.
- **#72:** a base de dados de teste contém apenas dados fictícios e mantém relações íntegras.
- **#73 e #74:** critérios e encerramento registados nas respectivas issues; não há PR
  associada no histórico.

## 8. Planeamento (Sprint Planning)
O objectivo foi estabilizar testes, permissões e sessões antes de avançar para novas
funcionalidades. Foram seleccionados os itens #25, #26 e #69–#74; o quadro chegou ao
limite WIP de 3 com #69, #70 e #71 em curso. A divergência documental da stack ficou
associada à issue #74, sem refactor de tecnologia.

## 9. Registo de Daily Scrums
### Daily Scrum — 26/12/2026, 17h00

| Membro | O que fiz | O que vou fazer | Bloqueios |
| --- | --- | --- | --- |
| Adianeth | Preparei as correcções de #69, a validação de permissões de #70 e a protecção de sessões de #71; abri as PRs #95, #96 e #94, respectivamente. | Vou acompanhar a revisão e a integração das três PRs. | Não tenho bloqueios. |
| José | Concluí a execução dos cenários (#73) e a validação da arquitectura (#74); ambos ficaram fechados no quadro. | Vou consolidar os resultados e acompanhar a revisão das PRs da Sprint. | Não tenho bloqueios. |
| Michele | Estou a verificar a acessibilidade e a preparar os testes dos módulos (#25 e #26), além da integridade dos dados fictícios (#72). | Vou concluir as verificações e registar os resultados. | Não tenho bloqueios. |

## 10. Trabalho realizado
- #69 — defeito repetível no teste de turmas corrigido com nome único e limpeza.
- #70 — testes de permissões reforçados para os perfis Coordenador e Direcção.
- #71 — páginas internas protegidas por sessão no servidor.
- #72 — dados fictícios e integridade verificados; PR #98 integrada em 28/12.
- #73 e #74 — issues fechadas no quadro em 26/12.
- #25 e #26 — não concluídas nesta Sprint; transitadas para a Sprint 5.

## 11. Pull Requests associadas
- A **PR #68** (reorganização documental do Ciclo 2) foi **integrada em `main` a
  23/12/2026**, ainda dentro da Sprint 1 — não transita para esta Sprint.
- PR #94 — protecção das páginas e validação de sessão (#71), integrada em 26/12.
- PR #95 — correcção do teste de turmas (#69), integrada em 26/12.
- PR #96 — validação das permissões (#70), integrada em 26/12.
- PR #98 — testes de permissões e integridade dos dados fictícios (#72), integrada em
  28/12, após o fim da Sprint.

## 12. Revisões de código
Rotação: Adianeth revê José; José revê Michele; Michele revê Adianeth. José aprovou
as PRs #94, #95 e #96 antes da integração em 26/12, e a PR #98 antes da integração
em 28/12.

## 13. Testes
- PR #94 — `node --test test/autenticacao.test.js`: 10 testes passaram.
- PR #95 — `node --test test/turmas.test.js`: 1 teste passou em duas execuções consecutivas.
- PR #96 — `node --test test/autenticacao.test.js`: 9 testes passaram.
- PR #98 — `node --env-file=.env --test`: 15 testes passaram; 5 verificações de integridade
  da base de dados concluídas sem falhas.

## 14. Demonstração (Sprint Review)
Não há registo de uma Sprint Review formal nem de feedback de stakeholders. O incremento
foi revisto através das PRs #94–#96; a validação dos dados da #72 foi integrada pela
PR #98 em 28/12.

## 15. Resultados
- As issues #69, #70 e #71 foram entregues por PRs integradas durante a Sprint.
- As issues #73 e #74 foram fechadas no quadro em 26/12, sem PR associada.
- A issue #72 foi concluída pela PR #98 em 28/12, depois do fim da Sprint.
- As issues #25 e #26 permaneceram abertas e foram transferidas para a Sprint 5.

## 16. Retrospectiva
- **Correu bem:** o WIP chegou a 3/3 sem exceder o limite; as PRs #94–#96 foram
  revistas e integradas no dia 26/12.
- **A melhorar:** #72 só foi integrada depois do fim da Sprint, e #25/#26 ficaram por
  concluir; os resultados de #73 e #74 não têm PR associada.
- **Acção:** associar cada item a uma PR ou evidência verificável e sinalizar cedo os
  itens que transitam para a Sprint seguinte.

## 17. Métricas
| Medida | Valor | Nota |
| --- | --- | --- |
| WIP máximo | 3 | Limite cumprido: #69, #70 e #71 |
| Throughput | 3 itens | #69, #70 e #71 entregues por PR integrada durante a Sprint. |
| Idade do item mais antigo em curso | Não calculável | O histórico de estados do quadro não está disponível; #25 e #26 ficaram em Todo. |
| Tempo de ciclo (3 itens) | PR #94: 2h06m37s; #95: 2h03m11s; #96: 2h00m29s | Proxy de abertura da PR até integração; não há timestamps consistentes do primeiro commit para calcular o ciclo estrito. |

## 18. Problemas e impedimentos
- Início tardio do Ciclo 2 em relação ao calendário (dias 20–22 sem actividade).
- Contradição documental sobre a stack (o enunciado descreve Node.js/Express/PostgreSQL;
  o documento de requisitos indica React + TypeScript e Java/Spring Boot) — a resolver
  na issue #74 antes de qualquer refactor.

## 19. Lições aprendidas
- Manter o WIP no limite ajudou a integrar as correcções com revisão dentro da Sprint.
- A validação de dados e a acessibilidade precisam de escopo e evidência definidos antes
  do último dia, para evitar que itens transitem sem entrega.
- Fechar uma issue sem PR ou evidência torna a auditoria do resultado mais difícil.

## 20. Critérios de encerramento
- PRs #94, #95 e #96 revistas, aprovadas e integradas.
- Itens #69–#71 entregues; #73 e #74 fechadas no quadro.
- #72 integrada após o fim da Sprint; #25 e #26 transitadas para a Sprint 5.
- Tag `Ciclo-2-sprint-2` criada.
- Métricas e registos desta Sprint preenchidos.
