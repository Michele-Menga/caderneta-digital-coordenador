# Processo do grupo G__ — Caderneta Digital

## Valores do grupo

| Valor do Manifesto Ágil | Decisão do grupo | O que continua a ter valor no lado direito |
| --- | --- | --- |
| Indivíduos e interações mais do que processos e ferramentas | Os eventos fazem-se em conversa (presencial ou chamada). O quadro e os PRs registam o que foi combinado, não substituem a conversa. | O GitHub Projects e os PRs são obrigatórios e são a nossa evidência. |
| Software em funcionamento mais do que documentação abrangente | Cada sprint de código termina com uma versão que corre e se demonstra. | O README, os requisitos e o processo.md são entregáveis exigidos e mantêm-se actualizados. |
| Colaboração com o cliente mais do que negociação de contratos | Mostramos cada incremento ao coordenador (ou ao PO, que o representa) e registamos o que ele diz. | O enunciado do Lab02 funciona como o nosso acordo: fixa o MVP e o prazo. |
| Responder à mudança mais do que seguir um plano | O PO reordena o backlog depois de cada Sprint Review. Quando percebemos o atraso, replaneámos em 4 sprints. | O plano de recuperação tem datas e horas e é seguido; só muda por decisão do grupo. |

O Manifesto diz «mais do que» e não «em vez de»: «embora haja valor nos itens à direita, valorizamos mais os itens à esquerda» (Beck et al., 2001). Por isso não deitámos fora a documentação nem o plano. Quando há conflito entre os dois lados, damos prioridade ao da esquerda, sem abandonar o da direita.

## Equipa

| Membro | Responsabilidade no Scrum | Tarefas neste projecto |
| --- | --- | --- |
| Adianeth Tomás (Adia) | Scrum Master e Developer | Cria e mantém o repositório e o quadro; garante que os eventos são realizados e registados no próprio dia; verifica o limite de WIP na daily e ajuda a remover bloqueios; desenvolve autenticação, histórico do aluno, testemunhas e publicação. |
| José e Silva | Product Owner e Developer | Escreve e ordena o Product Backlog; define critérios de aceitação; representa o coordenador quando necessário; desenvolve turmas, ocorrências, acompanhamento de medidas e resumo por turma. |
| Michele Menga | Developer | Prepara a estrutura técnica e a base de dados; desenvolve alunos e medidas; trata da acessibilidade e dos testes; prepara o modelo de dados e o diagrama de casos de uso. |

Os três membros são Developers e participam no desenvolvimento e na revisão de código. A rotação de revisão definida no guia é: Adia revê o José, José revê a Michele e Michele revê a Adia. O Scrum Guide 2020 descreve accountabilities, não cargos: Product Owner, Scrum Master e Developers; existe uma só Scrum Team, sem subequipas (Schwaber e Sutherland, 2020, secção «Scrum Team»).

## Eventos

| Evento | Propósito | Participantes | Máximo para sprint de 1 mês | Duração escolhida | Resultado |
| --- | --- | --- | --- | --- | --- |
| Sprint | Ciclo de duração fixa que contém os outros quatro eventos e produz um incremento. | Scrum Team | 1 mês | 1 dia | Incremento que cumpre a Definição de Pronto e etiqueta `sprint-N`. |
| Sprint Planning | Decidir porque a sprint tem valor, o que será feito e como. | Scrum Team | 8 horas | 20 minutos | Objectivo da Sprint e Sprint Backlog registados. |
| Daily Scrum | Ver o progresso para o Objectivo da Sprint e ajustar o plano. | Developers | 15 minutos | 10 minutos | Actualização diária registada em `sprints/N/sprint-N.md`. |
| Sprint Review | Mostrar o incremento e recolher feedback. | Scrum Team e coordenador (ou PO em representação) | 4 horas | 20 minutos | Feedback registado e backlog reordenado. |
| Sprint Retrospective | Decidir como melhorar a forma de trabalhar. | Scrum Team | 3 horas | 20 minutos | Uma a três melhorias e revisão do desafio a vigiar. |

As sprints têm um dia, pelo que os eventos são mais curtos do que os máximos de uma sprint mensal. Cada evento é registado no próprio dia, através de PR.

## Objectivo do Produto e Definição de Pronto

**Objectivo do Produto:** até 13/12/2026, o coordenador de turno regista ocorrências com vários alunos, aplica medidas a cada aluno e consulta o histórico de qualquer aluno, numa WebApp responsiva, com acesso por perfil e apenas com dados fictícios.

**Objectivo da Sprint 1 (10/12/2026):** ter o repositório, o quadro, o processo, os requisitos, os casos de uso e o modelo de dados prontos para começar a programar o MVP no dia seguinte.

**Definição de Pronto (DoD).** Um item só está «Feito» quando:

1. Entrou no `main` por um PR aprovado por outro membro, com «Closes #n».
2. Cumpre todos os critérios de aceitação da issue.
3. Foi testado no computador pelo autor e pelo revisor, com `npm run dev`; se mexe em páginas, também em vista de telemóvel.
4. Não tem segredos no código; o SQL é parametrizado; as rotas novas verificam a sessão e o perfil no servidor.
5. As páginas novas ou alteradas cumprem os 6 pontos de acessibilidade do Lab02.
6. Usa apenas dados fictícios.
7. Se mudou a forma de instalar ou usar a aplicação, o README foi actualizado.

Cada artefacto do Scrum tem um compromisso: o Product Backlog tem o Objectivo do Produto, o Sprint Backlog tem o Objectivo da Sprint e o Incremento tem a Definição de Pronto (Schwaber e Sutherland, 2020, secção «Scrum Artifacts»). Um item que não cumpre a Definição de Pronto não pode ser apresentado na Sprint Review como feito: volta ao Product Backlog, e o PO decide quando entra de novo.

## Regras do quadro

**Quadro:** [inserir o link público do GitHub Projects].

Colunas: `Backlog`, `A fazer`, `Em curso`, `Em revisão`, `Feito`.

| Prática do Kanban | Aplicação no grupo |
| --- | --- |
| Definir e visualizar o fluxo | As cinco colunas têm significado; cada issue tem responsável e sprint. |
| Gerir activamente os itens em curso | Limite de 3 itens em `Em curso`, um por pessoa. Na daily, a Scrum Master verifica itens parados há mais de 3 horas e bloqueios. |
| Melhorar o fluxo | No fim de cada sprint, medir WIP máximo, throughput, idade do item mais antigo em curso e tempo de ciclo de três issues; discutir uma melhoria na retrospectiva. |

1. Cada pessoa move os seus próprios cartões no momento em que o estado muda.
2. Só se puxa um item novo para `Em curso` quando o anterior está em `Em revisão` ou `Feito`.
3. Um PR em `Em revisão` é revisto em menos de 1 hora; a revisão vem antes de começar trabalho novo.
4. `Feito` só por PR aceite que cumpre a Definição de Pronto.

O limite de WIP é 3 porque somos três e cada pessoa trabalha num item de cada vez. O GitHub assinala, mas não impede, a ultrapassagem; cumprir a regra é responsabilidade do grupo.


## Desafio a vigiar

O artigo de Ahmad, Markkula e Oivo é uma revisão sistemática da literatura sobre o uso de Kanban no desenvolvimento de software (Ahmad et al., 2013).

**Benefícios relatados:** melhor visibilidade e compreensão do trabalho e do processo; melhor comunicação e coordenação dentro da equipa e com as partes interessadas.

**Desafios relatados:** falta de conhecimento ou formação sobre Kanban; dificuldades em adaptar Kanban à cultura e à forma de trabalho existentes. Os autores também referem que a investigação sobre Kanban em software era, na altura, limitada.

**Desafio que vamos vigiar:** falta de conhecimento sobre Kanban. Somos principiantes e podemos ter um quadro em que não se respeita o limite de WIP nem se actualizam os cartões.

**Como o reduzimos:** as regras do quadro estão escritas neste ficheiro; a Scrum Master verifica WIP e cartões parados na daily; cada retrospectiva regista o que aconteceu.

| Sprint | Revisão do desafio |
| --- | --- |
| 1 (10/12) | Registar na retrospectiva, com base no que aconteceu. |
| 2 (11/12) | Registar na retrospectiva, com base no que aconteceu. |
| 3 (12/12) | WIP chegou a 3, sem ultrapassar o limite; o ciclo do #10 incluiu cerca de 2h à espera do #9. Tornar dependências visíveis na Daily e combinar integração/revisão antes de iniciar trabalho bloqueado. |
| 4 (13/12) | Registar na retrospectiva, com base no que aconteceu. |

## Como combinamos o Scrum e o Kanban

| Aspecto | Scrum | Kanban |
| --- | --- | --- |
| Ritmo | Sprints de duração fixa com eventos marcados. | Fluxo contínuo; não obriga a iterações. |
| Responsabilidades | Product Owner, Scrum Master e Developers. | Não define responsabilidades próprias; aplica-se à forma de trabalho existente. |
| Mudanças durante a sprint | O Objectivo da Sprint não muda; o Sprint Backlog pode ser ajustado com o PO se o objectivo não ficar em risco. | Um item novo entra quando há capacidade e respeita o limite de WIP. |
| Medidas | Incremento que cumpre a Definição de Pronto e progresso para os objectivos. | WIP, throughput, idade do item em curso e tempo de ciclo. |

O Scrum dá o ritmo: sprints de 1 dia com Planning, Daily, Review e Retrospective. O Kanban gere o fluxo dentro da sprint com o quadro de cinco colunas, limite de WIP 3 e medidas de fluxo. Acrescenta gestão explícita do fluxo sem substituir eventos ou responsabilidades do Scrum (Scrum.org, 2021).

## Ferramentas

| Ferramenta | Para que é usada | Responsável indicado |
| --- | --- | --- |
| Git e GitHub | Código, documentos, PRs, revisões e etiquetas `sprint-N`. | Todos |
| GitHub Projects | Quadro Kanban, campo Iteration e vistas. | Todos; Adia cria e mantém o quadro. |
| Visual Studio Code | Editar código e resolver conflitos. | Todos |
| Node.js + Express | Servidor da WebApp. | Todos |
| PostgreSQL local | Base de dados de desenvolvimento e defesa sem Internet. | Todos |
| Neon via Vercel | Base de dados da versão publicada, se configurada. | Adia |
| Vercel | Publicar a WebApp, se possível dentro do prazo. | Adia |
| PlantUML | Diagrama de casos de uso. | Michele e José |
| Ferramenta de IA | Apoio declarado, com resultados revistos e testados. | Todos |

## Regras de uso da IA

## 9. Regras de utilização da Inteligência Artificial

A equipa poderá utilizar ferramentas de Inteligência Artificial como apoio ao desenvolvimento do projecto, respeitando as seguintes regras:

1. **Verificação da informação:** todas as informações fornecidas pela IA devem ser verificadas em fontes oficiais e fiáveis antes de serem utilizadas.

2. **Transparência na utilização:** sempre que a IA for utilizada, deve ser indicado no relatório qual foi a ferramenta utilizada, a finalidade da utilização e a parte do trabalho em que foi aplicada.

3. **Domínio do trabalho:** cada membro deve ser capaz de explicar individualmente qualquer parte do código, da documentação ou dos resultados produzidos com apoio da IA.

4. **Responsabilidade da equipa:** a IA não substitui o trabalho dos membros. As actividades devem ser realizadas e registadas pela própria equipa, incluindo a criação de issues, branches, revisões e registos das Sprints no GitHub.

### Verificação das respostas da IA

Para validar a utilização da IA, a equipa deverá realizar a seguinte actividade:

1. Perguntar a uma ferramenta de IA: «Quais são os papéis do Scrum e os seus eventos?»
2. Registar o nome da ferramenta utilizada.
3. Registar a data e a pergunta feita.
4. Guardar a resposta obtida.
5. Comparar a resposta com o Scrum Guide 2020.
6. Identificar pelo menos uma diferença, omissão ou termo desactualizado.
7. Indicar a secção do Scrum Guide que comprova a análise realizada.

## Atraso e plano de recuperação

O grupo começou o trabalho no GitHub a 10/12/2026, e não a 24/11/2026 como previsto no calendário do Lab02. O atraso é assumido e documentado; não são criados nem alterados registos com datas anteriores ao início real.

Para cumprir o prazo de 13/12/2026, o trabalho foi organizado em quatro sprints reais de um dia, nos dias 10, 11, 12 e 13/12. Os eventos de cada sprint devem ser registados no próprio dia por PR, e as iterações do quadro devem usar as datas reais. Não há evidência das semanas simuladas 1 a 8. Mantém-se o MVP de cinco módulos como objectivo; pedidos que não couberem no prazo ficam assinalados como pendentes ou fora do MVP.

| Sprint | Data | Planning | Daily | Review | Retrospective | Fecho |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 10/12 | 14h00-14h20 | 18h00-18h10 | 22h00-22h20 | 22h20-22h40 | 22h40-23h00 |
| 2 | 11/12 | 08h00-08h20 | 13h00-13h10 | 21h00-21h20 | 21h20-21h40 | 21h40-22h00 |
| 3 | 12/12 | 08h00-08h20 | 13h00-13h10 | 21h00-21h20 | 21h20-21h40 | 21h40-22h00 |
| 4 | 13/12 | 08h00-08h20 | 13h00-13h10 | 18h00-18h20 | 18h20-18h40 | 18h40-19h00 |

A Adia comunica o atraso ao professor e guarda evidência da mensagem enviada. A comunicação e os resultados de cada sprint são registados com as datas reais.

## Dados fictícios

Todos os dados de teste são fictícios (Lei n.º 22/11, de 17 de Junho). Nenhum nome, número ou contacto corresponde a uma pessoa real.
