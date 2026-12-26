# Relatório de testes — Caderneta Digital

Documento actualizado a cada execução. Todos os resultados aqui registados foram
**realmente executados**; o que ainda não foi executado aparece como pendente.

## 1. Testes automatizados

### 1.0. Estado da execução em 26/12/2026

Os testes ficam dependentes da base de dados PostgreSQL configurada em `DATABASE_URL`.
Antes da execução repetida, o teste de turmas usa um nome único e elimina o registo criado,
evitando um falso negativo causado por dados deixados por uma execução anterior.

### 1.1. Execução sem base de dados (23/12/2026)

Comando:

```bash
node --test test/validar.test.js test/autenticacao.test.js
```

Resultado: **11 testes, 11 passaram, 0 falharam.**

| Ficheiro | Nº de testes | Resultado |
| --- | --- | --- |
| [test/autenticacao.test.js](../../test/autenticacao.test.js) | 9 | Passou |
| [test/validar.test.js](../../test/validar.test.js) | 2 | Passou |

Cobrem: login válido, cookie `Secure` em produção, erro genérico de credenciais, sessão
e logout, perfil direcção bloqueado (403), conta inactiva, validação antes da BD, segredo
JWT curto/ausente e validação de datas.

Em 26/12/2026 foi reforçada a evidência da Direcção: o teste confirma o estado HTTP 403
e a mensagem clara que informa que o perfil só permite consultar.

### 1.2. Testes que precisam de base de dados

| Ficheiro | Nº de testes | Estado |
| --- | --- | --- |
| [test/turmas.test.js](../../test/turmas.test.js) | 1 | **Passou** — executado em 26/12/2026 duas vezes seguidas |
| [test/testemunhas.test.js](../../test/testemunhas.test.js) | 2 | **Pendente** — requer base de dados preparada |

Estes testes usam a aplicação real e a tabela definida em `DATABASE_URL`; só podem
correr com `npm run db:preparar` feito. **Não foram executados nesta fase** para não
depender de uma base concreta; o resultado será registado depois de os correr num
ambiente controlado.

## 2. Testes manuais

| Área | Estado |
| --- | --- |
| Ocorrências (3 alunos), medidas, histórico, resumo | Pendente de execução e registo |
| Acessibilidade (teclado, contraste, etiquetas) | Pendente de execução e registo |
| Responsividade (360–1920 px) | Pendente de execução e registo |

## 3. Conclusão

O que é automatizável sem base de dados está **verde** (11/11). O núcleo de integração
com base de dados e os testes manuais de aceitação estão **pendentes** e devem ser
concluídos e registados antes da defesa. Não se declaram estes testes como concluídos
sem evidência.
