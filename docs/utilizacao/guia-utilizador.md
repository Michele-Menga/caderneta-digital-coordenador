# Guia de utilizador — Caderneta Digital

Como usar a aplicação depois de instalada e a correr (ver
[guia-instalacao.md](./guia-instalacao.md)). Todos os dados são fictícios
(Lei n.º 22/11).

## 1. Perfis

| Perfil | Pode |
| --- | --- |
| Coordenador | Registar, alterar e consultar tudo. |
| Direcção | Apenas consultar (listas, histórico e resumo). |

## 2. Entrar

1. Abra `http://localhost:3000`.
2. Introduza o e-mail e a palavra-passe e escolha **Entrar**.
3. Se os dados estiverem errados, aparece «E-mail ou palavra-passe incorrectos…» e não
   entra.
4. O botão **Sair** (no menu) termina a sessão.

## 3. Percursos principais

### 3.1. Cursos
Página `Cursos`: o coordenador adiciona e elimina cursos; a direcção só consulta.

### 3.2. Turmas
Página `Turmas`: o coordenador regista uma turma com nome, curso, classe, turno
(Manhã/Tarde/Noite) e ano lectivo, e pode alterar ou eliminar. Não são permitidas duas
turmas com o mesmo nome no mesmo ano lectivo.

### 3.3. Alunos
Página `Alunos`: registo de alunos com número de processo, nome e turma; filtro por
turma; alteração e eliminação. Abrir um aluno leva ao seu **histórico**.

### 3.4. Ocorrências
- **Lista** (`Ocorrências`): ver e filtrar ocorrências.
- **Nova ocorrência**: preencher data e hora, local, descrição (mínimo 20 caracteres) e
  marcar um ou mais alunos — mesmo de turmas diferentes. Uma data/hora futura é recusada.
- **Detalhe** (`Ocorrência`): ver alunos envolvidos, registar **medidas** por aluno e
  adicionar **testemunhas**.

### 3.5. Medidas
Na página da ocorrência, o coordenador registe a medida de cada aluno (com prazo
opcional). A medida começa no estado **pendente** e pode passar a **cumprida** ou **não
cumprida**. A direcção vê o estado mas não o altera.

### 3.6. Histórico do aluno
Página `Aluno`: mostra as ocorrências do aluno (mais recentes primeiro) e as medidas
aplicadas, com o respectivo estado.

### 3.7. Resumo por turma
Página `Resumo`: escolher o período e ver o número de ocorrências por turma e de alunos
envolvidos. As turmas sem ocorrências aparecem com 0.

## 4. Acessibilidade e telemóvel

- A aplicação usa-se por completo só com o teclado; o foco é sempre visível.
- As páginas adaptam-se a ecrãs de telemóvel sem deslocamento horizontal.
- As mensagens de erro explicam como corrigir.

## 5. Terminar sessão

Use **Sair** no menu. A sessão dura até 8 horas ou até sair.
