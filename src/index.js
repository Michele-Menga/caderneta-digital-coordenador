// Aplicação Express da Caderneta Digital.
// Corre no computador (npm run dev) e na Vercel, que usa o "export default app" do fim do ficheiro.
import express from 'express';
import cookieParser from 'cookie-parser';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ErroValidacao } from './validar.js';
import { rotasAutenticacao, exigirSessao } from './autenticacao.js';
import { rotasTurmas } from './turmas.js';
import { rotasCursos } from './rotas/cursos.js';

const app = express();
app.use(express.json({ limit: '100kb' })); // lê o corpo JSON dos pedidos
app.use(cookieParser()); // lê os cookies (onde fica o token de sessão)

// Verificação rápida de que o servidor está vivo. Não precisa de sessão.
app.get('/api/saude', (req, res) => res.json({ estado: 'ok' }));

// --- Módulo 1: autenticação e perfis (issue #6) ---
app.use('/api', rotasAutenticacao);
app.use('/api', exigirSessao); // as rotas da API registadas abaixo exigem sessão

// --- Módulo 2: turmas (issue #7) ---
app.use('/api', rotasCursos);
app.use('/api', rotasTurmas);

import rotasAlunos from './rotas/alunos.js';
app.use('/api/alunos', rotasAlunos);
// (Michele acrescenta aqui as linhas da issue #8)

// --- Módulo 3: ocorrências (issue #9) ---
import rotasOcorrencias from './rotas/ocorrencias.js';
app.use('/api/ocorrencias', rotasOcorrencias);

// --- Módulo 4: medidas (issue #10) ---
// (Michele acrescenta aqui as linhas da issue #10)

// --- Módulo 5: histórico do aluno (issue #11) ---
// (Adia acrescenta aqui as linhas da issue #11)

// --- Testemunhas (issue #13) ---
// (Adia acrescenta aqui as linhas da issue #13)

// --- Resumo por turma (issue #14) ---
// (José acrescenta aqui as linhas da issue #14)

// --- Fim das rotas da API ---
app.use('/api', (req, res) => res.status(404).json({ erro: 'Este endereço da API não existe.' }));

// Páginas (pasta public). No computador é o Express que as serve; na Vercel são servidas
// directamente a partir da pasta public e esta linha é ignorada.
const pastaPublica = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
app.use(express.static(pastaPublica));

// Tratamento de erros: transforma erros conhecidos em mensagens que ajudam a corrigir.
const MENSAGENS_DUPLICADO = {
  curso_unico: 'Já existe um curso registado com este nome.',
  turma_unica: 'Já existe uma turma com este nome neste ano lectivo.',
  numero_processo_unico: 'Já existe um aluno com este número de processo.',
  email_unico: 'Já existe uma conta com este e-mail.',
};

app.use((erro, req, res, next) => {
  if (erro instanceof ErroValidacao) return res.status(400).json({ erro: erro.message });
  if (erro.type === 'entity.parse.failed') {
    return res.status(400).json({ erro: 'Pedido inválido: os dados não estão em JSON.' });
  }
  if (erro.code === '23505') {
    return res.status(409).json({
      erro: MENSAGENS_DUPLICADO[erro.constraint] ?? 'Este registo já existe.'
    });
  }
  if (erro.code === '23503') {
    return res.status(400).json({
      erro: 'Um dos registos escolhidos não existe. Actualize a página e escolha de novo.'
    });
  }
  console.error(erro);
  res.status(500).json({
    erro: 'Erro interno do servidor. Tente de novo; se repetir, avise o grupo.'
  });
});

// No computador, arranca o servidor. Na Vercel (variável VERCEL definida) não é preciso.
if (!process.env.VERCEL) {
  const porta = Number(process.env.PORT) || 3000;
  app.listen(porta, () => console.log(`Caderneta Digital a correr em http://localhost:${porta}`));
}

export default app;

