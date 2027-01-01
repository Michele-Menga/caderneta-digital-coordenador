# Sprint 3 — Ciclo 2

## 1. Identificação
Sprint 3 do Ciclo 2 · grupo G3M1.

## 2. Datas
28/12/2026 a 31/12/2026.

## 3. Objectivo
**Encarregados, contactos e histórico.** Registar encarregados de educação e
associá-los aos alunos, registar contactos com encarregados e disponibilizar o
histórico por aluno e por encarregado.

## 4. Product Backlog Items seleccionados

| Item | Descrição | Responsável |
| --- | --- | --- |
| #19 (reabrir) | Registar encarregados e associá-los aos alunos. | Michele |
| #20 (reabrir) | Registar contactos com encarregados. | José |
| #75 | Consultar os encarregados associados na ficha do aluno. | Michele |
| #76 | Consultar o histórico de contactos por aluno e encarregado. | José |
| #77 | Validar campos, associação e integridade dos contactos. | Michele |
| #27 | Actualizar o README com a documentação técnica, manual e testes; no quadro GitHub está na Sprint 5. | Adianeth |

## 5. Sprint Backlog
| Tarefa | Responsável | Estado |
| --- | --- | --- |
| Reabrir #19 e #20 para voltar a registar encarregados e contactos. | Michele / José | Não reabertas; continuam fechadas desde o Ciclo 1. |
| Consultar e gerir encarregados na ficha do aluno (#75). | Michele | Concluída pela PR #103. |
| Consultar histórico por aluno e encarregado (#76). | José | Concluída pela PR #100. |
| Validar campos e integridade dos contactos (#77). | Michele | Testes integrados pela PR #105; issue permanece aberta. |
| Actualizar README (#27). | Adianeth | Atribuída à Sprint 5 no quadro GitHub. |

## 6. Responsáveis
- Adianeth — Scrum Master e Developer.
- José — Product Owner e Developer.
- Michele — Developer.

## 7. Critérios de aceitação
- **#75:** consultar encarregados na ficha do aluno, permitir gerir os dados e associações,
  limitar a três encarregados por aluno e manter o acesso apenas a perfis autorizados.
- **#76:** consultar contactos por aluno e por encarregado, ordenados por data, com data,
  meio, assunto e responsável pelo registo; proteger as rotas por sessão.
- **#77:** validar campos obrigatórios, datas e meios permitidos, rejeitar associações
  inválidas e preservar a integridade da base de dados.
- **#19 e #20:** permaneceram fechadas no GitHub e não foram reabertas para esta Sprint.
- **#27:** ficou no marco Sprint 5 do GitHub e não foi entregue nesta Sprint.

## 8. Planeamento (Sprint Planning)
O objectivo foi implementar a consulta de encarregados e o histórico de contactos.
O trabalho técnico foi organizado em #75, #76 e #77. As issues #19 e #20 continuaram
fechadas no quadro; #27 permaneceu associada à Sprint 5.

## 9. Registo de Daily Scrums
### Daily Scrum — 28/12/2026, 19h00

| Membro | O que fiz | O que vou fazer | Bloqueios |
| --- | --- | --- | --- |
| Adianeth | Confirmei que #27 está no marco Sprint 5 e não no quadro desta Sprint. | Vou rever a PR do histórico de contactos (#76) quando estiver pronta. | Não tenho bloqueios. |
| José | Implementei o histórico de contactos por aluno e encarregado (#76) e abri a PR #100 com migração, rotas e testes. | Vou acompanhar a revisão e a integração da funcionalidade. | Não tenho bloqueios. |
| Michele | Concluí a verificação dos dados fictícios (#72) e os testes de permissões da PR #98. | Vou iniciar a consulta e gestão de encarregados na ficha do aluno (#75). | Não tenho bloqueios. |

### Daily Scrum — 29/12/2026, 16h00

| Membro | O que fiz | O que vou fazer | Bloqueios |
| --- | --- | --- | --- |
| Adianeth | Aprovei e integrei a PR #100, concluindo o histórico de contactos (#76). | Vou acompanhar a implementação de #75 e rever a PR quando estiver pronta. | Não tenho bloqueios. |
| José | Concluí o histórico de contactos (#76); a PR #100 está integrada em `main`. | Vou apoiar a validação do histórico e acompanhar #77. | Não tenho bloqueios. |
| Michele | Estou a implementar a consulta e gestão de encarregados na ficha do aluno (#75). | Vou submeter a implementação à revisão e avançar com as validações de #77. | Não tenho bloqueios. |

### Daily Scrum — 30/12/2026, 16h00

| Membro | O que fiz | O que vou fazer | Bloqueios |
| --- | --- | --- | --- |
| Adianeth | A PR #100, que aprovei e integrei ontem, já disponibiliza #76 em `main`. | Vou acompanhar a revisão da PR #103, relativa a #75. | Não tenho bloqueios. |
| José | Concluí a implementação do histórico (#76); a PR #100 foi integrada em `main` no dia 29/12. | Vou apoiar a validação e acompanhar as alterações de #75 e #77. | Não tenho bloqueios. |
| Michele | Concluí a implementação de #75 e submeti a PR #103 para revisão. | Vou finalizar as validações dos campos, associações e integridade dos contactos (#77). | Não tenho bloqueios. |

### Daily Scrum — 31/12/2026, 12h00

| Membro | O que fiz | O que vou fazer | Bloqueios |
| --- | --- | --- | --- |
| Adianeth | Aprovei e integrei a PR #100 (#76) no dia 29/12. | Vou actualizar a documentação da Sprint e preparar a próxima iteração. | Não tenho bloqueios. |
| José | Revisei e integrei as PRs #103 e #105; os testes registados na PR #105 passaram. | Vou acompanhar as pendências do backlog e da documentação. | Não tenho bloqueios. |
| Michele | Integrei a consulta e gestão de encarregados (#75) e preparei a PR #105 com as validações de #77; `npm test` passou. | Vou acompanhar a revisão final e completar o registo dos resultados. | A issue #77 continua aberta no quadro. |

## 10. Trabalho realizado
- #76 — migração, rotas protegidas e consulta do histórico por aluno e encarregado,
  integradas pela PR #100 em 29/12.
- #75 — consulta e gestão de encarregados na ficha do aluno, integrada pela PR #103
  em 31/12.
- #77 — validações de campos, associação e integridade testadas pela PR #105, integrada
  em 31/12; issue ainda aberta.
- #19 e #20 não foram reabertas; #27 ficou no quadro da Sprint 5.

## 11. Pull Requests associadas
- PR #100 — histórico de contactos por aluno e encarregado (#76), integrada em 29/12.
- PR #103 — consulta e gestão de encarregados (#75), integrada em 31/12.
- PR #105 — testes de validação e integridade dos contactos (#77), integrada em 31/12.
- PR #104 — registo documental da Daily Scrum, integrada em 31/12.

## 12. Revisões de código
Rotação: Adianeth revê José; José revê Michele; Michele revê Adianeth. Adianeth
aprovou a PR #100; José aprovou as PRs #103, #104 e #105 antes da integração.

## 13. Testes
- PR #100 — 16/16 testes automatizados passaram.
- PR #103 — `npm test`: 19 testes passaram.
- PR #105 — `npm test`: todos os testes passaram; foram testadas datas e meios inválidos,
  assuntos vazios, associações inválidas e alunos inexistentes.
- PR #104 — alteração documental, sem testes de código.

## 14. Demonstração (Sprint Review)
Não há registo de uma Sprint Review formal ou de feedback de stakeholders. O incremento
entregue está nas PRs #100 e #103; a validação dos contactos foi integrada pela PR #105.

## 15. Resultados
- #75 e #76 foram integradas em `main` durante a Sprint.
- A PR #105 implementou e testou a validação de #77, mas a issue continua aberta no quadro.
- #19 e #20 permaneceram fechadas; #27 ficou atribuída à Sprint 5 no quadro.

## 16. Retrospectiva
- **Correu bem:** o histórico de contactos e a gestão de encarregados foram integrados
  com revisão por outro membro; os testes de #77 cobriram entradas e associações inválidas.
- **A melhorar:** #77 não foi fechada no quadro, #19 e #20 não foram reabertas, e #27
  não correspondeu à Sprint 3 no quadro.
- **Acção:** associar cada PR à issue com `Closes #n` e confirmar o âmbito no quadro
  antes do início da Sprint.

## 17. Métricas
| Medida | Valor | Nota |
| --- | --- | --- |
| WIP máximo | Não calculável | O histórico de estados do quadro não está disponível. |
| Throughput | 2 itens | #75 e #76 entregues na Sprint; #77 permanece aberta apesar da integração da PR #105. |
| Idade do item mais antigo em curso | Não calculável | Não há timestamp de entrada em «Em curso» para #77. |
| Tempo de ciclo (3 PRs) | #100: 15h45m56s; #103: 38h39m25s; #105: 16m25s | Proxy desde a abertura da PR até à integração; não há timestamps consistentes do primeiro commit para o ciclo estrito. |

## 18. Problemas e impedimentos
- As issues #19 e #20 continuaram fechadas e não foram reabertas para esta Sprint.
- A issue #77 permanece aberta no quadro, embora a PR #105 esteja integrada.
- A issue #27 está no marco Sprint 5, fora do âmbito da Sprint 3.

## 19. Lições aprendidas
- Associar as PRs às issues com `Closes #n` evita que uma entrega integrada permaneça
  aberta no quadro.
- Confirmar marcos e atribuições das issues antes do planeamento evita divergências
  entre o documento da Sprint e o quadro.

## 20. Critérios de encerramento
- PRs #100, #103, #104 e #105 revistas e integradas.
- #75 e #76 entregues; #77 testada e integrada, mas issue ainda aberta.
- #19 e #20 não reabertas; #27 mantida na Sprint 5 conforme o quadro.
- Tag `Ciclo-2-sprint-3` criada no commit de merge deste fecho.
- Métricas e registos desta Sprint preenchidos.
