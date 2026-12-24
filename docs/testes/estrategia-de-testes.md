# Estratégia de testes — Caderneta Digital

Documentos relacionados: [plano-de-testes.md](./plano-de-testes.md) ·
[relatorio-de-testes.md](./relatorio-de-testes.md) ·
[requisitos-nao-funcionais.md](../requisitos/requisitos-nao-funcionais.md).

## 1. Objectivo

Garantir que as funcionalidades do MVP cumprem os critérios de aceitação e que os
requisitos de segurança e de acesso por perfil são respeitados, com evidência
reproduzível.

## 2. Níveis de teste

| Nível | O que cobre | Ferramenta |
| --- | --- | --- |
| Unitário | Funções isoladas de validação (ex.: datas) e middleware de autenticação/autorização. | `node --test` |
| Integração | Rotas da API com express, sessão, perfil e base de dados. | `node --test` + `fetch` |
| Manual / aceitação | Percursos do coordenador e da direcção na interface, acessibilidade e responsividade. | Navegador |

## 3. Ferramentas

- **`node --test`** — test runner nativo do Node.js, sem dependências externas.
- **`assert/strict`** — asserções.
- **`fetch`** — pedidos HTTP reais contra um servidor de teste em porta efémera.

## 4. Como correr

```bash
# Todos os testes (requer uma base de dados preparada com npm run db:preparar)
npm test

# Apenas os testes que não precisam de base de dados
node --test test/validar.test.js test/autenticacao.test.js
```

Os testes de integração (`test/turmas.test.js`, `test/testemunhas.test.js`) usam a
aplicação real e a base de dados definida em `DATABASE_URL`; só correm com a base
preparada. Não se executam contra uma base com dados reais.

## 5. Convenções

- Cada teste descreve o comportamento esperado, referindo o requisito ou regra de negócio
  quando aplicável (ex.: «RN08», «US02»).
- Os dados de teste são fictícios e criados/limpos pelo próprio teste.
- O resultado de cada execução é registado em [relatorio-de-testes.md](./relatorio-de-testes.md);
  não se inventam resultados.

## 6. Cobertura pretendida

| Área | Testes |
| --- | --- |
| Autenticação e perfis | Unitário/integração (sem BD) |
| Validação de dados | Unitário |
| Turmas | Integração (com BD) |
| Testemunhas | Integração (com BD) |
| Ocorrências, medidas, histórico, resumo | Manual + integração a completar |
| Acessibilidade e responsividade | Manual |
