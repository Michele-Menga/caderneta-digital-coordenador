# Métricas de fluxo Kanban

As métricas de fluxo mostram se o processo está saudável: se há trabalho a acumular, se
os itens andam depressa e onde estão as esperas. Recolhem-se no fim de cada sprint.

> **Não são inventados números.** Quando não existem dados suficientes para calcular uma
> métrica, ela fica **pendente** e explica-se o que falta recolher. É o caso do
> Ciclo 1, cujo histórico de estados do quadro não foi preservado.

## 1. Métricas recolhidas

| Métrica | O que mede | Origem dos dados |
| --- | --- | --- |
| WIP (máximo) | Maior número de itens em `Em curso` ao mesmo tempo. | Histórico de estados do quadro / contagem na Review. |
| Throughput | Número de itens concluídos no período. | Issues fechadas com PR integrado. |
| Idade do item mais antigo em curso | Quanto tempo um item está parado em `Em curso`. | Hora da Review menos o primeiro commit do item ainda aberto mais antigo. |
| Tempo de ciclo | Do início do trabalho à integração, para três itens. | Hora do merge menos o primeiro commit de cada issue. |

## 2. Método de cálculo

- **WIP máximo:** contar os cartões em `Em curso` em cada momento do dia e guardar o
  maior valor. Alternativa: reconstruir pelo histórico de eventos do GitHub Projects.
- **Throughput:** contar as issues fechadas por merge aprovado dentro do intervalo da
  sprint.
- **Idade do item mais antigo em curso:** identificar o item aberto mais antigo em
  `Em curso` e subtrair ao instante de medição (idealmente a Review) o timestamp do
  primeiro commit desse item.
- **Tempo de ciclo:** para cada um de três itens escolhidos, subtrair ao timestamp do
  merge o timestamp do primeiro commit da respectiva branch.

As marcas temporais são obtidas do histórico do Git (`git log`, `git show`) e do
histórico de eventos do GitHub Projects.

## 3. Como a equipa usa as métricas

- Na **Retrospective**, discutir o que os números revelam (acumulação, esperas,
  itens presos) e decidir uma a três melhorias.
- Se o WIP passou de 3, perceber porquê e ajustar.
- Se o tempo de ciclo de um item for alto, procurar a causa (dependência, bloqueio,
  revisão lenta) e documentá-la.

## 4. Estado actual

O Ciclo 2 começou a 23/12/2026. Nesta fase não existem ainda dados de fluxo do Ciclo 2;
as métricas serão preenchidas à medida que as sprints decorrerem, nos ficheiros
`sprints/sprint-N.md`. Os dados do Ciclo 1 estão registados em
[sprints/ciclo-1/](../../sprints/ciclo-1/), com as limitações aí explicadas.
