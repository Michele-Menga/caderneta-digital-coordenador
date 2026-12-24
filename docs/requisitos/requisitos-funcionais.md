# Requisitos funcionais — Caderneta Digital do Coordenador

Todos os exemplos usam dados fictícios (Lei n.º 22/11).

Documentos relacionados:

- [requisitos-nao-funcionais.md](./requisitos-nao-funcionais.md) — usabilidade,
  acessibilidade, responsividade, segurança, instalação e dados.
- [casos-de-uso.md](./casos-de-uso.md) — casos de uso, expressões rejeitadas e diagrama.

## 1. Actores

| Actor | Tipo | O que quer fazer |
| --- | --- | --- |
| Coordenador de turno | Principal (pessoa) | Registar turmas, alunos, ocorrências e medidas; acompanhar o cumprimento das medidas; consultar o histórico dos alunos |
| Direcção | Principal (pessoa) | Consultar o resumo de ocorrências por turma e o histórico dos alunos |
| Encarregado de educação | Secundário (pessoa) | Ser contactado e convocado para reuniões (só nos pedidos para depois do MVP; não usa o sistema) |

Não são actores: o aluno, o professor e o funcionário. Aparecem nos cenários como
envolvidos ou testemunhas, são dados registados pelo coordenador e não usam o sistema
(Lab02, Cenários 1 a 3).

## 2. Perfis

| Perfil | Quem | Pode |
| --- | --- | --- |
| coordenador | Coordenador de turno | Tudo: registar, alterar e consultar |
| direccao | Membros da direcção | Apenas consultar (histórico, listas e resumo por turma) |

## 3. Requisitos funcionais

### 3.1. Núcleo do MVP

| ID | Requisito | De onde veio |
| --- | --- | --- |
| RF01 | O sistema deve permitir que o coordenador e a direcção entrem com e-mail e palavra-passe. | MVP, módulo 1 |
| RF02 | O sistema deve permitir que cada utilizador veja e faça apenas o que o seu perfil autoriza. | MVP, módulo 1; pedido «Gerir utilizadores e permissões» |
| RF03 | O sistema deve permitir que o coordenador registe, consulte e altere turmas, com turno, curso e classe. | Pedido «Gerir turnos, cursos, classes e turmas»; MVP, módulo 2 |
| RF04 | O sistema deve permitir que o coordenador registe, consulte e altere os alunos de cada turma. | Pedido «Registar e consultar alunos»; MVP, módulo 2 |
| RF05 | O sistema deve permitir que o coordenador registe uma ocorrência com data, hora, local e descrição detalhada. | Pedidos «Registar ocorrências» e «Descrever detalhadamente os acontecimentos»; MVP, módulo 3 |
| RF06 | O sistema deve permitir que o coordenador associe vários alunos, de turmas diferentes, à mesma ocorrência. | Pedido «Associar vários alunos a uma ocorrência»; Cenário 1; MVP, módulo 3 |
| RF07 | O sistema deve permitir que o coordenador registe a medida ou decisão aplicada a cada aluno de uma ocorrência. | Pedido «Registar medidas e decisões»; MVP, módulo 4 |
| RF08 | O sistema deve permitir que o coordenador e a direcção consultem o histórico individual de um aluno. | Pedido «Consultar o histórico individual dos alunos»; MVP, módulo 5 |
| RF09 | O sistema deve permitir que o coordenador registe as testemunhas e os intervenientes de uma ocorrência. | Pedido «Registar testemunhas e intervenientes»; Cenário 1 |
| RF10 | O sistema deve permitir que o coordenador actualize o estado de cumprimento de uma medida. | Pedido «Acompanhar o cumprimento das medidas»; Cenário 2 |
| RF11 | O sistema deve permitir que a direcção e o coordenador consultem o número de ocorrências por turma num período. | Pedido «Gerar relatórios e indicadores»; Cenário 3 |

### 3.2. Funcionalidades complementares (fora do MVP)

Estes requisitos **não fazem parte do âmbito essencial do MVP**. Foram pedidos no
laboratório, mas ficaram marcados como «só se sobrar tempo». Só avançam se houver
capacidade depois de fechar o núcleo do MVP.

| ID | Requisito | Estado |
| --- | --- | --- |
| RF12 | O sistema deve permitir que o coordenador crie, altere e desactive contas de utilizador e lhes atribua um perfil. | Pendente — fora do MVP |
| RF13 | O sistema deve permitir que o coordenador registe encarregados e os associe a alunos. | Pendente — fora do MVP |
| RF14 | O sistema deve permitir que o coordenador registe os contactos feitos com encarregados. | Pendente — fora do MVP |
| RF15 | O sistema deve permitir que o coordenador agende reuniões. | Pendente — fora do MVP |

O pedido «Enviar notificações e lembretes» foi rejeitado neste laboratório
(issue #22).

## 4. Regras de negócio

| ID | Regra |
| --- | --- |
| RN01 | Uma ocorrência tem pelo menos 1 aluno envolvido. |
| RN02 | Uma medida só pode ser aplicada a um aluno que esteja associado à mesma ocorrência. |
| RN03 | Só o perfil coordenador regista ou altera dados; o perfil direccao só consulta. |
| RN04 | O número de processo do aluno é único. |
| RN05 | A data e hora de uma ocorrência não pode ser futura. |
| RN06 | Uma medida está sempre num destes estados: pendente, cumprida ou não cumprida. Começa em pendente. |
| RN07 | O mesmo aluno não pode ser associado duas vezes à mesma ocorrência. |
| RN08 | Não pode haver duas turmas com o mesmo nome no mesmo ano lectivo. |

## 5. Histórias de utilizador

### US01 — Entrar com palavra-passe e ver só o que o meu perfil permite (issue #6, MVP)
Como coordenador de turno ou membro da direcção, quero entrar com o meu e-mail e a minha palavra-passe, para que só pessoas autorizadas vejam os dados disciplinares.

Critérios de aceitação:
- [ ] Com e-mail e palavra-passe correctos, entro e vejo o menu do meu perfil.
- [ ] Com dados errados, vejo «E-mail ou palavra-passe incorrectos. Verifique os dois campos e tente de novo.» e não entro.
- [ ] Sem sessão, qualquer página interna leva-me ao ecrã de entrada e a API responde 401.
- [ ] Com o perfil direccao, não vejo botões de registo e a API recusa alterações com 403.
- [ ] O botão «Sair» termina a sessão.
- [ ] As palavras-passe estão guardadas apenas como hash.

Requisitos: RF01, RF02, RNF06, RNF08. Caso de uso: UC01.

### US02 — Registar e alterar turmas (issue #7, MVP)
Como coordenador de turno, quero registar e alterar turmas com o turno, o curso e a classe, para organizar os alunos por turma.

Critérios de aceitação:
- [ ] Registo uma turma com nome, curso, classe, turno (Manhã, Tarde ou Noite) e ano lectivo; todos são obrigatórios.
- [ ] Se faltar um campo, a mensagem diz qual é e como o preencher.
- [ ] Não consigo criar duas turmas com o mesmo nome no mesmo ano lectivo (RN08).
- [ ] Vejo a lista de turmas e posso alterar qualquer uma.

Requisitos: RF03. Caso de uso: UC02.

### US03 — Registar, consultar e alterar alunos (issue #8, MVP)
Como coordenador de turno, quero registar, consultar e alterar os alunos de cada turma, para os poder associar a ocorrências.

Critérios de aceitação:
- [ ] Registo um aluno com número de processo, nome completo e turma; todos são obrigatórios.
- [ ] Um número de processo repetido é recusado com a mensagem «Já existe um aluno com este número de processo.» (RN04).
- [ ] Filtro a lista por turma.
- [ ] Posso alterar o nome e a turma de um aluno.
- [ ] Com o perfil direccao, vejo a lista mas não consigo alterar.

Requisitos: RF04. Caso de uso: UC03.

### US04 — Registar uma ocorrência com vários alunos (issue #9, MVP)
Como coordenador de turno, quero registar uma ocorrência com data, hora, local, descrição detalhada e todos os alunos envolvidos, mesmo de turmas diferentes, para que o acontecimento fique num só registo.

Critérios de aceitação:
- [ ] São obrigatórios: data e hora, local, descrição com pelo menos 20 caracteres e pelo menos 1 aluno (RN01).
- [ ] Consigo escolher alunos de turmas diferentes na mesma ocorrência.
- [ ] Uma data e hora no futuro é recusada com uma mensagem que o explica (RN05).
- [ ] Depois de gravar, vejo a ocorrência com a lista dos alunos envolvidos.
- [ ] Fica registado qual utilizador a registou.

Requisitos: RF05, RF06. Caso de uso: UC04.

### US05 — Registar a medida aplicada a cada aluno (issue #10, MVP)
Como coordenador de turno, quero registar a medida aplicada a cada aluno envolvido numa ocorrência, com descrição e prazo, para que a decisão fique documentada e possa ser acompanhada.

Critérios de aceitação:
- [ ] Na página da ocorrência, escolho um dos alunos envolvidos, escrevo a medida e, se houver, o prazo.
- [ ] Só posso escolher alunos dessa ocorrência (RN02).
- [ ] A medida começa no estado «pendente» (RN06).
- [ ] Vejo todas as medidas da ocorrência na mesma página.

Requisitos: RF07. Caso de uso: UC05.

### US06 — Consultar o histórico de um aluno (issue #11, MVP)
Como coordenador de turno ou membro da direcção, quero consultar o histórico de um aluno, para ver todas as ocorrências em que participou e as medidas que lhe foram aplicadas.

Critérios de aceitação:
- [ ] A partir da lista de alunos, abro o histórico de qualquer aluno.
- [ ] Vejo o nome, o número e a turma do aluno e as ocorrências por data (a mais recente primeiro), com as medidas aplicadas a esse aluno e o seu estado.
- [ ] Um aluno sem ocorrências mostra «Este aluno não tem ocorrências registadas.»
- [ ] O perfil direccao também consegue consultar.

Requisitos: RF08. Caso de uso: UC06.

### US07 — Acompanhar o cumprimento de uma medida (issue #15)
Como coordenador de turno, quero marcar uma medida como cumprida ou não cumprida, para acompanhar se as decisões foram respeitadas.

Critérios de aceitação:
- [ ] Na página da ocorrência vejo o estado de cada medida.
- [ ] O coordenador muda o estado para pendente, cumprida ou não cumprida (RN06).
- [ ] O perfil direccao vê o estado mas não o muda.

Requisitos: RF10. Caso de uso: UC07.

### US08 — Registar testemunhas e intervenientes (issue #16)
Como coordenador de turno, quero registar as testemunhas e os intervenientes de uma ocorrência, com nome e função, para saber quem presenciou o que aconteceu.

Critérios de aceitação:
- [ ] Na página da ocorrência, acrescento uma testemunha com nome e função (por exemplo, professor ou funcionário).
- [ ] O nome é obrigatório.
- [ ] Vejo a lista de testemunhas da ocorrência.

Requisitos: RF09. Caso de uso: UC04 (passo opcional).

### US09 — Consultar o resumo de ocorrências por turma (issue #17)
Como membro da direcção, quero ver o número de ocorrências por turma num período, para ter um resumo no fim do trimestre.

Critérios de aceitação:
- [ ] Escolho a data de início e a data de fim.
- [ ] Vejo uma tabela com turma, número de ocorrências e número de alunos envolvidos, ordenada pelo número de ocorrências.
- [ ] As turmas sem ocorrências aparecem com 0.
- [ ] Se a data de fim for anterior à de início, vejo uma mensagem que o explica.

Requisitos: RF11. Caso de uso: UC08.

### US10 — Gerir utilizadores (issue #18, só se sobrar tempo)
Como coordenador de turno, quero criar, alterar e desactivar contas e escolher o perfil de cada uma, para controlar quem acede ao sistema.

Critérios de aceitação: crio uma conta com nome, e-mail, perfil e palavra-passe inicial; desactivo uma conta e ela deixa de conseguir entrar.

Requisitos: RF12. Caso de uso: UC09. **Fora do MVP.**

### US11 — Registar encarregados (issue #19, só se sobrar tempo)
Como coordenador de turno, quero registar encarregados de educação e associá-los aos alunos, para saber a quem ligar.

Critérios de aceitação: registo nome e contacto fictício; associo um encarregado a um ou mais alunos; vejo o encarregado no histórico do aluno.

Requisitos: RF13. Caso de uso: UC10. **Fora do MVP.**

### US12 — Registar contactos com encarregados (issue #20, só se sobrar tempo)
Como coordenador de turno, quero registar cada contacto feito com um encarregado (data, meio e resumo), para provar que a família foi informada.

Critérios de aceitação: registo data, meio (telefone, presencial, outro) e resumo; vejo os contactos na ocorrência.

Requisitos: RF14. Caso de uso: UC11. **Fora do MVP.**

### US13 — Agendar reuniões (issue #21, só se sobrar tempo)
Como coordenador de turno, quero agendar uma reunião com data, hora e participantes, para tratar uma ocorrência com a família.

Critérios de aceitação: registo data, hora, local e participantes; vejo as reuniões futuras numa lista.

Requisitos: RF15. Caso de uso: UC12. **Fora do MVP.**

## 6. Ordem do Product Backlog

| Ordem | Issue | Porquê nesta posição |
| --- | --- | --- |
| 1–5 | #1–#5 (processo e requisitos) | Sem repositório, quadro, regras e requisitos não se pode programar nem provar o processo. |
| 6 | #22 (rejeição) | Decidida já, para não ocupar mais tempo. |
| 7 | #23 (estrutura e BD) | Todos os módulos precisam do servidor e das tabelas. |
| 8 | #6 US01 Entrar | Módulo 1 do MVP; todas as outras páginas exigem sessão e perfil. |
| 9–10 | #7 US02 Turmas, #8 US03 Alunos | Módulo 2; sem alunos não há ocorrências. A turma vem antes do aluno porque o aluno pertence a uma turma. |
| 11 | #9 US04 Ocorrência | Módulo 3; é o centro do produto (Cenário 1). |
| 12 | #10 US05 Medida | Módulo 4; só existe dentro de uma ocorrência. |
| 13 | #11 US06 Histórico | Módulo 5; junta alunos, ocorrências e medidas. Fecha o MVP. |
| 14 | #15 US07 Acompanhar medida | Cenário 2; reaproveita o estado da medida que já existe. |
| 15 | #16 US08 Testemunhas | Cenário 1; completa o registo da ocorrência. |
| 16 | #17 US09 Resumo por turma | Cenário 3; só consulta dados que já existem. |
| 17–20 | #25–#28 (acessibilidade, testes, README, Vercel) | Fecham a Definição de Pronto do produto e os entregáveis 8 e 9. |
| 21–22 | #24, #29 (registo da Sprint 4, relatório) | Últimas tarefas do prazo. |
| 23–26 | #18–#21 (utilizadores, encarregados, contactos, reuniões) | Pedidos fora do MVP; só se sobrar tempo. Gerir utilizadores fica aqui porque as contas de teste são criadas pelo script de dados. |
