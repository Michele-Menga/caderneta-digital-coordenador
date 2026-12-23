# Processo de desenvolvimento — Caderneta Digital

**Grupo:** G3M1 · **Disciplina:** Engenharia de Software I
**Documento:** visão geral do processo do Ciclo 2 (Scrum + Kanban).

Este documento é o ponto de entrada do processo. Os detalhes estão nos documentos
complementares desta pasta:

- [papeis-responsabilidades.md](./papeis-responsabilidades.md) — quem faz o quê.
- [definicao-de-pronto.md](./definicao-de-pronto.md) — quando um item está «Feito».
- [politicas-kanban.md](./politicas-kanban.md) — fluxo, colunas e limites WIP.
- [metricas.md](./metricas.md) — medidas de fluxo e como são calculadas.

## 1. Modelo de desenvolvimento adoptado

A equipa usa **Scrum** para o ritmo (sprints, eventos e incremento) e **Kanban** para
gerir o fluxo de trabalho dentro do quadro (colunas, limite WIP e métricas). O Scrum
dá o ciclo; o Kanban torna visível onde cada item está e onde estão os bloqueios.

O Manifesto Ágil guia as decisões da equipa: valoriza-se mais o indivíduo e a
interação, o software a funcionar, a colaboração com o cliente e a resposta à
mudança — sem abandonar a documentação, o plano e o rigor que o trabalho exige
(Beck et al., 2001).

## 2. Objectivo do produto

Até 08/01/2027, o coordenador de turno regista ocorrências com vários alunos, aplica
medidas a cada aluno e consulta o histórico de qualquer aluno, numa WebApp
responsiva, com acesso por perfil (coordenador e direcção) e apenas com dados
fictícios (Lei n.º 22/11).

O âmbito funcional está descrito em [requisitos-funcionais.md](../requisitos/requisitos-funcionais.md)
e a ordem de prioridade no Product Backlog está nesse mesmo documento (secção «Ordem do
Product Backlog»).

## 3. Calendário do Ciclo 2

O professor autorizou um ciclo entre 20/12/2026 e 10/01/2027, em cinco Sprints de
quatro dias. As datas estão configuradas no GitHub Projects e **não são alteradas**.

| Sprint | Início | Fim |
| --- | --- | --- |
| Sprint 1 | 20/12/2026 | 23/12/2026 |
| Sprint 2 | 24/12/2026 | 27/12/2026 |
| Sprint 3 | 28/12/2026 | 31/12/2026 |
| Sprint 4 | 01/01/2027 | 04/01/2027 |
| Sprint 5 | 05/01/2027 | 08/01/2027 |

O prazo autorizado termina a 10/01/2027; os dias 9 e 10 ficam como margem.

> **Nota de honestidade de registo.** A equipa só começou efectivamente a trabalhar
> no Ciclo 2 em 23/12/2026. Os dias 20, 21 e 22 não tiveram actividade efectiva. Não
> são inventados trabalho, reuniões, decisões ou registos para esses dias; os
> documentos das sprints registam a situação com transparência.

## 4. Artefactos do Scrum

| Artefacto | Compromisso | Onde vive |
| --- | --- | --- |
| Product Backlog | Objectivo do Produto | GitHub Projects + issues com critérios de aceitação |
| Sprint Backlog | Objectivo da Sprint | GitHub Projects (campo Sprint) + `sprints/sprint-N.md` |
| Incremento | Definição de Pronto | `main` após PR aprovado |

## 5. Eventos do Scrum

Como as sprints do Ciclo 2 duram quatro dias, os eventos são mais curtos do que os
máximos previstos para uma sprint de um mês.

| Evento | Propósito | Participantes | Duração (Ciclo 2) |
| --- | --- | --- | --- |
| Sprint | Ciclo de duração fixa que produz um incremento. | Scrum Team | 4 dias |
| Sprint Planning | Decidir porquê, o quê e como. | Scrum Team | até 1 hora |
| Daily Scrum | Ver o progresso e ajustar o plano. | Developers | até 15 minutos, uma vez por dia de trabalho |
| Sprint Review | Mostrar o incremento e recolher feedback. | Scrum Team e cliente/PO | até 1 hora |
| Sprint Retrospective | Decidir como melhorar. | Scrum Team | até 45 minutos |

Cada evento é **registado no próprio dia** através de um Pull Request que actualiza o
documento da sprint em `sprints/`.

## 6. Organização do Product Backlog e do Sprint Backlog

- O **Product Backlog** é uma lista ordenada de issues com descrição, critérios de
  aceitação e prioridade. A ordem reflecte valor para o coordenador: os módulos do MVP
  primeiro, os pedidos fora do MVP no fim.
- O **PO (José)** mantém a ordem e clarifica critérios de aceitação.
- Na **Sprint Planning**, a equipa selecciona os itens para a Sprint Backlog e
  associa-os à iteração (campo Sprint no GitHub Projects).
- O **Sprint Backlog** pode ser ajustado durante a sprint, desde que o Objectivo da
  Sprint não fique em risco.

## 7. Fluxo de trabalho das issues (Kanban)

O fluxo oficial do quadro é:

`Backlog → A fazer → Em curso → Em revisão → Feito`

O limite de WIP em **Em curso é 3** (um item por pessoa), com a regra de evitar que um
membro tenha várias tarefas simultâneas sem justificação. As regras completas estão em
[politicas-kanban.md](./politicas-kanban.md).

## 8. Regras de branches e Pull Requests

- **Uma branch por issue.** Convenção: `feature/<n>-<descricao>`, `fix/<n>-<descricao>`
  ou `docs/<n>-<descricao>`.
- Cada PR referencia a issue e usa `Closes #n` quando fecha a issue.
- Cada PR é **revisto por outro membro** antes do merge.
- A revisão é feita em menos de 1 dia útil; a revisão tem prioridade sobre começar
  trabalho novo.
- A rotação de revisão do grupo é: **Adianeth revê José, José revê Michele, Michele
  revê Adianeth**.
- Não se faz merge sem aprovação.

## 9. Definition of Done

Um item só está «Feito» quando cumpre todos os critérios de
[definicao-de-pronto.md](./definicao-de-pronto.md). Escrever código não chega.

## 10. Métricas de acompanhamento

No fim de cada sprint mede-se WIP, throughput, idade do item mais antigo em curso e
tempo de ciclo de três itens. O método de cálculo e a origem dos dados estão em
[metricas.md](./metricas.md). Não são inventados números: quando faltam dados, a
métrica fica pendente.

## 11. Registo de evidências

Os artefactos que comprovam o processo (quadro, issues, PRs, revisões, tags, capturas)
estão inventariados em [docs/evidencias/README.md](../evidencias/README.md).

## 12. Ferramentas

| Ferramenta | Para que é usada | Responsável |
| --- | --- | --- |
| Git e GitHub | Código, documentos, PRs, revisões e etiquetas `sprint-N`. | Todos |
| GitHub Projects | Quadro Kanban, campo Sprint e vistas. | Todos; Adianeth mantém. |
| Visual Studio Code | Editar código e resolver conflitos. | Todos |
| Node.js + Express | Servidor da WebApp. | Todos |
| PostgreSQL local | Base de dados de desenvolvimento e defesa sem internet. | Todos |
| Neon via Vercel | Base de dados da versão publicada, se configurada. | Adianeth |
| Vercel | Publicar a WebApp. | Adianeth |
| PlantUML | Diagrama de casos de uso. | Michele e José |
| Ferramenta de IA | Apoio declarado, com resultados revistos e testados. | Todos |

## 13. Regras de utilização da Inteligência Artificial

A equipa pode usar ferramentas de IA como apoio, respeitando:

1. **Verificação da informação:** toda a informação dada pela IA é verificada em fontes
   oficiais antes de ser usada.
2. **Transparência:** sempre que se usa IA, indica-se no relatório a ferramenta, a
   finalidade e a parte do trabalho em que foi aplicada.
3. **Domínio do trabalho:** cada membro explica individualmente qualquer parte do
   código, documentação ou resultado produzido com apoio de IA.
4. **Responsabilidade:** a IA não substitui o trabalho dos membros. As actividades
   (issues, branches, revisões, registos das sprints) são feitas e registadas pela
   equipa.

### Actividade de verificação das respostas da IA

1. Perguntar a uma ferramenta de IA: «Quais são os papéis do Scrum e os seus eventos?»
2. Registar o nome da ferramenta, a data e a pergunta feita.
3. Guardar a resposta obtida.
4. Comparar com o Scrum Guide 2020.
5. Identificar pelo menos uma diferença, omissão ou termo desactualizado.
6. Indicar a secção do Scrum Guide que comprova a análise.

## 14. Histórico — Ciclo 1

O Ciclo 1 decorreu entre 10 e 13/12/2026, em quatro sprints reais de um dia, depois de a
equipa ter começado o trabalho no GitHub a 10/12 (mais tarde do que o previsto). O MVP
de cinco módulos foi construído nesse ciclo; a maior parte do trabalho de 13 a 17/12
ficou em branches ainda não integradas em `main` no início do Ciclo 2.

Os registos do Ciclo 1 são preservados em [sprints/ciclo-1/](../../sprints/ciclo-1/).
O Ciclo 2 aproveita o código já existente e reorganiza o processo, sem apagar história.

## 15. Dados fictícios

Todos os dados de teste são fictícios (Lei n.º 22/11, de 17 de Junho). Nenhum nome,
número ou contacto corresponde a uma pessoa real.
