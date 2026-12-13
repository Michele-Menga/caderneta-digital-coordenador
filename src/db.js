// Ligação ao PostgreSQL. Usada por todas as rotas e pelo script db/preparar.js.
import pg from 'pg';

// No computador, lê o ficheiro .env. Na Vercel não há .env: as variáveis vêm do painel.
try {
  process.loadEnvFile();
} catch {
  // Sem ficheiro .env: usam-se as variáveis de ambiente que já existirem.
}

if (!process.env.DATABASE_URL) {
  throw new Error('Falta a variável DATABASE_URL. Copiem .env.example para .env e preencham-na (ver README).');
}

// Um "pool" mantém algumas ligações abertas e reutiliza-as entre pedidos.
export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  max: 5
});

// Executa uma consulta SQL. Os valores vão SEMPRE em separado ($1, $2, ...),
// nunca colados no texto do SQL.
export function consulta(sql, valores = []) {
  return pool.query(sql, valores);
}
