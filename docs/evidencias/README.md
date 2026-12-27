# Evidências para avaliação

Este documento inventaria onde encontrar as evidências reais que comprovam o processo de
desenvolvimento do grupo G3M1. **Não são usadas capturas falsas nem imagens da Internet;**
a equipa recolhe as capturas reais na interface do GitHub e durante as demonstrações.

O plano operacional detalhado da continuação do ciclo está em
[guia-continuacao-ciclo2.md](../../docs/guias/guia-continuacao-ciclo2.md) e na sua
[versão PDF](../../docs/guias/guia-continuacao-ciclo2.pdf).

A avaliação do professor divide-se em Processo (40%), Produto (30%) e Defesa individual
(30%).

## Tabela de evidências

| Evidência | O que comprova | Onde obter | Estado |
| --- | --- | --- | --- |
| Configuração das 5 Sprints | Iterações oficiais do Ciclo 2 | GitHub Projects «Caderneta Digital - Ciclo 2 - G3M1», campo **Sprint** | A recolher (captura) |
| Product Backlog | Ordem e prioridade dos itens | GitHub Projects, vista «Lista do produto» | A recolher (captura) |
| Sprint Backlog | Itens selecionados por sprint | GitHub Projects, vista «Sprint actual» + `sprints/sprint-N.md` | A recolher |
| Quadro Kanban | Fluxo e limite WIP 3 | GitHub Projects, colunas Backlog→Feito | A recolher (captura) |
| Issues com critérios de aceitação | Definição do trabalho | GitHub → Issues | A recolher |
| Atribuição de responsáveis | Quem faz o quê | Issues/PRs (assignees) | A recolher |
| Branches por issue | Um branch por issue | GitHub → Branches / `git branch -a` | Parcial |
| Pull Requests | Integração e `Closes #n` | GitHub → Pull Requests | Parcial |
| Revisões de código | Revisão por outro membro | Reviews dentro das PRs | A recolher |
| Resultados dos testes | Verificação do produto | [relatorio-de-testes.md](../testes/relatorio-de-testes.md) | Parcial (11/11 sem BD) |
| Registos das cerimónias Scrum | Planning, Daily, Review, Retro | `sprints/sprint-N.md` | Em construção |
| Demonstrações funcionais | Incremento a funcionar | Vídeos/capturas na Sprint Review | Pendente |
| Métricas Kanban | Saúde do fluxo | [metricas.md](../processo/metricas.md) + `sprints/` | Pendente (sem dados do Ciclo 2) |
| Tags Git | Fecho de cada sprint | `git tag` (`sprint-1`..`sprint-5`) | Parcial (1–3 existem do Ciclo 1) |

## Como recolher

1. **Capturas do quadro:** vistas «Lista do produto» e «Sprint actual», com as colunas e
   o limite de WIP visíveis.
2. **Configuração das sprints:** vista com o campo Sprint e as cinco iterações.
3. **PRs e revisões:** abrir cada PR e capturar a revisão aprovada por outro membro.
4. **Demonstrações:** gravar o percurso funcional na Sprint Review.
5. **Tags:** `git tag` e `git log --oneline --graph`.

As capturas e vídeos são guardados pela equipa; este documento apenas indica onde os
obter e qual o estado.
