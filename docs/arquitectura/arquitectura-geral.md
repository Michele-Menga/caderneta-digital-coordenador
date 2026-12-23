# Arquitectura geral — Caderneta Digital

Documentos relacionados:
[arquitectura-backend.md](./arquitectura-backend.md) ·
[arquitectura-frontend.md](./arquitectura-frontend.md) ·
[modelo-dados.md](./modelo-dados.md) · [prototipo.md](./prototipo.md).

## 1. Visão geral

A Caderneta Digital é uma aplicação Web do tipo **cliente-servidor**, servida por um
único processo Node.js com Express. O servidor expõe uma API REST sob `/api` e serve
também os ficheiros estáticos do frontend (HTML, CSS e JavaScript) a partir da pasta
`public/`. A base de dados é PostgreSQL.

```
Navegador (HTML + JS modules)
        │  fetch (JSON, cookies de sessão)
        ▼
Express (src/index.js)  ──  serve public/ (estático)
        │
        ├─ rotas /api  (autenticação, turmas, alunos, ocorrências, medidas,
        │                histórico, testemunhas, resumo)
        ▼
PostgreSQL (pg.Pool)  ──  db/schema.sql
```

## 2. Tecnologias

| Camada | Tecnologia | Versão |
| --- | --- | --- |
| Runtime | Node.js | 22 (`type: module`, ESM) |
| Servidor HTTP | Express | 5.x |
| Base de dados | PostgreSQL | — |
| Driver BD | `pg` | 8.x |
| Autenticação | `jsonwebtoken` (JWT HS256) | 9.x |
| Hash de palavras-passe | `bcryptjs` | 3.x |
| Cookies | `cookie-parser` | 1.4.x |
| Frontend | HTML + CSS + JavaScript (ES modules), sem framework | — |
| Testes | `node --test` (test runner nativo) | — |

As versões exactas estão em [package.json](../../package.json). Não foram introduzidas
dependências além destas.

## 3. Organização do repositório

```
caderneta-digital-coordenador/
├── .github/            Templates de issues, PR e guia de contribuição
├── db/                 schema.sql e script de preparação (preparar.js)
├── docs/               Documentação
│   ├── arquitectura/   Este documento e os complementares
│   ├── requisitos/     Requisitos funcionais, não funcionais e casos de uso
│   ├── processo/       Processo Scrum/Kanban
│   ├── testes/         Estratégia, plano e relatório de testes
│   ├── utilizacao/     Guias de instalação e de utilizador
│   └── evidencias/     Inventário de evidências para avaliação
├── public/             Frontend (HTML, css/, js/)
├── sprints/            Registos das sprints (Ciclo 2 + ciclo-1/)
├── src/                Backend (index.js, autenticacao.js, turmas.js, validar.js, rotas/)
├── test/               Testes automatizados
├── README.md
└── package.json
```

## 4. Decisões de arquitectura

- **Aplicação única, sem framework de frontend.** O frontend usa JavaScript nativo com
  módulos ES. A ligação à API é feita por uma função partilhada (`api()`), o que mantém
  o projeto simples e fácil de defender sem build step.
- **API REST sob `/api`.** Cada módulo funcional expõe as suas rotas; todas as rotas
  excepto o login exigem sessão válida.
- **Sessão por cookie HttpOnly.** O token JWT viaja num cookie `HttpOnly`, `SameSite=Lax`
  e `Secure` em produção, reduzindo a exposição a XSS. Ver
  [arquitectura-backend.md](./arquitectura-backend.md).
- **Autorização no servidor.** O perfil `direccao` só consulta; as alterações passam
  por um middleware `soCoordenador`. O frontend esconde botões, mas a decisão é sempre
  do servidor (regra de ouro de segurança).
- **SQL parametrizado.** Todas as consultas usam parâmetros (`$1`, `$2`, …); não há
  concatenação de valores em SQL.

## 5. Execução e publicação

- **Local:** `npm run dev` (servidor com `--watch`) ou `npm start`.
- **Publicação:** o código está preparado para a Vercel (`export default app`,
  `process.env.VERCEL`), usando uma base Neo habilitada via `DATABASE_URL`. A publicação
  é considerada uma pendência enquanto não existir URL público a funcionar e
  documentado (ver [docs/evidencias/README.md](../evidencias/README.md)).

## 6. Pendências conhecidas

- Publicação (Vercel + Neon) por confirmar com URL público.
- `turmas.curso` é texto simples, não uma chave estrangeira para `cursos`; é uma
  inconsistência de modelação a avaliar (ver [modelo-dados.md](./modelo-dados.md)).
- Funcionalidades fora do MVP (RF12–RF15) não estão implementadas.
