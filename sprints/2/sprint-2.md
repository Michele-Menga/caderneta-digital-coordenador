# Daily Scrum — 13/12/2026, 17:51

- **Adia** — **Fiz:** #6 com login, sessão e perfis (PR aberto) e testes de validação para o fecho da Sprint 2. **Vou fazer:** rever o #7, registar as novas histórias/bugs no backlog e iniciar os ajustes de validação (ano letivo corrente e restrição no nome da turma). **Bloqueios:** durante os testes de validação para fechar a Sprint 2, detetámos erro de `fetch` no primeiro login (mesmo com credenciais válidas), falta de restrição no nome da turma e falta de validação do ano letivo (deve exigir apenas o ano corrente).

- **José** — **Fiz:** revisão do #20 e a API das turmas. **Vou fazer:** testar a página das turmas quando o #6 entrar, adicionar a opção de eliminar turma/curso e implementar a gestão de cursos (com filtro por tipo PUNIV/Técnico). **Bloqueios:** aguardo o merge do #6 e a atualização das regras de negócio de cursos e eliminação detetadas nos testes.

- **José (pelo Michele)** — **Fiz:** #20 aceite e API dos alunos. **Vou fazer:** atualizar a tabela e a API de alunos com os novos atributos (`bi`, `morada` e `contacto`), ajustar o formulário com o filtro de cursos e finalizar a página dos alunos. **Bloqueios:** alteração estrutural na tabela `aluno` para incluir `bi`, `morada` e `contacto`, além da ligação filtrada com cursos antes de fechar o PR.
