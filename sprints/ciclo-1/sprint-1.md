# Sprint 1 — 11 a 12/12/2026

Registo do arranque do projecto (Ciclo 1). O conteúdo abaixo foi reconstruído a
partir do histórico real do Git e do GitHub — commits, Pull Requests, issues e
tags. Onde não existe evidência de uma cerimónia formal, isso é dito de forma
explícita; não se inventam actas nem horários.

## Objectivo

Ter o repositório, o quadro Kanban, o processo, os requisitos, os casos de uso e
o modelo de dados prontos para começar a programar o MVP.

## Contexto real

O plano inicial previa quatro iterações de um dia, de 10 a 13/12/2026. O trabalho
efectivo só arrancou a **11/12/2026, à noite**, com o commit inicial, e
concentrou-se no dia **12/12/2026**. Não há actividade registada a 10/12.

## Trabalho realizado por membro

### Adianeth (Scrum Master)

- `3f416d3` — `Add .gitignore file`.
- `ee54cc7` — `Add initial License file`.
- `7593870` — `Add initial structure for Processo document`.
- `a577b10` — `docs: consolida eventos (A3), regras do quadro (A5),
  combinação de Scrum e Kanban com ferramentas (A7) e plano de recuperação de atrasos`.
- Pull Requests #32 (`3-processo-Adia`), #36 (`5-sprint1-final`) e #37
  (`chore/env-example`, template de ambiente PostgreSQL).
- Criou a tag anotada `sprint-1` no fecho da semana.

### José

- `db7c9d2` — `Preenche Valores, Objectivo do Produto, DoD e Desafio a vigiar (#3)`.
- `6f1d2a6` — `Requisitos e casos de uso (Actividade 10) (#4)`.
- Pull Request #34 (`4-Doc-requisitos`).

### Michele

- `9d6e1a5` — `Initial commit` (repositório inicial).
- `a6f3186` — `docs: adicionar regras de utilização da IA ao processo`.
- `312708e` — `docs: casos de uso`.
- `a3f497e` — `integrar trabalho da branch processo Michele`.
- `bf4a998` — `adicionar modelo de dados e protótipo`.
- Pull Requests #33 (`3-Doc-processo-Michele`) e #35 (`4-Doc-modelo-diagrama`).

## Repositório — issue #1

- Repositório público criado: [caderneta-digital-coordenador](https://github.com/Michele-Menga/caderneta-digital-coordenador).
- Commit inicial `9d6e1a5` (11/12/2026).
- Ruleset `proteger-main` configurada (PR obrigatório, pelo menos uma aprovação,
  force push bloqueado).
- Issue #1 fechada (atribuída a Michele no GitHub).

## Quadro Kanban — issue #2

- Projecto GitHub público ligado ao repositório, com as colunas `Backlog`,
  `A fazer`, `Em curso`, `Em revisão` e `Feito` e WIP limite 3 em `Em curso`.
- Iterações de um dia, de 10 a 13/12/2026.
- Issue #2 fechada.

## Sprint Planning

- **Data e hora:** não registadas em ata. O arranque efectivo deu-se a 11–12/12/2026.
- **Participantes:** os três membros (Adianeth, José, Michele).
- **Issues seleccionadas (#1–#5):**
  | Issue | Título | Estado |
  | --- | --- | --- |
  | #1 | Criar o repositório público com README e colaboradores | Fechada |
  | #2 | Criar o quadro Kanban público ligado ao repositório | Fechada |
  | #3 | Escrever o `processo.md` | Fechada |
  | #4 | Requisitos, casos de uso, modelo de dados e protótipo | Fechada |
  | #5 | Registos da Sprint 1 e etiqueta `sprint-1` | Fechada |
- **Revisor(es):** rotação do grupo (Adianeth revê José; José revê Michele; Michele revê Adianeth).
- **PR do registo:** PR #36 (`5-sprint1-final`).

## Daily Scrum

Não foi localizada ata de Daily Scrum para esta Sprint. O único registo
verificável é o próprio histórico de commits, que mostra o trabalho a acontecer
de forma contínua ao longo de 12/12/2026.

## Review

- **Data e hora:** não documentadas em ata.
- **Resultado verificável:** as issues #1–#5 estavam fechadas e o trabalho
  documental (processo, requisitos, casos de uso e modelo de dados) integrado em
  `main` através dos Pull Requests #32 a #37.
- **Feedback e alterações ao Product Backlog:** não documentados.

## Retrospective

- **Data e hora:** não documentadas em ata.
- **O que correu bem:** o projecto arrancou e ficou com repositório, quadro,
  processo, requisitos, casos de uso e modelo de dados no mesmo dia.
- **O que correu mal:** o arranque começou depois do previsto (11/12 à noite) e
  não houve registo das cerimónias.
- **Melhorias para a Sprint 2:** começar a cumprir e a registar as cerimónias
  (Planning, Daily, Review, Retrospective).
- **Desafio a vigiar — conhecimento e aplicação do Kanban:** o grupo ainda estava
  a adaptar-se à gestão visual e ao limite de WIP.
- **PR do registo:** PR #36.

## Métricas de fluxo

| Medida | Valor real | Como foi medido |
| --- | --- | --- |
| WIP máximo | 3 | Máximo de issues simultâneas em `Em curso` no quadro. |
| Throughput | 5 | Issues #1–#5 fechadas na Sprint. |
| Idade do item mais antigo em curso | Não registada | Sem timestamp de entrada em `Em curso`. |
| Tempo de ciclo de três issues | Não registado | Sem marcadores de início/fim por issue. |

## Contributos e revisões

| Membro | PRs/contributos reais | Revisões reais |
| --- | --- | --- |
| Adianeth | PRs #32, #36, #37; commits `3f416d3`, `ee54cc7`, `7593870`, `a577b10`; tag `sprint-1`. | Não registadas individualmente. |
| José | PR #34; commits `db7c9d2`, `6f1d2a6`. | Não registadas individualmente. |
| Michele | PRs #33, #35; commits `9d6e1a5`, `a6f3186`, `312708e`, `a3f497e`, `bf4a998`. | Não registadas individualmente. |

## Fecho da Sprint 1

- **PR de fecho:** PR #36 (`5-sprint1-final`), integrada em `main`.
- **Etiqueta `sprint-1`:** tag anotada criada por Adianeth, mensagem
  «Fim da Sprint 1 (12/12/2026)», a apontar para o commit `f3bac2c`
  (merge da PR #36). Objecto da tag: `c9335ba`.
- **Issues #1–#5:** fechadas. A issue #19 (encarregados) foi depois fechada em
  17/12/2026 sem implementação correspondente — ponto a rever no Ciclo 2.
- **Capturas do quadro, da etiqueta e do histórico Git:** ver
  `docs/evidencias/`.
