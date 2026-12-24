# Definição de Pronto (Definition of Done)

Um item do Sprint Backlog só pode ser apresentado como «Feito» na Sprint Review — e só
pode ser levado para a coluna `Feito` — quando cumpre **todos** os critérios abaixo.

## Critérios

1. **Critérios de aceitação cumpridos.** Todos os critérios de aceitação da issue estão
   satisfeitos e verificáveis.
2. **Implementação compatível com os requisitos.** O que foi implementado corresponde ao
   que está em [requisitos-funcionais.md](../requisitos/requisitos-funcionais.md).
3. **Testes executados e registados.** Os testes aplicáveis correram e o resultado está
   registado (ver [docs/testes/](../testes/estrategia-de-testes.md)). Não se inventam
   resultados.
4. **Pull Request criada** e associada à issue com `Closes #n`.
5. **Revisão feita por outro membro** (rotação definida em
   [papeis-responsabilidades.md](./papeis-responsabilidades.md)).
6. **Aprovação antes do merge.** Sem aprovação, não há merge.
7. **Integração na branch principal.** O item entra em `main` por merge do PR aprovado.
8. **Documentação actualizada** quando a mudança altera a instalação, a utilização, os
   requisitos ou a arquitectura.
9. **Sem erros conhecidos** que impeçam o funcionamento do requisito.
10. **Evidência de validação.** Fica registada a evidência que comprova o critério
    (PR, resultado de teste, captura de ecrã na demonstração).

## Critérios técnicos herdados do Ciclo 1

Estes critérios mantêm-se, adaptados:

- Sem segredos no código; a configuração sensível fica só em variáveis de ambiente.
- O SQL é parametrizado.
- As rotas novas verificam sessão e perfil no servidor.
- As páginas novas ou alteradas cumprem os pontos de acessibilidade aplicáveis
  (ver [requisitos-nao-funcionais.md](../requisitos/requisitos-nao-funcionais.md)).
- Usa-se apenas dados fictícios.

## Regra

> Escrever o código **não** torna um item «Feito». Um item que não cumpre a Definição de
> Pronto não pode ser apresentado na Sprint Review como feito: volta ao Product Backlog,
> e o PO decide quando entra de novo.
