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
| Integração | Integração das branches `14-resumo` e `12-estado-medidas`. |

## 5. Sprint Backlog
| Tarefa | Responsável | Estado |
| --- | --- | --- |
| Reestruturar pastas em `docs/` e `sprints/`. | Adianeth | Em curso |
| Refatorar processo, requisitos e arquitectura. | Adianeth / José / Michele | Em curso |
| Criar `sprints/sprint-1..5.md`. | Adianeth | Em curso |
| Criar templates `.github/` e `CONTRIBUTING`. | Adianeth | Em curso |
| Integrar testemunhas e resumo na `main`. | José / Michele | Pendente |

## 6. Responsáveis
- Adianeth — documentação, quadro, integração (Scrum Master).
- José — backlog e critérios de aceitação (Product Owner).
- Michele — estrutura, base de dados e testes.

## 7. Critérios de aceitação
- Estrutura de pastas coerente e documentada.
- Documentos sem duplicações nem conteúdo obsoleto.
- Os cinco documentos de sprint criados com estrutura consistente.
- Templates do GitHub disponíveis.
- Documentação coerente com o código.

## 8. Planeamento (Sprint Planning)
A equipa arrancou o Ciclo 2 a 23/12/2026. O trabalho definido está reflectido no
Sprint Backlog (§5) e no objectivo (§3): reorganizar a documentação e o processo e
integrar o que ficou pendente do Ciclo 1. Não existe acta de Planning com hora e
participantes registados, pelo que não se inventa uma cerimónia.

## 9. Registo de Daily Scrums
Sem registo de Daily Scrum nesta Sprint. A actividade decorreu de forma
concentrada no dia 23/12/2026.

## 10. Trabalho realizado
- Reorganização das pastas de documentação (`docs/arquitectura`, `docs/requisitos`,
  `docs/processo`, `docs/testes`, `docs/utilizacao`, `docs/evidencias`).
- Refactor do processo para o Ciclo 2 e criação dos documentos complementares.
- Separação dos requisitos em funcionais, não funcionais e casos de uso.
- Limpeza do modelo de dados (conteúdo duplicado removido e alinhado com `db/schema.sql`).
- Reestruturação do README em três secções.
- Criação dos templates `.github/` e `sprints/sprint-1..5.md`.

## 11. Pull Requests associadas
- **PR #68** — reorganização da documentação e do processo Scrum/Kanban para o
  Ciclo 2, na branch `docs/63-organizacao-ciclo-2`. Integra os commits `06007c7`
  («Reorganiza documentação e processo Scrum/Kanban para o Ciclo 2») e `321f893`
  («Regista a PR #68 nas sprints 1 e 2 do Ciclo 2»).
- Criada e **integrada em `main` a 23/12/2026** (merge `0f4cf97`), após revisão
  aprovada por José e Silva. Fecha #63 e #66.

## 12. Revisões de código
Rotação do grupo: Adianeth revê José; José revê Michele; Michele revê Adianeth.
A PR #68 foi revista e **aprovada por José e Silva** (`esilvajosej-cell`) a
23/12/2026, às 23h23, cumprindo o ruleset `proteger-main` (uma aprovação de outro
membro antes do merge).

## 13. Testes
Testes automáticos sem base de dados: **11 passaram, 0 falharam**
(`node --test test/validar.test.js test/autenticacao.test.js`). Ver
[relatório de testes](../docs/testes/relatorio-de-testes.md).

## 14. Demonstração (Sprint Review)
Sem acta de Review formal. O resultado revisto pela equipa foi a PR #68
(reorganização da documentação e do processo), apresentada e integrada em `main`.

## 15. Resultados
- A PR #68 foi revista, aprovada e integrada em `main` (merge `0f4cf97`,
  «Merge pull request #68 from Michele-Menga/docs/63-organizacao-ciclo-2»).
- A estrutura documental do Ciclo 2 ficou criada: pastas `docs/` reorganizadas,
  requisitos separados (funcionais, não funcionais, casos de uso), modelo de dados
  limpo e alinhado com `db/schema.sql`, e os cinco documentos `sprints/sprint-1..5.md`.
- Issues #63, #66 e #67 fechadas. A #65 (auditoria das correspondências) permanece
  aberta para o José concluir a verificação.

## 16. Retrospectiva
- **O que correu bem:** a reorganização ficou concluída e integrada em `main` no
  mesmo dia; o processo de revisão por outro membro funcionou.
- **O que correu mal:** o Ciclo 2 arrancou tarde (dias 20–22 sem actividade) e não
  ficaram registadas as cerimónias.
- **Melhorias para a Sprint 2:** registar Planning, Dailies, Review e Retrospectiva
  com data e participantes; não fechar issues sem a implementação correspondente.

## 17. Métricas
| Medida | Valor | Nota |
| --- | --- | --- |
| WIP máximo | 1 | Um único item activo: a PR #68. |
| Throughput | 1 | Uma PR integrada em `main` (#68). |
| Idade do item mais antigo em curso | Inferior a 1 dia | Item criado e integrado a 23/12. |
| Tempo de ciclo (3 itens) | Não aplicável | Só um item de fluxo nesta Sprint. |

## 18. Problemas e impedimentos
- Início tardio do Ciclo 2 em relação ao calendário (dias 20–22 sem actividade).
- Trabalho do fim do Ciclo 1 ainda em branches, por integrar.

## 19. Lições aprendidas
- As branches do fim do Ciclo 1 (#12, #13, #14) ficaram fora da `main`; é preciso
  integrar cada funcionalidade com PR e merge, não deixá-la «presa» numa branch.
- Fechar uma issue não substitui a implementação: issues como #19, #20 e #21 estão
  fechadas sem código correspondente e devem ser reabertas ou substituídas.
- O Ciclo 2 deve começar com as cerimónias registadas desde o primeiro dia útil.

## 20. Critérios de encerramento
- Todos os itens do Sprint Backlog cumprem a Definição de Pronto.
- PR da reorganização revista e aprovada por outro membro.
- Tag `sprint-1` (2.º ciclo) criada no fim da sprint.
- Métricas e registos das cerimónias preenchidos.
