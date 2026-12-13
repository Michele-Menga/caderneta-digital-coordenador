// Módulo 2 do MVP: alunos de cada turma (com n.º sequencial, eliminação e curso).
import { Router } from 'express';
import { consulta } from '../db.js';
import { soCoordenador } from '../autenticacao.js';
import { texto, inteiro } from '../validar.js';

const rotas = Router();

async function proximoNumeroProcesso() {
  const ano = new Date().getFullYear();
  const { rows } = await consulta(
    "SELECT COALESCE(MAX(numero_processo::bigint), $1) + 1 AS proximo FROM alunos WHERE numero_processo ~ '^[0-9]+$'",
    [Number(`${ano}000`)]
  );
  return String(rows[0].proximo);
}

rotas.get('/proximo-numero', async (_req, res) => {
  res.json({ proximo: await proximoNumeroProcesso() });
});

rotas.get('/', async (req, res) => {
  const turmaId = req.query.turma ? inteiro(req.query.turma, 'Turma') : null;
  const { rows } = await consulta(
    `SELECT a.id, a.numero_processo AS "numeroProcesso", a.nome, a.turma_id AS "turmaId",
            t.nome AS turma, t.curso, COALESCE(c.tipo, 'Técnico') AS "tipoCurso"
       FROM alunos a
       JOIN turmas t ON t.id = a.turma_id
       LEFT JOIN cursos c ON lower(trim(c.nome)) = lower(trim(t.curso))
      WHERE ($1::int IS NULL OR a.turma_id = $1)
      ORDER BY a.numero_processo::text, a.nome`,
    [turmaId]
  );
  res.json(rows);
});

rotas.post('/', soCoordenador, async (req, res) => {
  const nome = texto(req.body?.nome, 'Nome completo', { min: 3, max: 120 });
  const turmaId = inteiro(req.body?.turmaId, 'Turma');
  const numeroProcesso = await proximoNumeroProcesso();

  const { rows } = await consulta(
    'INSERT INTO alunos (numero_processo, nome, turma_id) VALUES ($1, $2, $3) RETURNING id, numero_processo AS "numeroProcesso"',
    [numeroProcesso, nome, turmaId]
  );
  res.status(201).json(rows[0]);
});

rotas.put('/:id', soCoordenador, async (req, res) => {
  const id = inteiro(req.params.id, 'Aluno');
  const numeroProcesso = texto(req.body?.numeroProcesso, 'N.º de processo', { max: 20, padrao: /^[0-9A-Za-z-]+$/ });
  const nome = texto(req.body?.nome, 'Nome completo', { min: 3, max: 120 });
  const turmaId = inteiro(req.body?.turmaId, 'Turma');

  const resultado = await consulta(
    'UPDATE alunos SET numero_processo = $1, nome = $2, turma_id = $3 WHERE id = $4',
    [numeroProcesso, nome, turmaId, id]
  );
  if (resultado.rowCount === 0) return res.status(404).json({ erro: 'Este aluno não existe.' });
  res.json({ id });
});

rotas.delete('/:id', soCoordenador, async (req, res) => {
  const id = inteiro(req.params.id, 'Aluno');
  try {
    const resultado = await consulta('DELETE FROM alunos WHERE id = $1', [id]);
    if (resultado.rowCount === 0) return res.status(404).json({ erro: 'Este aluno não existe.' });
    res.json({ ok: true });
  } catch (erro) {
    if (erro.code === '23503') {
      return res.status(409).json({ erro: 'Não é possível apagar este aluno porque já tem registos associados.' });
    }
    throw erro;
  }
});

export default rotas;
