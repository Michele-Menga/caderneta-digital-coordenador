# Caderneta Digital do Coordenador

Aplicação Web para o coordenador de turno registar ocorrências disciplinares, aplicar
medidas a cada aluno e consultar o histórico dos alunos. Projecto de **Engenharia de
Software I**, grupo **G3M1**.

Todos os dados são fictícios (Lei n.º 22/11, de 17 de Junho).

## Objectivo e problema

Numa escola, o coordenador de turno precisa de registar acontecimentos disciplinares que
envolvem vários alunos (às vezes de turmas diferentes), aplicar a cada um a medida
decidida e conseguir, mais tarde, consultar o percurso de um aluno. A Caderneta Digital
reúne esta informação num só sítio, com acesso controlado por perfil (coordenador e
direcção) e sem guardar dados reais de pessoas.

## Funcionalidades implementadas

Núcleo do MVP (ver [requisitos funcionais](docs/requisitos/requisitos-funcionais.md)):

- **Entrada e perfis** — login com e-mail e palavra-passe; perfil `direccao` só consulta.
- **Cursos e turmas** — registo, alteração e eliminação de cursos e turmas.
- **Alunos** — registo, consulta, alteração e eliminação; filtro por turma.
- **Ocorrências** — registo com data, hora, local, descrição e vários alunos.
- **Medidas** — medida por aluno de uma ocorrência, com estado (pendente/cumprida/não cumprida).
- **Histórico** — ocorrências e medidas por aluno.
- **Testemunhas** — registo de testemunhas e intervenientes de uma ocorrência.
- **Resumo por turma** — número de ocorrências por turma num período.

**Fora do MVP (não implementadas):** gestão de utilizadores, encarregados, contactos e
reuniões (RF12–RF15).

## Tecnologias

- **Backend:** Node.js 22, Express 5, PostgreSQL (`pg`), `jsonwebtoken` (JWT HS256),
  `bcryptjs`, `cookie-parser`.
- **Frontend:** HTML, CSS e JavaScript (módulos ES), sem framework.
- **Testes:** `node --test`.

---

## 1. Documentação técnica

| Documento | Conteúdo |
| --- | --- |
| [Arquitectura geral](docs/arquitectura/arquitectura-geral.md) | Visão geral, tecnologias, decisões. |
| [Arquitectura do backend](docs/arquitectura/arquitectura-backend.md) | Middlewares, rotas, autenticação, erros. |
| [Arquitectura do frontend](docs/arquitectura/arquitectura-frontend.md) | Páginas, módulo comum, acessibilidade. |
| [Modelo de dados](docs/arquitectura/modelo-dados.md) | Diagrama ER e regras de integridade. |
| [Protótipo](docs/arquitectura/prototipo.md) | Páginas e interacções previstas. |
| [Requisitos funcionais](docs/requisitos/requisitos-funcionais.md) | RF, regras de negócio e histórias. |
| [Requisitos não funcionais](docs/requisitos/requisitos-nao-funcionais.md) | Usabilidade, segurança, etc. |
| [Casos de uso](docs/requisitos/casos-de-uso.md) | Casos de uso e diagrama. |
| [Processo Scrum/Kanban](docs/processo/processo-scrum-kanban.md) | Como a equipa trabalha. |
| [Guia de continuação do Ciclo 2](docs/guias/guia-continuacao-ciclo2.md) | Plano operacional dia-a-dia, PRs, testes, capturas, publicação e entrega. |

### Estrutura do repositório

```
db/            Esquema da base de dados e script de preparação
docs/          Documentação (arquitectura, requisitos, processo, testes, utilização, evidências)
public/        Frontend (HTML, CSS, JavaScript)
sprints/       Registo das sprints (Ciclo 2 e ciclo-1/)
src/           Backend (Express)
test/          Testes automatizados
```

### Arquitectura em resumo

Um processo Node.js/Express serve a API REST (`/api`) e os ficheiros estáticos
(`public/`). A sessão viaja num cookie `HttpOnly` com um JWT. O PostgreSQL guarda os
dados. Todo o SQL é parametrizado e a autorização é decidida no servidor.

---

## 2. Guia de utilização

### Pré-requisitos

- Node.js 22
- PostgreSQL a correr localmente

### Instalação e execução

```bash
npm install
copy .env.example .env      # preencher DATABASE_URL e JWT_SEGREDO
npm run db:preparar         # cria as tabelas e os dados de demonstração
npm run dev                 # inicia em http://localhost:3000
```

No `.env`, o `JWT_SEGREDO` tem de ter pelo menos 32 bytes aleatórios:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

> `npm run db:preparar` recria as tabelas da base indicada em `DATABASE_URL`. Não o
> execute sobre dados que queira conservar.

### Contas de demonstração (dados fictícios)

| Perfil | E-mail | Palavra-passe |
| --- | --- | --- |
| Coordenador | `coordenador@caderneta.test` | `Coordenador#2026` |
| Direcção | `direccao@caderneta.test` | `Direccao#2026` |

Instruções detalhadas: [guia de instalação](docs/utilizacao/guia-instalacao.md) e
[guia de utilizador](docs/utilizacao/guia-utilizador.md).

---

## 3. Testes

```bash
npm test                                              # todos os testes
node --test test/validar.test.js test/autenticacao.test.js   # testes sem base de dados
```

Os testes de integração (`test/turmas.test.js`, `test/testemunhas.test.js`) precisam de
uma base de dados preparada com `npm run db:preparar`.

Estado actual e detalhes: [relatório de testes](docs/testes/relatorio-de-testes.md) ·
[estratégia de testes](docs/testes/estrategia-de-testes.md) ·
[plano de testes](docs/testes/plano-de-testes.md).

---

## Processo de desenvolvimento

O projecto segue Scrum (sprints, eventos, incremento) e Kanban (quadro, limite de WIP 3,
métricas de fluxo). Ver [docs/processo/](docs/processo/processo-scrum-kanban.md) e os
registos em [sprints/](sprints/). As regras de contribuição estão em
[CONTRIBUTING](.github/CONTRIBUTING.md) e as evidências para avaliação em
[docs/evidencias/README.md](docs/evidencias/README.md).
