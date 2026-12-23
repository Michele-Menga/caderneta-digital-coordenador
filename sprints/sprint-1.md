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
Pendente de realização ou registo. A equipa começou a trabalhar a 23/12.

## 9. Registo de Daily Scrums
Pendente de realização ou registo.

## 10. Trabalho realizado
- Reorganização das pastas de documentação (`docs/arquitectura`, `docs/requisitos`,
  `docs/processo`, `docs/testes`, `docs/utilizacao`, `docs/evidencias`).
- Refactor do processo para o Ciclo 2 e criação dos documentos complementares.
- Separação dos requisitos em funcionais, não funcionais e casos de uso.
- Limpeza do modelo de dados (conteúdo duplicado removido e alinhado com `db/schema.sql`).
- Reestruturação do README em três secções.
- Criação dos templates `.github/` e `sprints/sprint-1..5.md`.

## 11. Pull Requests associadas
- **PR #68** — reorganização da documentação e do processo Scrum/Kanban para o Ciclo 2,
  na branch `docs/63-organizacao-ciclo-2`. Referencia #63 e #66 **sem as fechar**: a
  conclusão depende de revisão e validação pela equipa.
- Criada a 23/12/2026 (último dia da Sprint 1). Fica **em revisão**; o ruleset
  `proteger-main` exige a aprovação de outro membro. A revisão e o merge passam para a
  Sprint 2 (ver [sprint-2.md](./sprint-2.md)).

## 12. Revisões de código
Rotação do grupo: Adianeth revê José; José revê Michele; Michele revê Adianeth.
Pendente de registo.

## 13. Testes
Testes automáticos sem base de dados: **11 passaram, 0 falharam**
(`node --test test/validar.test.js test/autenticacao.test.js`). Ver
[relatório de testes](../docs/testes/relatorio-de-testes.md).

## 14. Demonstração (Sprint Review)
Pendente de realização ou registo.

## 15. Resultados
Pendente de realização ou registo.

## 16. Retrospectiva
Pendente de realização ou registo.

## 17. Métricas
| Medida | Valor | Nota |
| --- | --- | --- |
| WIP máximo | Pendente | Sem dados de fluxo do Ciclo 2. |
| Throughput | Pendente | — |
| Idade do item mais antigo em curso | Pendente | — |
| Tempo de ciclo (3 itens) | Pendente | — |

## 18. Problemas e impedimentos
- Início tardio do Ciclo 2 em relação ao calendário (dias 20–22 sem actividade).
- Trabalho do fim do Ciclo 1 ainda em branches, por integrar.

## 19. Lições aprendidas
Pendente de realização ou registo.

## 20. Critérios de encerramento
- Todos os itens do Sprint Backlog cumprem a Definição de Pronto.
- PR da reorganização revista e aprovada por outro membro.
- Tag `sprint-1` (2.º ciclo) criada no fim da sprint.
- Métricas e registos das cerimónias preenchidos.
