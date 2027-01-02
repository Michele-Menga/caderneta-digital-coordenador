# Sprint 1 — Ciclo 2

## 1. Identificação
Sprint 1 do Ciclo 2 · grupo G3M1.

## 2. Datas
20/12/2026 a 23/12/2026.

> **Nota de registo.** A equipa só começou efectivamente a trabalhar no Ciclo 2 em
> 23/12/2026. Os dias 20, 21 e 22 não tiveram actividade efectiva registada. Não são
> inventados trabalho, reuniões ou decisões para esses dias.

## 3. Objectivo
Reorganizar a documentação e o processo para o Ciclo 2 e integrar o trabalho que ficou
em branches no fim do Ciclo 1, deixando o repositório pronto para as sprints seguintes.

## 4. Product Backlog Items seleccionados
| Item | Descrição |
| --- | --- |
| #63 | Reorganizar a documentação e o processo Scrum/Kanban para o Ciclo 2. |
| #66 | Preparar os cinco documentos das Sprints do Ciclo 2. |
| #64 | Integração de testemunhas (trabalho da branch `13-testemunhas`). |
| #67 | Confirmar o quadro, os membros, as vistas e o campo Iteration. |
| Integração | Integração das branches `14-resumo` e `12-estado-medidas`. |

## 5. Sprint Backlog
| Tarefa | Responsável | Estado |
| --- | --- | --- |
| Reestruturar pastas em `docs/` e `sprints/`. | Adianeth | Concluída |
| Refatorar processo, requisitos e arquitectura. | Adianeth / José / Michele | Concluída |
| Criar `sprints/sprint-1..5.md`. | Adianeth | Concluída |
| Criar templates `.github/` e `CONTRIBUTING`. | Adianeth | Concluída |
| Integrar testemunhas, resumo e medidas na `main`. | José / Michele | Concluída |
| Confirmar quadro, membros, vistas e Iteration. | Michele | Concluída |
| Auditar a correspondência entre issues, PRs e código. | José | Pendente (#65) |

## 6. Responsáveis
- Adianeth — documentação, quadro, integração (Scrum Master e Developer).
- José — backlog e critérios de aceitação (Product Owner e Developer).
- Michele — estrutura, base de dados e testes (Developer).

## 7. Contribuições dos três membros
Registo por membro, assente em artefactos reais (commits, PRs e issues). Não se atribui
trabalho sem evidência.

- **Adianeth Tomás** (`adianethparacontas-bit`, Scrum Master/Dev)
  - Reorganização da documentação e do processo: commits `06007c7`
    («Reorganiza documentacao e processo Scrum/Kanban para o Ciclo 2») e `321f893`
    («Regista a PR #68 nas sprints 1 e 2 do Ciclo 2»).
  - Autora das PRs #68 e #92 (documentação do Ciclo 2).
  - Responsável pelas issues #63 e #66.
  - Criação dos documentos `sprints/sprint-1..5.md` e dos templates `.github/`.

- **José e Silva** (`esilvajosej-cell`, Product Owner/Dev)
  - Revisão e **aprovação** da PR #68 (23/12/2026, 23h23).
  - **Merge** da PR #68 em `main` (merge commit `0f4cf97`).
  - Responsável pela issue #65 (auditoria da correspondência entre issues, PRs e
    código), ainda aberta.

- **Michele Menga** (`Michele-Menga`, Dev)
  - Responsável pelas issues #64 (integração/validação de testemunhas) e #67
    (confirmação do quadro, membros, vistas e Iteration).
  - Contribuiu com as branches funcionais `12-estado-medidas`, `14-resumo` e
    `13-testemunhas`, integradas em `main` pelos PRs #60, #61 e #62.

> **Lacuna assinalada.** Não existe registo de horas de trabalho por membro. A
> separação acima é por artefactos, não por estimativa de esforço.

## 8. Critérios de aceitação
- Estrutura de pastas coerente e documentada.
- Documentos sem duplicações nem conteúdo obsoleto.
- Os cinco documentos de sprint criados com estrutura consistente.
- Templates do GitHub disponíveis.
- Documentação coerente com o código.

## 9. Definition of Done (DoD)
Definição de Pronto aplicável a cada item desta Sprint, alinhada com o template de PR
e com as regras do repositório:

- [x] Critérios de aceitação da issue cumpridos.
- [x] Testes executados e resultados registados (11 passaram, 0 falharam — §15).
- [x] Sem segredos no código; SQL parametrizado; rotas verificam sessão e perfil.
- [ ] Acessibilidade aplicável verificada — **sem evidência** nesta Sprint.
- [x] Documentação actualizada (documentos de sprint e `docs/`).
- [x] Issue vinculada via `Closes #n` no PR.
- [x] Revista por outro membro e aprovada antes do merge (ruleset `proteger-main`).

> A verificação de acessibilidade não tem evidência registada e fica assinalada como
> pendente.

## 10. Planeamento (Sprint Planning)
A equipa arrancou o Ciclo 2 a 23/12/2026. O trabalho definido está reflectido no
Sprint Backlog (§5) e no objectivo (§3): reorganizar a documentação e o processo e
integrar o que ficou pendente do Ciclo 1. Não existe acta de Planning com hora e
participantes registados, pelo que não se inventa uma cerimónia.

## 11. Registo de Daily Scrums
### Daily Scrum — 23/12/2026, 20h30

| Membro | O que fiz | O que vou fazer | Bloqueios |
| --- | --- | --- | --- |
| Adianeth | Reorganizei a documentação e o processo do Ciclo 2, concluí os documentos das Sprints e submeti a PR #68, já integrada em `main`. | Vou preparar as validações de permissões e sessão das issues #70 e #71. | Não tenho bloqueios. |
| José | Revisei e aprovei a PR #68 e integrei a reorganização documental em `main`. | Vou executar os cenários de aceitação (#73) e validar a arquitectura tecnológica (#74). | A divergência sobre a stack precisa de decisão antes de qualquer migração (#74). |
| Michele | Confirmei o quadro, os membros, as vistas e o campo Iteration (#67), e validei a integração das testemunhas (#64). | Vou avançar com os testes de acessibilidade e dos módulos (#25 e #26), além da verificação dos dados fictícios (#72). | Não tenho bloqueios. |

## 12. Trabalho realizado
- Reorganização das pastas de documentação (`docs/arquitectura`, `docs/requisitos`,
  `docs/processo`, `docs/testes`, `docs/utilizacao`, `docs/evidencias`).
- Refactor do processo para o Ciclo 2 e criação dos documentos complementares.
- Separação dos requisitos em funcionais, não funcionais e casos de uso.
- Limpeza do modelo de dados (conteúdo duplicado removido e alinhado com `db/schema.sql`).
- Reestruturação do README em três secções.
- Criação dos templates `.github/` e `sprints/sprint-1..5.md`.

## 13. Pull Requests associadas
- **PR #68** — reorganização da documentação e do processo Scrum/Kanban para o
  Ciclo 2, na branch `docs/63-organizacao-ciclo-2`. Integra os commits `06007c7`
  («Reorganiza documentação e processo Scrum/Kanban para o Ciclo 2») e `321f893`
  («Regista a PR #68 nas sprints 1 e 2 do Ciclo 2»).
  Criada e **integrada em `main` a 23/12/2026** (merge `0f4cf97`), após revisão
  aprovada por José e Silva. Fecha #63 e #66.
- **PR #92** — «Humaniza os registos das sprints e alinha o backlog do Ciclo 2»,
  na branch `docs/63-organizacao-ciclo-2`. Integrada em `main` (merge `2fbd1c2`) a
  23/12/2026, 23h52. Registo documental do Ciclo 2.

## 14. Revisões de código
Rotação do grupo: Adianeth revê José; José revê Michele; Michele revê Adianeth.
A PR #68 foi revista e **aprovada por José e Silva** (`esilvajosej-cell`) a
23/12/2026, às 23h23 (UTC), cumprindo o ruleset `proteger-main` (uma aprovação de
outro membro antes do merge).

## 15. Testes
Testes automáticos sem base de dados: **11 passaram, 0 falharam**
(`node --test test/validar.test.js test/autenticacao.test.js`). Ver
[relatório de testes](../docs/testes/relatorio-de-testes.md).

## 16. Demonstração (Sprint Review)
Sem acta de Review formal. O incremento revisto pela equipa foi a PR #68
(reorganização da documentação e do processo), apresentada e integrada em `main`.
Não há registo de feedback de stakeholders nem de reunião efectivamente realizada;
o que existe é o resultado observável: merge aprovado em `main`.

## 17. Resultados
- A PR #68 foi revista, aprovada e integrada em `main` (merge `0f4cf97`,
  «Merge pull request #68 from Michele-Menga/docs/63-organizacao-ciclo-2»).
- A estrutura documental do Ciclo 2 ficou criada: pastas `docs/` reorganizadas,
  requisitos separados (funcionais, não funcionais, casos de uso), modelo de dados
  limpo e alinhado com `db/schema.sql`, e os cinco documentos `sprints/sprint-1..5.md`.
- Issues #63, #64, #66 e #67 fechadas. A #65 (auditoria das correspondências)
  permanece aberta para o José concluir a verificação.

## 18. Retrospectiva
- **O que correu bem:** a reorganização ficou concluída e integrada em `main` no
  mesmo dia; o processo de revisão por outro membro funcionou.
- **O que correu mal:** o Ciclo 2 arrancou tarde (dias 20–22 sem actividade) e não
  ficaram registadas a Planning, a Review e a Retrospectiva.
- **Melhorias para a Sprint 2:** registar Planning, Dailies, Review e Retrospectiva
  com data e participantes; não fechar issues sem a implementação correspondente.

> **Nota.** Esta retrospectiva é um registo retrospectivo feito a partir dos
> artefactos (commits, PRs, issues), não a acta de uma reunião realizada. Não houve
> cerimónia de Retrospective com data e participantes registados.

## 19. Métricas Kanban
As métricas usam apenas eventos com data/hora registados no GitHub e no Git (criação
e fecho de issues/PRs). Onde não existe evidência, o valor é assinalado como lacuna —
não se apresentam estimativas como medições.

| Medida | Valor | Método / fonte |
| --- | --- | --- |
| WIP (máximo) | 1 | Um único item de fluxo activo em simultâneo (a PR #68). **Lacuna:** o quadro não é confirmável por API (scope `read:project`); o valor assenta na ordem dos eventos, não na coluna do quadro. |
| Throughput | 2 PRs + 4 issues | PRs integradas em `main` a 23/12: #68 e #92. Issues fechadas: #63, #64, #66, #67. |
| Idade do item mais antigo em curso | ≈ 2h 07m (issue #65) | #65 criada 23/12 21:45:13Z e ainda aberta; referência = último merge da Sprint (23/12 23:52:04Z). **Lacuna:** sem timestamp de entrada em «Em curso». |
| Cycle time — 3 issues | ver tabela abaixo | Proxy: criação → fecho da issue (a entrada em «Em curso» não está registada). |

Cycle time de três issues (criação → fecho, UTC):

| Issue | Criação | Fecho | Cycle time |
| --- | --- | --- | --- |
| #63 | 23/12 21:02:17 | 23/12 22:30:43 | 1h 28m 26s |
| #64 | 23/12 21:44:56 | 23/12 22:30:44 | 45m 48s |
| #66 | 23/12 21:45:43 | 23/12 22:30:43 | 45m 00s |

Ciclo de vida da PR #68 (item mais representativo): criada 23/12 23:00:16Z →
integrada 23/12 23:24:48Z = **24m 32s**.

> **Limitação.** O «cycle time» rigoroso (do início de trabalho ao «Feito») não é
> medível por falta do timestamp de entrada em «Em curso» no quadro. Os valores acima
> são o intervalo criação→fecho, o mais próximo obtenível com dados reais.

## 20. Itens concluídos e pendentes

**Concluídos**
- Issues: #63, #64, #66 e #67 (fechadas a 23/12/2026, 22:30 UTC).
- Pull Requests: #68 (merge `0f4cf97`, 23/12 23:24) e #92 (merge `2fbd1c2`, 23/12 23:52).
- Documentos `sprints/sprint-1..5.md` e templates `.github/` criados.
- Reorganização de `docs/` e alinhamento com `db/schema.sql`.

**Pendentes**
- Issue #65 — auditoria da correspondência entre issues, PRs e código (responsável
  José), ainda aberta no fim da Sprint.
- Verificação de acessibilidade (item de DoD sem evidência — §9).

## 21. Problemas e impedimentos
- Início tardio do Ciclo 2 em relação ao calendário (dias 20–22 sem actividade).
- Trabalho do fim do Ciclo 1 ainda em branches, por integrar.
- Falta de registo da Planning, da Review e da Retrospectiva.

## 22. Lições aprendidas
- As branches do fim do Ciclo 1 (#12, #13, #14) ficaram fora da `main`; é preciso
  integrar cada funcionalidade com PR e merge, não deixá-la «presa» numa branch.
- Fechar uma issue não substitui a implementação: issues como #19, #20 e #21 estão
  fechadas sem código correspondente e devem ser reabertas ou substituídas.
- O Ciclo 2 deve começar com as cerimónias registadas desde o primeiro dia útil.

## 23. Commit final e tag
- **Commit de fecho** da Sprint 1 (Ciclo 2): `2fbd1c2`
  («Merge pull request #92 from Michele-Menga/docs/63-organizacao-ciclo-2»), topo da
  `main` a 23/12/2026.
- **Tag anotada:** `ciclo-2-sprint-1`, criada sobre `2fbd1c2`, mensagem
  «Fecho da Sprint 1 - Ciclo 2 (23/12/2026)».
- Nota: a tag `sprint-1` pertence ao Ciclo 1 (`f3bac2c`, objecto `c9335ba`) e **não**
  foi alterada nem reutilizada.

## 24. Critérios de encerramento
- Todos os itens do Sprint Backlog cumprem a Definição de Pronto, excepto o item de
  acessibilidade assinalado como pendente (§9).
- PR da reorganização revista e aprovada por outro membro.
- Tag `ciclo-2-sprint-1` criada no fim da sprint.
- Métricas e registos das cerimónias preenchidos.
