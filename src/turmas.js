import { Router } from 'express';
import { pool } from './db.js';
import { soCoordenador } from './autenticacao.js';
import { ErroValidacao, texto, inteiro } from './validar.js';
import { garantirTabelaCursos } from './rotas/cursos.js';

export const rotasTurmas = Router();

const TURNOS_VALIDOS = ['Manhã', 'Tarde', 'Noite'];
const CLASSES_VALIDAS = ['10.ª', '11.ª', '12.ª', '13.ª'];

function anoLectivoCorrente() {
  const ano = new Date().getFullYear();
  return `${ano}/${ano + 1}`;
}

async function validarTurma(corpo) {
  await garantirTabelaCursos();
  const nome = texto(corpo?.nome, 'Nome da turma', { min: 2, max: 30 });
  const curso = texto(corpo?.curso, 'Curso', { min: 2, max: 80 });
  const classe = texto(corpo?.classe, 'Classe', { min: 2, max: 20 });

  if (!CLASSES_VALIDAS.includes(classe)) {
    throw new ErroValidacao('Escolha uma classe válida: 10.ª, 11.ª, 12.ª ou 13.ª (até 12.ª para PUNIV e até 13.ª para cursos técnicos).');
  }

  const cursoDb = await pool.query('SELECT tipo FROM cursos WHERE lower(trim(nome)) = lower(trim($1))', [curso]);
  if (cursoDb.rows.length > 0 && cursoDb.rows[0].tipo === 'PUNIV' && classe === '13.ª') {
    throw new ErroValidacao('Cursos do tipo PUNIV só vão até à 12.ª classe.');
  }

  const turno = texto(corpo?.turno, 'Turno', { min: 4, max: 10 });
  if (!TURNOS_VALIDOS.includes(turno)) {
    throw new ErroValidacao('Escolha um turno válido: Manhã, Tarde ou Noite.');
  }

  const ano_lectivo = texto(corpo?.ano_lectivo, 'Ano lectivo', {
    min: 9,
    max: 9,
    padrao: /^\d{4}\/\d{4}$/,
    ajuda: 'Use o formato AAAA/AAAA (por exemplo, 2026/2027).',
  });

  const corrente = anoLectivoCorrente();
  if (ano_lectivo !== corrente) {
    throw new ErroValidacao(`Só é permitido registar ou alterar turmas para o ano lectivo corrente (${corrente}).`);
  }

  return { nome, curso, classe, turno, ano_lectivo };
}

rotasTurmas.get('/turmas', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, nome, curso, classe, turno, ano_lectivo
         FROM turmas
        ORDER BY ano_lectivo DESC, nome ASC`
    );
    res.json(rows);
  } catch (erro) {
    next(erro);
  }
});

rotasTurmas.post('/turmas', soCoordenador, async (req, res, next) => {
  try {
    const { nome, curso, classe, turno, ano_lectivo } = await validarTurma(req.body);
    const { rows } = await pool.query(
      `INSERT INTO turmas (nome, curso, classe, turno, ano_lectivo)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, nome, curso, classe, turno, ano_lectivo`,
      [nome, curso, classe, turno, ano_lectivo]
    );
    res.status(201).json(rows[0]);
  } catch (erro) {
    next(erro);
  }
});

rotasTurmas.put('/turmas/:id', soCoordenador, async (req, res, next) => {
  try {
    const id = inteiro(req.params.id, 'Identificador da turma');
    const { nome, curso, classe, turno, ano_lectivo } = await validarTurma(req.body);
    const { rows } = await pool.query(
      `UPDATE turmas
          SET nome = $1, curso = $2, classe = $3, turno = $4, ano_lectivo = $5
        WHERE id = $6
       RETURNING id, nome, curso, classe, turno, ano_lectivo`,
      [nome, curso, classe, turno, ano_lectivo, id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ erro: 'Turma não encontrada.' });
    }
    res.json(rows[0]);
  } catch (erro) {
    next(erro);
  }
});

rotasTurmas.delete('/turmas/:id', soCoordenador, async (req, res, next) => {
  try {
    const id = inteiro(req.params.id, 'Identificador da turma');
    const alunosRes = await pool.query('SELECT COUNT(*)::int AS total FROM alunos WHERE turma_id = $1', [id]);
    if (alunosRes.rows[0].total > 0) {
      return res.status(409).json({
        erro: 'Não é possível eliminar esta turma porque existem alunos associados a ela.'
      });
    }

    const resultado = await pool.query('DELETE FROM turmas WHERE id = $1', [id]);
    if (resultado.rowCount === 0) {
      return res.status(404).json({ erro: 'Turma não encontrada.' });
    }
    res.json({ ok: true });
  } catch (erro) {
    if (erro.code === '23503') {
      return res.status(409).json({
        erro: 'Não é possível eliminar esta turma porque existem alunos ou registos associados.'
      });
    }
    next(erro);
  }
});
