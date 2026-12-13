# caderneta-digital-coordenador
Caderneta Digital do Coordenador — ES I, turma M1

## Configuração local

1. Instale as dependências com `npm install`.
2. Copie `.env.example` para `.env` e preencha `DATABASE_URL`.
3. Gere um valor aleatório para `JWT_SEGREDO` com o comando indicado no `.env.example`. O segredo tem de ter pelo menos 32 bytes.
4. Prepare uma base de dados local descartável com `npm run db:preparar` e inicie a aplicação com `npm run dev`.

Nunca partilhe nem faça commit do `.env`; o Git ignora esse ficheiro.
`npm run db:preparar` recria as tabelas da base de dados seleccionada; não o execute sobre uma base com dados que pretende conservar.
