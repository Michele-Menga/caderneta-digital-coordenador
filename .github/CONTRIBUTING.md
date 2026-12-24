# Contribuir para a Caderneta Digital

Regras de colaboração do grupo G3M1. Complementa o
[processo Scrum/Kanban](docs/processo/processo-scrum-kanban.md) e a
[Definição de Pronto](docs/processo/definicao-de-pronto.md).

## 1. Antes de começar

- Confirme o item no **Sprint Backlog** (GitHub Projects) e leia os **critérios de
  aceitação** da issue.
- Puxe o item para `Em curso` no quadro, respeitando o **limite WIP de 3** (um item por
  pessoa).

## 2. Branches

Uma branch por issue. Convenção:

```
feature/<n>-<descricao>    # nova funcionalidade
fix/<n>-<descricao>        # correcção
docs/<n>-<descricao>       # documentação
```

Exemplos: `feature/63-organizacao-documentacao`, `fix/25-acessibilidade`,
`docs/66-sprints-ciclo-2`.

## 3. Commits

- Mensagens curtas, no imperativo, a explicar **porquê** (ex.: «Valida o ano lectivo da
  turma (#43)»).
- Referencie a issue quando fizer sentido.

## 4. Pull Requests

Cada PR deve:

- Referenciar a issue e usar `Closes #N` quando a fecha.
- Explicar as alterações.
- Apresentar evidências de testes (resultado de `npm test` ou do teste aplicável).
- Ser **revista por outro membro** antes do merge.

A rotação de revisão é: **Adianeth revê José, José revê Michele, Michele revê Adianeth**.

## 5. Antes do merge

Confirme a [Definição de Pronto](docs/processo/definicao-de-pronto.md): critérios de
aceitação cumpridos, testes executados e registados, PR revista e aprovada, documentação
actualizada quando aplicável.

## 6. Regras de segurança

- Nunca incluir segredos, tokens ou palavras-passe no código.
- Nunca fazer commit do `.env`.
- SQL sempre parametrizado.
- Rotas novas verificam sessão e perfil no servidor.
- Apenas dados fictícios.

## 7. Métricas e evidências

No fim de cada sprint, registe em `sprints/sprint-N.md` os eventos, resultados e métricas
de fluxo, e actualize o [inventário de evidências](docs/evidencias/README.md).
