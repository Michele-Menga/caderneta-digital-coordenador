// Gestão de Cursos (Issue #45): listar, adicionar e eliminar (PUNIV ou Técnico).
import { Router } from 'express';
import { pool } from '../db.js';
import { soCoordenador } from '../autenticacao.js';
import { ErroValidacao, texto, inteiro } from '../validar.js';

export const rotasCursos = Router();

const TIPOS_VALIDOS = ['PUNIV', 'Técnico'];

export async function garantirTabelaCursos() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS cursos (
      id SERIAL PRIMARY KEY,
      nome VARCHAR(80) NOT NULL CONSTRAINT curso_unico UNIQUE,
      tipo VARCHAR(15) NOT NULL CHECK (tipo IN ('PUNIV', 'Técnico'))
    )
  `);
  await pool.query(`
    INSERT INTO cursos (nome, tipo)
    SELECT DISTINCT curso, 'Técnico'
      FROM turmas
     WHERE curso IS NOT NULL AND trim(curso) <> ''
    ON CONFLICT (nome) DO NOTHING
  `);
}

rotasCursos.get('/cursos', async (req, res, next) => {
  try {
    await garantirTabelaCursos();
    const tipo = req.query.tipo ? String(req.query.tipo).trim() : null;
    if (tipo && !TIPOS_VALIDOS.includes(tipo)) {
      throw new ErroValidacao('Tipo de curso inválido. Escolha PUNIV ou Técnico.');
    }
    const { rows } = await pool.query(
      `SELECT id, nome, tipo
         FROM cursos
        WHERE ($1::text IS NULL OR tipo = $1)
        ORDER BY tipo ASC, nome ASC`,
      [tipo]
    );
    res.json(rows);
  } catch (erro) {
    next(erro);
  }
});

rotasCursos.post('/cursos', soCoordenador, async (req, res, next) => {
  try {
    await garantirTabelaCursos();
    const nome = texto(req.body?.nome, 'Nome do curso', { min: 2, max: 80 });
    const tipo = texto(req.body?.tipo, 'Tipo de curso', { min: 5, max: 15 });
    if (!TIPOS_VALIDOS.includes(tipo)) {
      throw new ErroValidacao('Escolha um tipo válido: PUNIV ou Técnico.');
    }

    const { rows } = await pool.query(
      'INSERT INTO cursos (nome, tipo) VALUES ($1, $2) RETURNING id, nome, tipo',
      [nome, tipo]
    );
    res.status(201).json(rows[0]);
  } catch (erro) {
    next(erro);
  }
});

rotasCursos.delete('/cursos/:id', soCoordenador, async (req, res, next) => {
  try {
    await garantirTabelaCursos();
    const id = inteiro(req.params.id, 'Identificador do curso');

    const cursoRes = await pool.query('SELECT id, nome FROM cursos WHERE id = $1', [id]);
    if (cursoRes.rows.length === 0) {
      return res.status(404).json({ erro: 'Curso não encontrado.' });
    }

    const nomeCurso = cursoRes.rows[0].nome;
    const vincRes = await pool.query(
      'SELECT COUNT(*)::int AS total FROM turmas WHERE lower(trim(curso)) = lower(trim($1))',
      [nomeCurso]
    );
    if (vincRes.rows[0].total > 0) {
      return res.status(409).json({
        erro: 'Não é possível eliminar este curso porque existem turmas/alunos vinculados a ele.'
      });
    }

    await pool.query('DELETE FROM cursos WHERE id = $1', [id]);
    res.json({ ok: true });
  } catch (erro) {
    next(erro);
  }
});

export default rotasCursos;
