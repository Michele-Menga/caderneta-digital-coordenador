# Guia de instalação — Caderneta Digital

Guia para pôr a aplicação a correr localmente. Para usar a aplicação depois de instalada,
ver [guia-utilizador.md](./guia-utilizador.md).

## 1. Pré-requisitos

- **Node.js 22** (ou superior compatível com módulos ES).
- **PostgreSQL** instalado e a correr localmente.
- Ligação à internet apenas para instalar dependências a partir do npm; a aplicação em si
  funciona offline.

## 2. Passos

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Copie o ficheiro de exemplo de ambiente e preencha os valores:

   ```bash
   copy .env.example .env
   ```

   No `.env`:

   - `DATABASE_URL` — ligação à base de dados PostgreSQL local.
   - `PORT` — porta do servidor (por omissão `3000`).
   - `JWT_SEGREDO` — **pelo menos 32 bytes aleatórios**. Gere um com:

     ```bash
     node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
     ```

3. Prepare a base de dados (cria as tabelas e os dados de demonstração):

   ```bash
   npm run db:preparar
   ```

   > Aviso: este comando **recria** as tabelas da base indicada em `DATABASE_URL`. Não o
   > execute sobre uma base com dados que queira conservar.

4. Inicie a aplicação:

   ```bash
   npm run dev
   ```

5. Abra `http://localhost:3000` no navegador.

## 3. Contas de demonstração

Criadas por `npm run db:preparar` (dados fictícios):

| Perfil | E-mail | Palavra-passe |
| --- | --- | --- |
| Coordenador | `coordenador@caderneta.test` | `Coordenador#2026` |
| Direcção | `direccao@caderneta.test` | `Direccao#2026` |

## 4. Comandos disponíveis

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor com reinício automático (`node --watch`). |
| `npm start` | Servidor sem `--watch`. |
| `npm run db:preparar` | Recria as tabelas e os dados de demonstração. |
| `npm test` | Corre a suite de testes. |

## 5. Problemas frequentes

- **«Não foi possível contactar o servidor»** — a aplicação está a ser aberta por `file://`
  em vez de `http://localhost:3000`. Abra pelo endereço do servidor.
- **Erro de `JWT_SEGREDO`** — o segredo está ausente ou tem menos de 32 bytes; gere um novo.
- **Erro de base de dados** — confirme que o PostgreSQL está a correr e que `DATABASE_URL`
  está correcto, e que correu `npm run db:preparar`.

## 6. Segurança

- Nunca faça commit do `.env`; o Git ignora esse ficheiro.
- Não reutilize segredos de produção em ambiente local.
