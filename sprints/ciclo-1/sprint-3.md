# Sprint 3 — Registo final

## Objectivo e incremento

**Data atribuída à Sprint:** 12/12/2026. A entrega documentada aqui reúne o trabalho dos módulos 3–5 do MVP. O histórico do GitHub mostra integrações entre 13 e 15/12; por isso, a data da Sprint não é apresentada como data de conclusão de todas as alterações.

| Issue | Incremento | Evidência |
| --- | --- | --- |
| #9 | Registo de ocorrências com vários alunos, incluindo alunos de turmas diferentes. | PR #54 integrada em `22-sprint3-final`; incluída na entrega pendente da [PR #55](https://github.com/Michele-Menga/caderneta-digital-coordenador/pull/55). |
| #10 | Medidas associadas ao aluno e à ocorrência. | PR #56 integrada em `23-sprint2-final`; incluída na entrega pendente da [PR #55](https://github.com/Michele-Menga/caderneta-digital-coordenador/pull/55). |
| #11 | Histórico individual do aluno, com ocorrências e as medidas aplicadas a esse aluno. | PR #57 integrada em `22-sprint3-final`; incluída na entrega pendente da [PR #55](https://github.com/Michele-Menga/caderneta-digital-coordenador/pull/55). |
| #22 | Pedido de notificações e lembretes rejeitado pelo PO por estar fora do MVP e depender de serviços/contactos reais. | Decisão registada na [issue #22](https://github.com/Michele-Menga/caderneta-digital-coordenador/issues/22); o fecho administrativo está associado à PR final da Sprint. |

O incremento demonstrado cobre ocorrências com vários alunos, medidas por aluno e histórico individual. A afirmação de que os cinco módulos do MVP funcionam refere-se à versão integrada nas branches de Sprint; a integração final desta branch em `main` continua dependente de revisão.

## Daily Scrum — 13h00

- **Registo:** Adia, na branch `22-sprint-3-daily`; referência #22; revisão indicada: José.
- **Ajuste ao plano registado:** o #9 entrou às 12h50. A Michele integra `main` no ramo dela e testa as medidas até às 15h00; o José revê logo a seguir.
- **Dependência observada:** o ciclo do #10 inclui cerca de duas horas à espera do #9. Na próxima Daily, explicitar a dependência e combinar a integração/revisão antes de iniciar trabalho bloqueado.

## Sprint Review — 21h00

- **Demonstração:** cenário 1 completo, conforme a secção 3.4, apresentado em vídeo. O ficheiro do vídeo não está guardado neste repositório.
- **Mensagem ao coordenador:**

  > Este é o incremento da Sprint 3: ocorrências com vários alunos de turmas diferentes, medidas por aluno e histórico individual. Os 5 módulos do MVP estão a funcionar. Amanhã tratamos do acompanhamento das medidas, testemunhas e resumo por turma. Tem alguma prioridade entre estes três?

- **Resposta do coordenador:** não foi encontrada nas evidências consultadas; não se atribui uma decisão ao PO sem esse registo.
- **Ordem proposta para o próximo trabalho, a confirmar pelo PO:** acompanhamento das medidas, testemunhas e resumo por turma. Os números #12–#14 indicados no enunciado não são usados como referências GitHub: neste repositório identificam issues antigas sem relação com estas três tarefas.

## Retrospectiva — 21h20

O limite de WIP foi respeitado: chegou a 3, mas não o ultrapassou. A espera do #10 pela dependência #9 mostra que o quadro precisa de tornar bloqueios e dependências visíveis mais cedo. Acção de melhoria: explicitar dependências na Daily e combinar integração e revisão antes de puxar trabalho dependente.

Este registo faz parte do histórico do Ciclo 1; a retrospectiva actualizada do Ciclo 1 é mantida em [docs/processo/processo-scrum-kanban.md](../../docs/processo/processo-scrum-kanban.md), secção «Histórico — Ciclo 1».

## Métricas de fluxo

| Medida | Valor | Interpretação |
| --- | --- | --- |
| Throughput | 4 itens | #9, #10, #11 e a resolução de #22 como pedido rejeitado; #22 não representa funcionalidade entregue. |
| WIP máximo | 3 | O limite era 3; foi atingido, mas nunca ultrapassado. |
| Tempo de ciclo do #10 | 6h | Inclui cerca de 2h de espera pela dependência #9. |
| Tempo de ciclo do #11 | 3h | O mais curto dos itens medidos; não tinha dependências. |

## Fecho

- **PR para `main`:** [#55 — 22 sprint3 final](https://github.com/Michele-Menga/caderneta-digital-coordenador/pull/55), a fechar #22 como pedido rejeitado.
- **Revisora:** Michele. A revisão anterior foi descartada após alterações posteriores; é necessária nova revisão do estado actual antes do merge.
- **Etiqueta:** criar a tag anotada `sprint-3` no commit de merge, com a mensagem `Fim da Sprint 3 (12/12/2026)`. A tag só deve ser criada depois da integração em `main`.