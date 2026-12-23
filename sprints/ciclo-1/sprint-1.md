# Sprint 1 — 10/12/2026

Este registo corresponde à Sprint 1. A estrutura e os pontos de trabalho foram organizados a partir do guia. Não se devem tratar os exemplos do guia como factos: preencher os resultados, horários reais, feedback, métricas e ligações a partir das evidências do GitHub e do que aconteceu.

## Objectivo

Ter o repositório, o quadro, o processo, os requisitos, os casos de uso e o modelo de dados prontos para começar a programar o MVP no dia seguinte.

## Tarefas atribuídas à Adia

| Hora prevista | Trabalho | Issue | Estado/evidência real |
| --- | --- | --- | --- |
| 13h30-14h00 | Configurar conta, repositório e colaboradores. | #1 | Confirmar no GitHub e preencher. |
| 14h00-14h20 | Participar na Planning e configurar o quadro. | #2, #5 | Confirmar no GitHub e preencher. |
| 14h20-15h20 | Preparar o PR da estrutura inicial e o registo da Planning. | #1, #5 | Ligar os PRs reais. |
| 15h20-16h00 | Contribuir para Eventos, Regras do quadro, Scrum/Kanban, Ferramentas e Atraso em `processo.md`. | #3 | Confirmar no histórico e ligar o PR. |
| 16h00-18h00 | Rever o trabalho do José e continuar a issue #3. | #3 | Ligar PRs e reviews reais. |
| 18h00-18h10 | Participar na Daily Scrum. | #5 | Registar o que cada membro realmente informou. |
| 18h10-22h00 | Continuar as tarefas atribuídas e preparar o fecho. | #3, #5 | Preencher com resultados reais. |
| 22h00-23h00 | Participar na Review e Retrospective; fechar a sprint e criar a etiqueta. | #5 | Confirmar PR, issues, etiqueta e evidências. |

## Repositório — issue #1

Trabalho previsto para a Adia:

- Criar o repositório público `caderneta-digital-coordenador` com README inicial e descrição do projecto.
- Convidar José e Michele como colaboradores.
- Configurar a ruleset `proteger-main`, exigindo Pull Request e pelo menos uma aprovação, e bloqueando force pushes.
- Criar o ramo `1-estrutura-inicial` e preparar `README.md`, `.gitignore` e o esqueleto do processo.
- Pedir revisão à Michele; após aprovação, fazer merge e apagar o ramo.

**Estado real:** preencher após conferir o repositório e o PR.

**Evidências:** link do repositório: [inserir]; PR: [inserir]; aprovação: [inserir].

## Quadro Kanban — issue #2

Trabalho previsto para a Adia:

- Criar e tornar público o projecto GitHub `Caderneta Digital -- G__ M1`, ligado ao repositório.
- Configurar as colunas `Backlog`, `A fazer`, `Em curso`, `Em revisão` e `Feito`.
- Definir o limite de WIP de 3 em `Em curso`.
- Configurar quatro iterações de um dia, de 10 a 13/12/2026.
- Criar as vistas `Sprint actual` e `Lista do produto`.
- Convidar `judsonp` com papel `Write`, e José e Michele com `Admin`.
- Adicionar o link do quadro ao README e verificar o acesso público.

**Estado real:** preencher após conferir o quadro e os convites.

**Evidências:** link do quadro: [inserir]; capturas: [indicar localização].

## Sprint Planning

- Data e hora reais: [preencher].
- Participantes: [preencher].
- Issues seleccionadas: [preencher com o Sprint Backlog real].
- Revisor(es): [preencher].
- PR do registo: [link e número].

## Daily Scrum

- Data e hora reais: [preencher].
- **Adia:** o que fiz, o que vou fazer e bloqueios: [preencher com o que foi dito].
- **José:** o que fez, o que vai fazer e bloqueios: [preencher].
- **Michele:** o que fez, o que vai fazer e bloqueios: [preencher].
- PR do registo: [link e número].

## Review

- Data e hora reais: [preencher].
- Apresentado a: [preencher].
- Issues concluídas e não concluídas: [preencher com o estado real].
- Feedback e alterações ao Product Backlog: [preencher].
- PR do registo: [link e número].

## Retrospective

- Data e hora reais: [preencher].
- O que correu bem: [preencher].
- O que correu mal: [preencher].
- Melhorias para a Sprint 2 (até três): [preencher].
- Desafio a vigiar — conhecimento e aplicação do Kanban: [preencher].
- PR do registo: [link e número].

## Métricas de fluxo

| Medida | Valor real | Como foi medido |
| --- | --- | --- |
| WIP máximo | [preencher] | Maior contagem de issues em `Em curso`. |
| Throughput | [preencher] | Issues fechadas no dia da sprint. |
| Idade do item mais antigo em curso | [preencher] | Hora da Review menos o primeiro commit do item ainda aberto mais antigo. |
| Tempo de ciclo de três issues | [preencher] | Hora do merge menos o primeiro commit de cada issue. |

## Contributos e revisões

| Membro | PRs/contributos reais | Revisões reais |
| --- | --- | --- |
| Adia | [preencher] | [preencher] |
| José | [preencher] | [preencher] |
| Michele | [preencher] | [preencher] |

## Fecho da Sprint 1

Após o merge do PR de fecho, confirmar a etiqueta `sprint-1` e preencher o link do commit:

```bash
git switch main
git pull
git tag -a sprint-1 -m "Fim da Sprint 1 (10/12/2026)"
git push --tags
git log --oneline --graph
```

- PR de fecho: [link e número].
- Etiqueta `sprint-1`: [link].
- Issues #1-#5 e #19: [estado real de cada uma].
- Capturas do quadro, da etiqueta e do histórico Git: [localização].
