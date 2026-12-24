# Casos de uso — Caderneta Digital do Coordenador

Documentos relacionados:
[requisitos-funcionais.md](./requisitos-funcionais.md) ·
[requisitos-nao-funcionais.md](./requisitos-nao-funcionais.md).

## 1. Lista de casos de uso

| ID | Caso de uso | Actor | Requisitos |
| --- | --- | --- | --- |
| UC01 | Entrar no sistema | Coordenador, Direcção | RF01, RF02 |
| UC02 | Registar turma | Coordenador | RF03 |
| UC03 | Registar aluno | Coordenador | RF04 |
| UC04 | Registar ocorrência | Coordenador | RF05, RF06, RF09 |
| UC05 | Registar medida | Coordenador | RF07 |
| UC06 | Consultar histórico do aluno | Coordenador, Direcção | RF08 |
| UC07 | Acompanhar medida | Coordenador | RF10 |
| UC08 | Consultar resumo por turma | Direcção, Coordenador | RF11 |
| UC09 | Gerir contas de utilizador | Coordenador | RF12 |
| UC10 | Registar encarregado | Coordenador | RF13 |
| UC11 | Registar contacto com encarregado | Coordenador (principal), Encarregado (secundário) | RF14 |
| UC12 | Agendar reunião | Coordenador (principal), Encarregado (secundário) | RF15 |

UC02 e UC03 incluem consultar e alterar a turma ou o aluno, como fluxos alternativos.
UC09 a UC12 correspondem a requisitos **fora do MVP** (funcionalidades complementares).

## 2. Expressões rejeitadas

| Expressão | Porque não é caso de uso |
| --- | --- |
| Gerir turnos, cursos, classes e turmas | Demasiado ampla; junta vários objectivos. Ficou UC02, com turno, curso e classe como dados da turma. |
| Gerir utilizadores e permissões | Demasiado ampla. As permissões aplicam-se em UC01; a gestão de contas ficou UC09. |
| Associar vários alunos a uma ocorrência | É um passo de UC04, não um objectivo isolado do coordenador. |
| Descrever detalhadamente os acontecimentos | É um passo de UC04. |
| Registar testemunhas e intervenientes | É um passo opcional de UC04 (fluxo alternativo 7a). |
| Guardar na base de dados | É uma acção interna do sistema, não um objectivo de um actor. |
| Ver a página com bom contraste | É um requisito não funcional (RNF02), não um caso de uso. |
| Enviar notificações e lembretes | Rejeitado neste laboratório (issue #22). |

## 3. Especificações

### UC01 — Entrar no sistema
**Actor principal:** Coordenador ou Direcção
**Actores secundários:** nenhum
**Descrição breve:** o utilizador identifica-se com e-mail e palavra-passe e passa a ver apenas o que o seu perfil permite.
**Pré-condições:** o utilizador tem uma conta activa.

**Fluxo principal:**
1. O utilizador abre a página de entrada.
2. O sistema mostra os campos E-mail e Palavra-passe.
3. O utilizador preenche os dois campos e escolhe «Entrar».
4. O sistema confirma a palavra-passe comparando-a com o hash guardado.
5. O sistema cria a sessão e mostra a página inicial com o menu do perfil.

**Fluxos alternativos:**
- 3a. Um campo vazio: o sistema indica qual campo falta e volta a 3.
- 4a. E-mail ou palavra-passe incorrectos: o sistema mostra «E-mail ou palavra-passe incorrectos. Verifique os dois campos e tente de novo.», sem dizer qual falhou, e volta a 3.

**Pós-condições:** existe uma sessão válida, com o perfil do utilizador, durante 8 horas ou até escolher «Sair».
**Regras de negócio:** RN03.
**Requisitos não funcionais:** RNF06, RNF08, RNF04.

### UC04 — Registar ocorrência
**Actor principal:** Coordenador
**Actores secundários:** nenhum
**Descrição breve:** o coordenador regista um acontecimento disciplinar com todos os alunos envolvidos, mesmo de turmas diferentes.
**Pré-condições:** o coordenador tem sessão iniciada; os alunos envolvidos estão registados.

**Fluxo principal:**
1. O coordenador escolhe «Nova ocorrência».
2. O sistema mostra o formulário: data e hora, local, descrição e a lista de alunos.
3. O coordenador preenche a data e hora, o local e a descrição.
4. O coordenador marca os alunos envolvidos.
5. O coordenador escolhe «Gravar ocorrência».
6. O sistema valida os dados, grava a ocorrência e os alunos e regista quem a registou.
7. O sistema mostra a ocorrência gravada com a lista de alunos.

**Fluxos alternativos:**
- 6a. Nenhum aluno marcado: o sistema mostra «Escolha pelo menos um aluno envolvido.» e volta a 4.
- 6b. Data e hora no futuro: o sistema mostra «A data e hora não pode ser futura.» e volta a 3.
- 6c. Descrição com menos de 20 caracteres: o sistema pede mais detalhe e volta a 3.
- 6d. A sessão expirou: o sistema leva à página de entrada; nada é gravado.
- 7a. O coordenador acrescenta testemunhas (nome e função) na página da ocorrência.

**Pós-condições:** a ocorrência fica gravada com pelo menos 1 aluno e aparece no histórico de cada aluno envolvido.
**Regras de negócio:** RN01, RN05, RN07.
**Requisitos não funcionais:** RNF01, RNF03, RNF04, RNF07.

### UC05 — Registar medida
**Actor principal:** Coordenador
**Actores secundários:** nenhum
**Descrição breve:** o coordenador regista a medida ou decisão aplicada a um dos alunos de uma ocorrência.
**Pré-condições:** a ocorrência existe e tem o aluno associado.

**Fluxo principal:**
1. O coordenador abre a ocorrência.
2. O sistema mostra os alunos envolvidos e as medidas já registadas.
3. O coordenador escolhe o aluno, escreve a medida e, se houver, o prazo.
4. O coordenador escolhe «Registar medida».
5. O sistema confirma que o aluno pertence à ocorrência, grava a medida no estado «pendente» e mostra-a na lista.

**Fluxos alternativos:**
- 4a. Descrição da medida vazia: o sistema pede a descrição e volta a 3.
- 5a. O aluno não pertence à ocorrência: o sistema recusa com «Este aluno não está envolvido nesta ocorrência.» e volta a 3.

**Pós-condições:** a medida fica gravada e aparece no histórico do aluno.
**Regras de negócio:** RN02, RN06.
**Requisitos não funcionais:** RNF04, RNF08.

## 4. Diagrama de casos de uso

![Diagrama de casos de uso da Caderneta Digital: coordenador, direcção e encarregado ligados aos casos de uso UC01 a UC12](casos-de-uso.png)

Código-fonte: [casos-de-uso.puml](casos-de-uso.puml)
