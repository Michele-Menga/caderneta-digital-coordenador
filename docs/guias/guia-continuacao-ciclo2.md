# Guia operacional — continuidade do Ciclo 2 até à entrega

**Grupo:** G3M1 — Turma M1
**Repositório:** `Michele-Menga/caderneta-digital-coordenador`
**Data-base deste guia:** 26/12/2026
**Objectivo:** continuar o trabalho por branches e PRs, manter o Scrum/Kanban
verificável e entregar o projecto no prazo autorizado de 10/01/2027.

Este guia continua a recuperação descrita no
`Caderneta Digital - Guia Manual Completo - Lab02 recuperacao ate 13-12.pdf`.
Sempre que houver diferença entre o calendário antigo do PDF e o calendário real
do Ciclo 2, prevalecem as datas reais de 20/12/2026 a 10/01/2027, já registadas
no processo do projecto.

> Regra principal: não declarar concluído sem PR aprovado, testes executados,
> evidências reais e ficheiros de sprint actualizados.

**Versão PDF:** [guia-continuacao-ciclo2.pdf](./guia-continuacao-ciclo2.pdf)

## 1. Situação em 26/12/2026

### Estado das PRs já abertas

| PR | Issue | Estado em 26/12/2026 | Trabalho |
| --- | --- | --- | --- |
| [#94](https://github.com/Michele-Menga/caderneta-digital-coordenador/pull/94) | #71 | Aberta; revisão pendente | Protecção das páginas internas por sessão |
| [#95](https://github.com/Michele-Menga/caderneta-digital-coordenador/pull/95) | #69 | Aberta; revisão pendente | Correção repetível do teste de turmas |
| [#96](https://github.com/Michele-Menga/caderneta-digital-coordenador/pull/96) | #70 | Aberta; revisão pendente | Evidência das permissões Coordenador/Direcção |

Os issues #69, #70 e #71 foram reabertos porque o estado fechado anterior não tinha
os incrementos destas PRs na `main`. O merge automático fechará cada issue por
`Closes #N`.

### Evidências já verificadas

- `node --test test/autenticacao.test.js`: 10/10 na primeira execução da mudança
  de sessão; após a separação da PR #70, o ficheiro de autenticação passou com 9/9.
- `node --test test/turmas.test.js`: passou em duas execuções consecutivas.
- A suite completa continua dependente da PostgreSQL configurada em `DATABASE_URL`.
- O ficheiro [sprint-2.md](../../sprints/sprint-2.md) já pode mostrar WIP máximo
  inicial `3`, pois os três itens #69, #70 e #71 estavam em curso.

### Limite WIP

Não iniciar novo item enquanto #69, #70 e #71 estiverem simultaneamente em curso.
Quando uma PR entrar em `Em revisão`, o autor pode passar outro item ao estado
`Em curso`; as PRs em revisão continuam em prioridade para o revisor.

## 2. Folha de revisão das três PRs

### Para a Adianeth

PR #94 da sessão protege as páginas HTML:

1. Executar `git fetch origin`.
2. Executar `git switch fix/71-proteger-paginas-sessao`.
3. Executar `npm install`, se necessário.
4. Executar `node --test test/autenticacao.test.js`.
5. Executar `npm run dev` e abrir `http://localhost:3000/index.html`.
6. Confirmar que o login redirecciona para `inicio.html`.
7. Fazer logout e tentar abrir directamente `inicio.html`, `turmas.html`,
   `alunos.html`, `ocorrencias.html` e `resumo.html`.
8. Confirmar redireccionamento para `index.html` sem sessão.
9. Aprovar apenas depois de testar também pelo servidor no modo teste.

Pedido de alteração ou aprovação em
[#94](https://github.com/Michele-Menga/caderneta-digital-coordenador/pull/94).

### Para a Adianeth ou membro de revisão definido pelo grupo

PR #95 do defeito de turmas:

1. Trocar para `fix/69-corrigir-defeito-teste-turmas`.
2. Garantir `DATABASE_URL` válido e dados fictícios preparados.
3. Executar `node --test test/turmas.test.js` duas vezes seguidas.
4. Confirmar que o nome da turma é único e que o registo é eliminado no fim.
5. Confirmar que a execução não deixa estado dependente da corrida anterior.
6. Aprovar ou pedir alteração.

Pedido de alteração ou aprovação em
[#95](https://github.com/Michele-Menga/caderneta-digital-coordenador/pull/95).

### Para a Michele

PR #96 das permissões:

1. Trocar para `fix/70-validar-permissoes-perfis`.
2. Executar `node --test test/autenticacao.test.js`.
3. Confirmar 403 na rota reservada à Direcção.
4. Confirmar que a mensagem diz que o perfil só permite consultar.
5. Confirmar 200 no Coordenador.
6. Aprovar a PR ou pedir alteração.

Pedido de alteração ou aprovação em
[#96](https://github.com/Michele-Menga/caderneta-digital-coordenador/pull/96).

### Integração

Depois da aprovação:

```bash
git switch main
git pull --ff-only
git merge --ff-only fix/71-proteger-paginas-sessao
git push
```

O merge obrigatório das regras deste projecto é feito pelo botão `Merge pull request`
do GitHub para preservar a revisão e o `Closes #N`. Não recriar o mesmo trabalho por
merge manual na máquina se a opção remota estiver disponível.

## 3. Sequência diária entre 26/12/2026 e 10/01/2027

Todas as horas são hora de Luanda/Angola (UTC+1). O dia 26 começou já tarde em relação
à Sprint oficial: por isso o planeamento abaixo recupera o calendário original do
Ciclo 2 sem inventar trabalho anterior.

### 26/12/2026 — concluir revisão das PR #69–#71

| Hora | Responsável | Actividade | Evidência |
| --- | --- | --- | --- |
| 21:00–21:15 | Todos | Conferir três PRs, responsáveis e revisores | Captura do quadro/PR |
| 21:15–22:15 | Adianeth | Rever #94 | Request changes ou approve |
| 21:15–22:15 | Michele | Rever #96 | Request changes ou approve |
| 21:15–22:15 | José | Rever #95 | Request changes ou approve |
| 22:15–22:45 | Responsável da PR | Corrigir feedback; reexecutar testes | Commits e resultados |
| 22:45–23:00 | Todos | Mover cartões e registar estado | Captura do Kanban |

### 27/12/2026 — fechar Sprint 2

| Hora | Responsável | Actividade |
| --- | --- | --- |
| 08:30–09:30 | Todos | Merge das PRs restantes aprovadas |
| 09:30–10:30 | Michele | Executar testes #26 e preencher relatório |
| 10:30–12:00 | Michele | Acessibilidade #25: Lighthouse, teclado e 360 px |
| 12:00–13:00 | José | Revisar testes e defeitos #69/#73 |
| 13:00–14:00 | Adianeth | Actualizar sprint 2, métricas, planning/daily/review/review retro |
| 14:00–15:00 | Todos | Sprint Review da Sprint 2 |
| 15:00–15:45 | Todos | Sprint Retrospective da Sprint 2 |
| 15:45–16:15 | Adianeth | Criar e enviar PR de fecho da Sprint 2 |
| 16:15–16:45 | Revisor rotativo | Aprovar PR de fecho |
| 16:45–17:00 | Adianeth | Tag `ciclo-2-sprint-2` ou convenção já adoptada pelo grupo |

Não inventar atas não realizadas. A Review e a Retro devem ser descritas como
registos reais de 27/12/2026. Se não houver evento ao vivo, documentar quem participou
e o método usado, sem afirmar que houve uma apresentação que não ocorreu.

### 28/12/2026–31/12/2026 — Sprint 3

Sequência por issue:

1. Reabrir #19 — encarregados.
2. Reabrir #20 — contactos.
3. Abrir/atribuir a issue #75 — consultar encarregados na ficha do aluno.
4. Abrir/atribuir #76 — histórico por aluno/encarregado.
5. Abrir/atribuir #77 — integridade dos contactos.
6. Trabalhar #27 — README técnico, manual e testes.

Uma branch por issue, sempre criada a partir de `main` actualizado. Cada PR deve:

- usar `Closes #19`, `Closes #20`, etc. no corpo;
- incluir o resultado exacto dos testes;
- indicar o revisor antes da criação;
- atualizar o ficheiro da Sprint 3;
- guardar capturas fora do repositório até serem nomeadas.

WIP máximo: 3. Cada pessoa mantém apenas uma issue em curso.

### 01/01/2027–04/01/2027 — Sprint 4

Prioridade:

1. #21 — agendamento de reuniões.
2. #78 — consulta, alteração e cancelamento.
3. #79 — indicadores agregados.
4. #80 — ocorrências anuladas e motivos.
5. #81 — auditoria do estado das medidas.
6. #28 — publicação na Vercel.
7. #82 — persistência e acesso publicados.

Publicação só depois das funcionalidades locais terem passado nos testes. Usar plano B
honesto caso a publicação não funcione dentro do prazo reservado.

### 05/01/2027–08/01/2027 — Sprint 5

1. #83 — testes finais de aceitação.
2. #84 — revisão de segurança.
3. #85 — documentação/repositório.
4. #86 — demonstração.
5. #87 — ensaios individuais da defesa.
6. #88 — métricas, retrospectiva e documentação final.
7. #89 — tag da versão final.

## 4. Plano de testes T01–T17

Executar primeiro com dados preparados por `npm run db:preparar`. Executar duas vezes:
no computador e no telemóvel ou em modo de telemóvel claramente identificado.

| ID | Área | Dados/passo essencial | Resultado esperado | Evidência |
| --- | --- | --- | --- | --- |
| T01 | Login válido | Coordenador | Entra e vê o menu; dados públicos apenas | E15/E16 |
| T02 | Login Direcção | Credenciais válidas da Direcção | Entra com menus de consulta | E15 |
| T03 | Perfis | Direcção abre Turmas/Alunos/Ocorrências | Vê listas; não vê alteração | E15 |
| T04 | Segurança | Sem sessão abrir `/turmas.html` e `/api/turmas` | Redireccionamento/401 claro | E15 |
| T05 | Turmas | Campos vazios | Validação clara; nenhum registo criado | E16 |
| T06 | Turmas | Criar `10.ª D` completa e repetir | Criada depois 409 no duplicado | E16 |
| T07 | Turmas | Alterar turno e gravar | Turma alterada na tabela | E16 |
| T08 | Alunos | Registar número único | Aluno criado | E16 |
| T09 | Alunos | Repetir número/processo | Rejeição clara | E16 |
| T10 | Ocorrências | Nova ocorrência sem alunos | Rejeita RN01 | E16 |
| T11 | Ocorrências | Descrição curta | Pede pelo menos 20 caracteres | E16 |
| T12 | Medidas | 3 alunos da ocorrência | 3 medidas Pendente | E16 |
| T13 | Medidas | Medida com prazo | Valida prazo/estado | E16 |
| T14 | Histórico | Medida com descrição curta | Pede pelo menos 5 caracteres | E16 |
| T15 | Cenário 2 | Histórico de aluno envolvido | Occorrências e medidas aparecem | E16 |
| T16 | Cenário 1 | Aluno sem ocorrências | Mensagem de ausência clara | E16 |
| T17 | Cenário 3 | Medida Cumprida + testemunha + resumo Direcção | Estados coerentes; testemunha aparece | E16 |

Para cada falha: abrir issue com resultado esperado, resultado obtido, passos,
evidência e ambiente. Não fechar apenas com uma frase; associar a PR fix.

## 5. Acessibilidade — seis pontos obrigatórios

Testar em todas as páginas, não apenas na página inicial:

| Ponto | Método | Passa quando |
| --- | --- | --- |
| Contraste | Lighthouse → só Accessibility | Nenhum aviso de contraste insuficiente |
| Texto alternativo | Verificar imagens reais no DOM | Não existem imagens informativas sem `alt` |
| Teclado | Tab, Shift+Tab, Enter, Espaço e listas | Skip link é o primeiro foco; foco visível em todo o percurso |
| Etiquetas | Lighthouse e clique em cada etiqueta | Campos com labels associados |
| Erros úteis | Provocar validações | Texto explica a correção e foco vai para a mensagem |
| Responsividade | DevTools 360 px e, se possível, telemóvel real | Sem deslocamento horizontal e menu/tabelas utilizáveis |

Guardar:

- uma captura Lighthouse por página;
- uma captura do foco visível;
- uma captura de cada página a 360 px;
- uma captura do mesmo fluxo em telemóvel real ou indicar claramente que foi emulação.

## 6. Métricas rigorosas

Fórmulas obrigatórias:

- **WIP máximo:** maior número simultâneo de cartões em `Em curso`.
- **Throughput:** issues fechadas por `merge` aprovado dentro do intervalo da sprint.
- **Work Item Age:** hora da medição menos hora em que o item entrou em `Em curso`;
  se não houver histórico do quadro, aproximar pelo primeiro commit e declarar a aproximação.
- **Cycle Time médio:** para três itens reais, `hora do merge - hora do primeiro commit`;
  calcular a média dos três em horas.

Não misturar o horário de commit UTC com hora local sem declarar a conversão.
Recomenda-se UTC+1 para Angola em todos os registos deste ciclo.

Em cada sprint preencher:

| Medida | Valor | Fonte |
| --- | --- | --- |
| WIP máximo | N.º real | Capturas/daily/review |
| Throughput | N.º real | Filtro GitHub `is:closed` no intervalo |
| Item mais antigo | Horas + issue | Timestamp real |
| Cycle Time médio | Horas | 3 merges menos 3 primeiros commits |

Se faltar histórico no GitHub Projects, escrever `Pendente` ou `Não calculável`
com o motivo. Nunca estimar um número como se tivesse sido medido.

## 7. Plano de captura e reporte

Nomes recomendados:

| Código | Captura | Momento |
| --- | --- | --- |
| E01 | Lista do produto no Projects | Antes e no fim de cada sprint |
| E02 | Sprint actual com o limite WIP | Todas as sprints |
| E03 | Campo Sprint com as cinco iterações | Uma vez |
| E04 | Quadro público e permissão do professor | Configuração inicial |
| E05 | Issues #69–#71 em curso/revisão/feito | 26/12/2026 |
| E06 | Branches e PRs | Depois de cada integração |
| E07 | PR com Request changes e aprovação | Em cada sprint |
| E08 | Repositório e regra de `main` | Antes da entrega |
| E09 | `git log --oneline --graph` | Fecho de cada sprint |
| E10 | Lista de issues da Sprint 2 e seguintes | No fim de cada sprint |
| E11 | Branch/PR da issue #69 | Merge |
| E12 | Branch/PR da issue #70 | Merge |
| E13 | Branch/PR da issue #71 | Merge |
| E14 | Páginas HTML em desktop | Testes finais |
| E15 | Perfil Direcção sem operações reservadas | T03/T04 |
| E16 | Aplicação no telemóvel | T01/T03/T11/T14/T17 |
| E17 | Lighthouse por página | Issue #25 |
| E18 | Deploy Ready ou erro honesto | Issue #28 |
| E19 | URL publicado e persistência após reabrir | Issue #82 |
| E20 | E-mail Enviados e relatório final | Entrega |

As imagens devem ser guardadas fora do repositório, com legenda:
`Código — descrição — data/hora — responsável`. No relatório, inserir apenas
imagens legíveis e referenciá-las pelo código.

## 8. Publicação na Vercel e Neon

Preparar apenas depois de #28 estar em curso e de o produto local estar estável.

### Ordem técnica

1. Importar o repositório na Vercel.
2. Confirmar que `src/index.js` exporta `app`.
3. Criar/ligar PostgreSQL Neon pela integração da Vercel.
4. Confirmar `DATABASE_URL` em Production e Preview.
5. Gerar um `JWT_SEGREDO` novo e longo para a Vercel.
6. Preparar o Neon a partir do computador:

```powershell
$env:DATABASE_URL = "ligacao_neon"
npm run db:preparar
Remove-Item Env:DATABASE_URL
```

7. Redeploy após alterar variáveis.
8. Testar `/api/saude`.
9. Fazer login coordenador e criar uma ocorrência.
10. Fechar o browser e reabrir; confirmar que o dado persiste.
11. Repetir o comportamento da Direcção.
12. Abrir o URL em dados móveis e guardar o estado `Ready`.

Não publicar ligações de base de dados, JWT ou `.env` no repositório.

### Plano B exigido pela honestidade

Se à hora reservada a aplicação não estiver publicada de forma persistente:

- não declarar sucesso;
- guardar captura/log do erro;
- documentar a tentativa no README e no relatório;
- manter a aplicação local completa;
- fechar #28/#82 como não concluídos ou `not planned`, conforme a decisão real do PO;
- não gerar uma publicação fictícia.

## 9. Documento final de entrega

O relatório deve conter:

1. Identificação do grupo, turma e membros.
2. Objectivo do produto.
3. Plano planeado versus entregue.
4. Processo Scrum e Kanban.
5. 14 actividades do Lab02.
6. Requisitos, UML e modelo de dados.
7. Aplicação e manual de utilização.
8. Testes, acessibilidade, defeitos e evidências.
9. Métricas por sprint.
10. Publicação.
11. Reflexão final.
12. Declaração de uso de IA.
13. Referências.

Checklist antes do PDF:

- [ ] todos os membros têm número de estudante;
- [ ] todas as datas correspondem aos timestamps reais;
- [ ] todas as capturas têm legenda e legibilidade;
- [ ] todos os links abrem;
- [ ] nenhum texto contém `[preencher]` ou `[ ]`;
- [ ] o relatório contém a 14 actividades;
- [ ] o nome do PDF usa o grupo real;
- [ ] o PDF está abaixo do limite imposto pelo servidor de e-mail;
- [ ] o repositório e o Projects estão públicos ou acessíveis ao professor;
- [ ] a aplicação foi testada sem internet para a defesa local.

### E-mail de entrega

**Para:** `judson.paiva@isptec.co.ao`
**Cc:** e-mails institucionais dos três membros
**Assunto:** `[ES1][M1][LAB02] Relatório - Caderneta Digital`

Enviar um único e-mail por grupo. Anexar apenas o PDF final. Confirmar antes de
Enviar que o PDF está anexado e que o assunto corresponde exactamente.

## 10. Tag e fecho

Fechar cada sprint por PR separado e criar tag após o merge:

```bash
git switch main
git pull --ff-only
git tag -a ciclo-2-sprint-2 -m "Fim da Sprint 2 do Ciclo 2"
git push origin ciclo-2-sprint-2
```

A equipa adapta a convenção às tags já usadas, mas não altera tags existentes.
A versão final só recebe tag depois das PR finais serem integradas e testadas.

## 11. Preparação da defesa individual

Cada membro deve explicar sem leitura:

- Product Backlog, Sprint Backlog e Objectivo da Sprint;
- uma PR da sua autoria;
- a revisão cruzada feita;
- SQL parametrizado e validação no servidor;
- autenticação, cookie HttpOnly, JWT e logout;
- diferença entre Coordenador e Direcção;
- como os dados fictícios são preparados;
- formulação das quatro métricas Kanban;
- uma decisão diferente que faria na próxima vez;
- qualquer parte da aplicação ou documento integrada com apoio de IA.

A defesa usa o computador local; não depender de internet para demonstrar.
