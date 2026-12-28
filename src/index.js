
import express from 'express';
import cookieParser from 'cookie-parser';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ErroValidacao } from './validar.js';
import {
  rotasAutenticacao,
  exigirSessao,
  exigirSessaoNaPagina,
} from './autenticacao.js';
import { rotasTurmas } from './turmas.js';
import { rotasCursos } from './rotas/cursos.js';
import rotasAlunos from './rotas/alunos.js';
import rotasOcorrencias from './rotas/ocorrencias.js';
import rotasMedidas from './rotas/medidas.js';
import rotasHistorico from './rotas/historico.js';
import rotasTestemunhas from './rotas/testemunhas.js';
import rotasResumo from './rotas/resumo.js';
import rotasContactos from './rotas/contactos.js';

const app = express();

app.use(express.json({ limit: '100kb' }));
app.use(cookieParser());

app.get('/api/saude', (req, res) => res.json({ estado: 'ok' }));

// MÃ³dulo 1: autenticaÃ§Ã£o e perfis (issue #6)
app.use('/api', rotasAutenticacao);
app.use('/api', exigirSessao);

// MÃ³dulo 2: turmas (issue #7)
app.use('/api', rotasCursos);
app.use('/api', rotasTurmas);
app.use('/api/alunos', rotasAlunos);

// MÃ³dulo 3: ocorrÃªncias (issue #9)
app.use('/api/ocorrencias', rotasOcorrencias);

// MÃ³dulo 4: medidas (issue #10)
app.use('/api', rotasMedidas);

// MÃ³dulo 5: histÃ³rico do aluno (issue #11)
app.use('/api/alunos', rotasHistorico);

// MÃ³dulo 6: testemunhas e intervenientes (issue #13)
app.use('/api', rotasTestemunhas);

// Módulo 8: histórico de contactos por aluno e encarregado (issue #76)
app.use('/api', rotasContactos);

// MÃ³dulo 7: resumo por turma (issue #14)
app.use('/api/resumo', rotasResumo);

// Fim das rotas da API
app.use('/api', (req, res) =>
  res.status(404).json({ erro: 'Este endereÃ§o da API nÃ£o existe.' })
);

// PÃ¡ginas pÃºblicas
const pastaPublica = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
  'public'
);

const PAGINAS_PROTEGIDAS = new Set([
  '/inicio.html',
  '/cursos.html',
  '/turmas.html',
  '/alunos.html',
  '/aluno.html',
  '/ocorrencias.html',
  '/ocorrencia.html',
  '/resumo.html',
]);

app.use((req, res, next) => {
  if (PAGINAS_PROTEGIDAS.has(req.path)) {
    return exigirSessaoNaPagina(req, res, next);
  }
  return next();
});

app.use(express.static(pastaPublica));

const MENSAGENS_DUPLICADO = {
  curso_unico: 'JÃ¡ existe um curso registado com este nome.',
  turma_unica: 'JÃ¡ existe uma turma com este nome neste ano lectivo.',
  numero_processo_unico: 'JÃ¡ existe um aluno com este nÃºmero de processo.',
  email_unico: 'JÃ¡ existe uma conta com este e-mail.',
};

app.use((erro, req, res, next) => {
  if (erro instanceof ErroValidacao) {
    return res.status(400).json({ erro: erro.message });
  }

  if (erro.type === 'entity.parse.failed') {
    return res.status(400).json({
      erro: 'Pedido invÃ¡lido: os dados nÃ£o estÃ£o em JSON.'
    });
  }

  if (erro.code === '23505') {
    return res.status(409).json({
      erro: MENSAGENS_DUPLICADO[erro.constraint] ?? 'Este registo jÃ¡ existe.'
    });
  }

  if (erro.code === '23503') {
    return res.status(400).json({
      erro: 'Um dos registos escolhidos nÃ£o existe. Actualize a pÃ¡gina e escolha de novo.'
    });
  }

  console.error(erro);

  res.status(500).json({
    erro: 'Erro interno do servidor. Tente de novo; se repetir, avise o grupo.'
  });
});

const ficheiroExecutado = process.argv[1]
  ? pathToFileURL(path.resolve(process.argv[1])).href
  : null;

if (!process.env.VERCEL && import.meta.url === ficheiroExecutado) {
  const porta = Number(process.env.PORT) || 3000;

  app.listen(porta, () => {
    console.log(`Caderneta Digital a correr em http://localhost:${porta}`);
  });
}

export default app;

