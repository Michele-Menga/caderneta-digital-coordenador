# Arquitectura do backend — Caderneta Digital

Complementa [arquitectura-geral.md](./arquitectura-geral.md) e
[modelo-dados.md](./modelo-dados.md).

## 1. Ponto de entrada e ordem dos middlewares

O servidor está em [src/index.js](../../src/index.js). A ordem de montagem é relevante:
as rotas de autenticação são registadas **antes** do middleware `exigirSessao`, pelo que
só elas ficam acessíveis sem sessão. Todas as rotas seguintes — registadas depois —
exigem sessão válida.

```
/               → serve public/ (estático)
/api/saude      → verificação de saúde (sem sessão)
/api            → rotasAutenticacao (login, logout, eu)
/api            → exigirSessao  ← a partir daqui, sessão obrigatória
/api            → rotasCursos, rotasTurmas
/api/alunos     → rotasAlunos
/api/ocorrencias→ rotasOcorrencias
/api            → rotasMedidas
/api/alunos     → rotasHistorico
/api            → rotasTestemunhas
/api/resumo     → rotasResumo
/api            → 404 JSON («Este endereço da API não existe.»)
```

O `express.json()` tem limite de `100kb` e o `cookie-parser` é usado para ler o cookie
de sessão.

## 2. Módulos

| Módulo | Ficheiro | Rotas |
| --- | --- | --- |
| Autenticação | [src/autenticacao.js](../../src/autenticacao.js) | `POST /api/login`, `POST /api/logout`, `GET /api/eu` |
| Cursos | [src/rotas/cursos.js](../../src/rotas/cursos.js) | `GET /api/cursos`, `POST /api/cursos`, `DELETE /api/cursos/:id` |
| Turmas | [src/turmas.js](../../src/turmas.js) | `GET /api/turmas`, `POST/PUT/DELETE /api/turmas/:id` |
| Alunos | [src/rotas/alunos.js](../../src/rotas/alunos.js) | `GET/POST/PUT/DELETE /api/alunos` |
| Ocorrências | [src/rotas/ocorrencias.js](../../src/rotas/ocorrencias.js) | `GET/POST/PUT/DELETE /api/ocorrencias`, `PATCH /api/ocorrencias/:id/estado` |
| Medidas | [src/rotas/medidas.js](../../src/rotas/medidas.js) | `POST /api/ocorrencias/:id/medidas`, `PATCH /api/medidas/:id` |
| Histórico | [src/rotas/historico.js](../../src/rotas/historico.js) | `GET /api/alunos/:id/historico` |
| Testemunhas | [src/rotas/testemunhas.js](../../src/rotas/testemunhas.js) | `GET/POST /api/ocorrencias/:id/testemunhas` |
| Resumo | [src/rotas/resumo.js](../../src/rotas/resumo.js) | `GET /api/resumo` |
| Validação | [src/validar.js](../../src/validar.js) | (utilitário) |

As rotas de escrita (POST/PUT/PATCH/DELETE) estão protegidas por `soCoordenador`;
apenas o perfil coordenador altera dados.

## 3. Autenticação e autorização

- **Login** (`POST /api/login`): valida e-mail e palavra-passe. A palavra-passe é
  comparada com o hash bcrypt guardado. Para evitar diferenças de tempo, quando o
  e-mail não existe compara-se contra um hash aleatório, devolvendo sempre a mesma
  mensagem genérica em caso de falha.
- **Sessão:** é emitido um JWT (HS256, emissor/audiência `caderneta-digital`, validade
  de 8 horas) colocado num cookie `sessao` (`HttpOnly`, `SameSite=Lax`, `Secure` em
  produção).
- **`exigirSessao`:** verifica o cookie, valida a assinatura e os dados da sessão;
  responde `401` quando falta ou expirou.
- **`soCoordenador`:** responde `403` às alterações feitas pelo perfil `direccao`.
- O segredo `JWT_SEGREDO` tem de ter pelo menos 32 bytes; valores ausentes ou curtos
  impedem a assinatura (o servidor falha em vez de emitir sessões inseguras).

## 4. Acesso à base de dados

[src/db.js](../../src/db.js) cria um `pg.Pool` (máximo 5 ligações) e expõe a função
`consulta(sql, valores)`. Carrega as variáveis de ambiente com `process.loadEnvFile()`
(com fallback) e exige `DATABASE_URL`. Todas as consultas são parametrizadas.

O esquema está em [db/schema.sql](../../db/schema.sql) e os dados de demonstração são
criados por [db/preparar.js](../../db/preparar.js) (contas de teste, 3 turmas e 9 alunos,
Cenário 1).

## 5. Tratamento de erros

O middleware final de erro (`src/index.js`) traduz exceções em respostas JSON:

| Situação | Código | Mensagem |
| --- | --- | --- |
| `ErroValidacao` | 400 | Mensagem específica do campo |
| JSON inválido no corpo | 400 | «Pedido inválido: os dados não estão em JSON.» |
| Violação de unicidade (`23505`) | 409 | Mensagem por constraint (curso, turma, número de processo, e-mail) |
| Chave estrangeira inválida (`23503`) | 400 | «Um dos registos escolhidos não existe…» |
| Outro erro | 500 | «Erro interno do servidor…» |

## 6. Validação

[src/validar.js](../../src/validar.js) centraliza as validações de entrada (texto
obrigatório, limites de comprimento, padrões como o de data-hora local) e lança
`ErroValidacao` com mensagens em português prontas a mostrar ao utilizador.

## 7. Preparação para publicação

`src/index.js` só chama `app.listen` quando **não** está em Vercel e o ficheiro é
executado diretamente; exporta `app` como `default`, o que permite usá-lo como função
serverless. O cookie fica `Secure` quando `process.env.VERCEL` está definido.
