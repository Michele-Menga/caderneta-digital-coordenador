# Sprint 2 — Registo final

As evidências disponíveis no repositório cobrem principalmente 12 e 13/12/2026. Não foi encontrada uma ata que confirme as datas formais de início e fim da Sprint. Este documento separa os factos verificáveis das cerimónias e métricas sem registo, sem preencher lacunas com suposições.

## Objectivo

Consolidar os fluxos do MVP relacionados com autenticação, alunos, cursos e turmas: corrigir problemas descobertos nos testes, completar os dados pessoais dos alunos, gerir cursos e turmas, validar o ano lectivo e integrar o filtro de cursos por tipo.

## Sprint Backlog e resultados

As issues #41–#47 foram fechadas em 13/12/2026.

| Issue | Trabalho | Resultado |
| --- | --- | --- |
| #41 | Corrigir o erro de `fetch` no primeiro login. | Fechada. |
| #42 | Validar o nome da turma. | Fechada. |
| #43 | Validar o ano lectivo. | Fechada. |
| #44 | Actualizar os dados pessoais do aluno (`bi`, `morada` e `contacto`). | Fechada. |
| #45 | Permitir adicionar e eliminar cursos. | Fechada. |
| #46 | Filtrar os cursos por tipo no registo do aluno (`PUNIV`/`Técnico`). | Fechada. |
| #47 | Permitir eliminar turmas. | Fechada. |

Também foram implementados o preenchimento opcional de dados a partir da consulta de BI, a regra que impede o mesmo aluno de se inscrever em mais de uma turma no mesmo ano lectivo e a eliminação transaccional de dados dependentes do aluno.

## Sprint Planning

- **Data, hora e participantes:** não documentados nas evidências consultadas.
- **Objectivo e trabalho seleccionado:** reconstruídos a partir das issues #41–#47 e das alterações registadas nos commits; não foi localizada uma ata de Planning nem estimativas de capacidade.
- **Distribuição formal das tarefas:** não documentada.

## Daily Scrum

Foi localizado um registo, datado de **13/12/2026, 17:51**:

- **Adia**
  - **Fez:** #6, com login, sessão e perfis (a nota original indicava a PR como aberta), e testes de validação para o fecho da Sprint.
  - **Ia fazer:** rever #7, registar histórias/bugs no backlog e ajustar as validações do ano lectivo e do nome da turma.
  - **Bloqueios identificados:** erro de `fetch` no primeiro login, falta de restrição no nome da turma e falta de validação do ano lectivo corrente.
- **José**
  - **Fez:** revisão de #20 e trabalho na API de turmas.
  - **Ia fazer:** testar a página de turmas quando o #6 fosse integrado, adicionar eliminação de turmas/cursos e implementar a gestão de cursos com filtro por tipo.
  - **Bloqueios identificados:** dependência do fluxo de login e necessidade de clarificar regras de cursos e eliminação.
- **José (pelo Michele)**
  - **Fez:** #20 aceite e trabalho na API de alunos.
  - **Ia fazer:** actualizar a tabela/API de alunos com BI, morada e contacto, integrar o filtro de cursos e finalizar a página de alunos.
  - **Bloqueio identificado:** alteração da estrutura de dados e integração com cursos.

Não foi localizado outro registo de Daily Scrum. As notas acima reflectem o que foi registado nesse dia, não uma confirmação independente de cada actividade.

## Sprint Review

- **Data, hora, participantes e demonstração formal:** não documentados.
- **Resultado verificável:** as sete issues #41–#47 foram fechadas em 13/12/2026. O trabalho de cadastro de alunos foi integrado na branch `22-refactor-cursos-turmas` pela PR #49. A PR #52 (`23-sprint2-final`) é a entrega que reúne o trabalho da Sprint para `main`.
- **Validações reportadas durante o desenvolvimento:** autenticação, operações de alunos, inscrição duplicada no mesmo ano lectivo e eliminação de aluno com registos associados. A consulta externa de BI mantém um fallback que permite o preenchimento manual quando não há resultado.
- **Feedback de utilizadores/PO e alterações acordadas ao Product Backlog:** não documentados.

## Sprint Retrospective

Não foi localizada uma ata de Retrospective, pelo que não é possível atribuir conclusões ou decisões ao grupo.

**Pontos observáveis para a próxima Sprint (propostas, não decisões registadas):**

1. Registar Planning, Review e Retrospective no próprio dia, incluindo participantes, decisões e feedback.
2. Coordenar antecipadamente as alterações partilhadas entre alunos, cursos e turmas; a integração entre branches exigiu resolver conflitos.
3. Guardar evidências reproduzíveis das validações e dos resultados de testes junto das issues/PRs.

## Métricas de fluxo

| Medida | Valor | Evidência/limitação |
| --- | --- | --- |
| WIP máximo | Não disponível | Não foi encontrado histórico de estados do quadro Kanban. |
| Throughput | 7 issues | Issues #41–#47 fechadas em 13/12/2026. |
| Idade do item mais antigo em curso | Não disponível | Faltam os históricos de entrada no estado “Em curso” e a hora da Review. |
| Tempo de ciclo | Não disponível | Não há dados completos de início/fim do trabalho para calcular o ciclo de forma consistente. |

## Contributos e revisões verificáveis

| Membro | Contributos identificados | Revisões identificadas |
| --- | --- | --- |
| Adia | Alterações de alunos, consulta de BI e restrição de inscrição por ano lectivo; commits `e7da558`, `c7b4a9d` e `7e15ed3`. | Não foi localizada evidência suficiente para enumerar todas as revisões. |
| José | Gestão de cursos/turmas, filtro por tipo e validações; commits `e2803a0` e `0d515ce`. | Aprovou a PR #52. |
| Michele | O registo do Daily Scrum atribui-lhe trabalho na API de alunos através de “José (pelo Michele)”; não foi identificado um commit de implementação próprio nesta entrega. | Não foi localizada evidência suficiente para enumerar revisões. |

## Fecho da Sprint

- **PR de entrega para `main`:** [#52 — 23 sprint2 final](https://github.com/Michele-Menga/caderneta-digital-coordenador/pull/52).
- **Integração anterior do trabalho de alunos:** [#49 — Refatora cadastro de alunos e corrige origem da API](https://github.com/Michele-Menga/caderneta-digital-coordenador/pull/49), integrada em `22-refactor-cursos-turmas`.
- **Etiqueta `sprint-2`:** existe, mas aponta para o commit `6acd5dd` (merge da PR #40), anterior às alterações desta entrega. Por isso, não comprova o fecho da versão reunida na PR #52. A etiqueta não foi alterada neste trabalho, cujo escopo é apenas este ficheiro.
