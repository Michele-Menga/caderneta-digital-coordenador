# Sprint 2 — Ciclo 2

## 1. Identificação
Sprint 2 do Ciclo 2 · grupo G3M1.

## 2. Datas
24/12/2026 a 27/12/2026.

## 3. Objectivo
**Acessibilidade, testes e estabilização.** Verificar os seis pontos de
acessibilidade e responsividade, executar os testes dos módulos do MVP, corrigir os
defeitos encontrados e estabilizar autenticação, permissões e dados fictícios.

## 4. Product Backlog Items seleccionados

| Item | Descrição | Responsável |
| --- | --- | --- |
| #25 | Acessibilidade e interface responsiva (6 pontos do Lab02). | Michele |
| #26 | Testes dos 5 módulos e relatório de testes. | Michele |
| #69 | Corrigir defeitos encontrados nos testes funcionais. | José |
| #70 | Validar as permissões dos perfis Coordenador e Direcção. | Adianeth |
| #71 | Validar autenticação, sessão, logout e protecção das rotas. | Adianeth |
| #72 | Verificar a integridade dos dados fictícios e a preparação da base de dados. | Michele |
| #73 | Testar os cenários completos do coordenador e da direcção. | José |
| #74 | Validar e uniformizar a arquitectura tecnológica do projecto. | José |

## 5. Sprint Backlog
| Tarefa | Responsável | Estado |
| --- | --- | --- |
| Acessibilidade e interface responsiva (#25). | Michele | A fazer |
| Testes dos 5 módulos e relatório de testes (#26). | Michele | A fazer |
| Corrigir defeitos dos testes funcionais (#69). | José | Em curso |
| Validar permissões de perfis (#70). | Adianeth | Em curso |
| Validar autenticação, sessão e rotas (#71). | Adianeth | Em curso |
| Verificar dados fictícios e base de dados (#72). | Michele | A fazer |
| Testar cenários completos (#73). | José | A fazer |
| Validar e uniformizar a arquitectura tecnológica (#74). | José | A fazer |

## 6. Responsáveis
- Adianeth — Scrum Master e Developer.
- José — Product Owner e Developer.
- Michele — Developer.

## 7. Critérios de aceitação
- **Acessibilidade (#25):** contraste, texto alternativo, utilização apenas com
  teclado, etiquetas dos campos, mensagens de erro úteis e funcionamento em
  computador e telemóvel (incluindo largura de 360 px).
- **Testes (#26):** cenários T01 a T17, com resultado esperado e obtido e evidência;
  cada falha gera uma issue de defeito.
- Demais critérios a detalhar por issue.

## 8. Planeamento (Sprint Planning)
Sprint em curso. Estado do quadro: **3 / 3 itens em curso** (#69, #70 e #71),
em linha com o limite WIP máximo de 3.

## 9. Registo de Daily Scrums
| Data | O que fiz | O que vou fazer | Bloqueios |
| --- | --- | --- | --- |
| 26/12/2026 | Validação da sessão, das páginas protegidas e das permissões; correção do defeito repetível no teste de turmas. | Rever e integrar as PRs #69, #70 e #71; concluir a validação dos cenários pendentes. | Revisão por outro membro antes do merge. |

## 10. Trabalho realizado
Em curso:
- #69 — defeito repetível no teste de turmas identificado e corrigido com nome único e limpeza.
- #70 — teste reforçado para confirmar que Direcção recebe 403 e mensagem clara.
- #71 — páginas internas passam a exigir sessão no servidor.

## 11. Pull Requests associadas
- A **PR #68** (reorganização documental do Ciclo 2) foi **integrada em `main` a
  23/12/2026**, ainda dentro da Sprint 1 — não transita para esta Sprint.
- PR #94 — validação e protecção das páginas da issue #71.
- PR #95 — correção do defeito do teste de turmas da issue #69.
- PR desta Sprint #70 — a registar após abertura.

## 12. Revisões de código
Rotação: Adianeth revê José; José revê Michele; Michele revê Adianeth.

## 13. Testes
Em 26/12/2026:
- `node --test test/autenticacao.test.js`: 10/10 passaram.
- `node --test test/turmas.test.js`: passou em duas execuções consecutivas.
- Suite completa com PostgreSQL: a execução restante depende da preparação/revisão do ambiente.

## 14. Demonstração (Sprint Review)
Pendente de realização ou registo.

## 15. Resultados
A preencher.

## 16. Retrospectiva
A preencher.

## 17. Métricas
| Medida | Valor | Nota |
| --- | --- | --- |
| WIP máximo | 3 | Limite cumprido: #69, #70 e #71 |
| Throughput | | |
| Idade do item mais antigo em curso | | |
| Tempo de ciclo (3 itens) | | |

## 18. Problemas e impedimentos
- Início tardio do Ciclo 2 em relação ao calendário (dias 20–22 sem actividade).
- Contradição documental sobre a stack (o enunciado descreve Node.js/Express/PostgreSQL;
  o documento de requisitos indica React + TypeScript e Java/Spring Boot) — a resolver
  na issue #74 antes de qualquer refactor.

## 19. Lições aprendidas
A preencher.

## 20. Critérios de encerramento
- Itens do Sprint Backlog cumprem a Definição de Pronto.
- PRs revistas e aprovadas por outro membro.
- Tag `sprint-2` (2.º ciclo) criada.
- Métricas e registos preenchidos.
