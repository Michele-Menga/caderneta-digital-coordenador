// Módulo de encarregados e contactos (Issue #76): consultar histórico por aluno e encarregado.
import { Router } from 'express';
import { consulta } from '../db.js';
import { inteiro } from '../validar.js';

const rotas = Router();

// GET /api/alunos/:id/contactos
rotas.get('/alunos/:id/contactos', async (req, res, next) => {
  try {
    const alunoId = inteiro(req.params.id, 'Aluno');

    const aluno = await consulta(
      `SELECT a.id, a.numero_processo AS "numeroProcesso", a.nome, t.nome AS turma
         FROM alunos a
         JOIN turmas t ON t.id = a.turma_id
        WHERE a.id = $1`,
      [alunoId]
    );
    if (aluno.rowCount === 0) {
      return res.status(404).json({ erro: 'Este aluno não existe.' });
    }

    const contactos = await consulta(
      `SELECT c.id,
              to_char(c.data_hora, 'YYYY-MM-DD HH24:MI') AS "dataHora",
              c.meio,
              c.assunto,
              c.notas,
              e.id AS "encarregadoId",
              e.nome AS "encarregadoNome",
              e.parentesco,
              u.nome AS "registadoPor"
         FROM contactos c
         JOIN encarregados e ON e.id = c.encarregado_id
         JOIN utilizadores u ON u.id = c.registado_por
        WHERE c.aluno_id = $1
        ORDER BY c.data_hora DESC, c.id DESC`,
      [alunoId]
    );

    res.json({ ...aluno.rows[0], contactos: contactos.rows });
  } catch (erro) {
    next(erro);
  }
});

// GET /api/encarregados/:id/contactos
rotas.get('/encarregados/:id/contactos', async (req, res, next) => {
  try {
    const encarregadoId = inteiro(req.params.id, 'Encarregado');

    const encarregado = await consulta(
      `SELECT id, nome, parentesco, telefone, email
         FROM encarregados
        WHERE id = $1`,
      [encarregadoId]
    );
    if (encarregado.rowCount === 0) {
      return res.status(404).json({ erro: 'Este encarregado não existe.' });
    }

    const contactos = await consulta(
      `SELECT c.id,
              to_char(c.data_hora, 'YYYY-MM-DD HH24:MI') AS "dataHora",
              c.meio,
              c.assunto,
              c.notas,
              a.id AS "alunoId",
              a.numero_processo AS "numeroProcesso",
              a.nome AS "alunoNome",
              u.nome AS "registadoPor"
         FROM contactos c
         JOIN alunos a ON a.id = c.aluno_id
         JOIN utilizadores u ON u.id = c.registado_por
        WHERE c.encarregado_id = $1
        ORDER BY c.data_hora DESC, c.id DESC`,
      [encarregadoId]
    );

    res.json({ ...encarregado.rows[0], contactos: contactos.rows });
  } catch (erro) {
    next(erro);
  }
});

export default rotas;
