# Políticas Kanban

O Kanban gere o fluxo de trabalho dentro da sprint. Não substitui os eventos nem as
responsabilidades do Scrum: acrescenta gestão explícita do fluxo.

## 1. Fluxo de trabalho

O fluxo oficial tem cinco colunas:

`Backlog → A fazer → Em curso → Em revisão → Feito`

| Coluna | Significado |
| --- | --- |
| Backlog | Itens priorizados, ainda não puxados para a sprint. |
| A fazer | Itens selecionados para a sprint actual e ainda não iniciados. |
| Em curso | Itens em desenvolvimento activo. **Limite WIP = 3.** |
| Em revisão | Pull Requests abertas à espera de revisão por outro membro. |
| Feito | Itens integrados em `main` que cumprem a Definição de Pronto. |

## 2. Limite de WIP

- **Em curso:** no máximo **3 itens** (um por pessoa).
- Evita-se que um membro tenha várias tarefas simultâneas sem justificação.
- O GitHub assinala, mas não impede, a ultrapassagem; cumprir a regra é
  responsabilidade do grupo.

## 3. Regras de puxar trabalho

1. Cada pessoa move os seus próprios cartões no momento em que o estado muda.
2. Só se puxa um item novo para `Em curso` quando o item anterior está em
   `Em revisão` ou `Feito`.
3. Um PR em `Em revisão` é revisto em menos de 1 dia útil; a revisão vem antes de
   começar trabalho novo.
4. `Feito` só por PR aceite que cumpre a Definição de Pronto.

## 4. Gestão de bloqueios

- Bloqueios e dependências são explicitados na Daily e visíveis no cartão.
- Quando um item espera por outro, registra-se a dependência para que a espera não
  fique escondida (foi o caso do #10 à espera do #9 no Ciclo 1).
- A Scrum Master ajuda a remover bloqueios.

## 5. Gestão de prioridades

- A ordem do Product Backlog (definida pelo PO) determina o que se puxa primeiro.
- Na Sprint Planning, os itens selecionados passam para `A fazer`.
- Um item novo só entra durante a sprint quando há capacidade e o limite de WIP o
  permite, e desde que o Objectivo da Sprint não fique em risco.

## 6. Métricas

No fim de cada sprint recolhem-se WIP máximo, throughput, idade do item mais antigo em
curso e tempo de ciclo de três itens. Ver [metricas.md](./metricas.md).
