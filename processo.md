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
## Eventos
## Objectivo do Produto e Definição de Pronto
**Objectivo do Produto:** até 13/12/2026, o coordenador de turno regista ocorrências com vários alunos, aplica medidas a cada aluno e consulta o histórico de qualquer aluno, numa WebApp responsiva, com acesso por perfil e apenas com dados fictícios.

**Objectivo da Sprint 1 (10/12/2026):** ter o repositório, o quadro, o processo, os requisitos, os casos de uso e o modelo de dados prontos para começar a programar o MVP no dia seguinte.

**Definição de Pronto (DoD).** Um item só está «Feito» quando:
1. Entrou no main por um PR aprovado por outro membro, com «Closes #n».
2. Cumpre todos os critérios de aceitação da issue.
3. Foi testado no computador pelo autor e pelo revisor, com npm run dev; se mexe em páginas, também em vista de telemóvel.
4. Não tem segredos no código; o SQL é parametrizado; as rotas novas verificam a sessão e o perfil no servidor.
5. As páginas novas ou alteradas cumprem os 6 pontos de acessibilidade do Lab02.
6. Usa apenas dados fictícios.
7. Se mudou a forma de instalar ou usar a aplicação, o README foi actualizado.

Cada artefacto do Scrum tem um compromisso: o Product Backlog tem o Objectivo do Produto, o Sprint Backlog tem o Objectivo da Sprint e o Incremento tem a Definição de Pronto (Schwaber e Sutherland, 2020, secção «Scrum Artifacts»). Servem para medir o progresso e dar foco. Um item que não cumpre a Definição de Pronto não pode ser apresentado na Sprint Review como feito: volta ao Product Backlog, e o PO decide quando entra de novo.
## Regras do quadro
## Desafio a vigiar
O artigo de Ahmad, Markkula e Oivo é uma revisão sistemática da literatura: os autores não fizeram uma experiência própria, reuniram e analisaram estudos publicados sobre o uso de Kanban no desenvolvimento de software (Ahmad et al., 2013).

Benefícios relatados nos estudos (segundo a nossa leitura):
1. Melhor visibilidade e compreensão do trabalho e do processo, porque o quadro mostra o estado de cada item (Ahmad et al., 2013).
2. Melhor comunicação e coordenação dentro da equipa e com as partes interessadas (Ahmad et al., 2013).

Desafios relatados nos estudos (segundo a nossa leitura):
1. Falta de conhecimento ou de formação sobre Kanban, que leva a aplicá-lo só à superfície (Ahmad et al., 2013).
2. Dificuldades em adaptar o Kanban à cultura e à forma de trabalhar já existentes (Ahmad et al., 2013).

Os autores também referem que a investigação sobre Kanban em software era, na altura, ainda limitada, e que eram precisos mais estudos (Ahmad et al., 2013).

**Desafio que vamos vigiar:** a falta de conhecimento sobre Kanban. Somos principiantes, e o risco é termos um quadro bonito em que ninguém respeita o limite de WIP nem move os cartões a tempo.

**Como o reduzimos:** (1) as regras do quadro estão escritas neste ficheiro; (2) em cada daily a Scrum Master verifica se há mais de 3 itens «Em curso» e cartões parados; (3) em cada retrospectiva revemos este desafio e escrevemos aqui o que aconteceu.

**Revisão em cada retrospectiva:**
- Sprint 1 (10/12): (preencher na retro)
- Sprint 2 (11/12): (preencher na retro)
- Sprint 3 (12/12): (preencher na retro)
- Sprint 4 (13/12): (preencher na retro)
## Como combinamos o Scrum e o Kanban
## Ferramentas
## Regras de uso da IA
## Atraso e plano de recuperação
## Dados fictícios
Todos os dados de teste são fictícios (Lei n.º 22/11, de 17 de Junho). Nenhum 
nome, número ou contacto corresponde a uma pessoa real.
