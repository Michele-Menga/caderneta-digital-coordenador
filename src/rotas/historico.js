// Módulo 5 do MVP: histórico individual do aluno.
import { Router } from 'express';
import { consulta } from '../db.js';
import { inteiro } from '../validar.js';

const rotas = Router();

// GET /api/alunos/:id/historico
rotas.get('/:id/historico', async (req, res, next) => {
  try {
    const id = inteiro(req.params.id, 'Aluno');
    const aluno = await consulta(
      `SELECT a.id, a.numero_processo AS "numeroProcesso", a.nome, t.nome AS turma
         FROM alunos a
         JOIN turmas t ON t.id = a.turma_id
        WHERE a.id = $1`,
      [id]
    );
    if (aluno.rowCount === 0) {
      return res.status(404).json({ erro: 'Este aluno não existe.' });
    }

    const ocorrencias = await consulta(
      `SELECT o.id, to_char(o.data_hora, 'YYYY-MM-DD HH24:MI') AS "dataHora",
              o.local, o.descricao
         FROM ocorrencias o
         JOIN ocorrencia_alunos oa ON oa.ocorrencia_id = o.id
        WHERE oa.aluno_id = $1
        ORDER BY o.data_hora DESC`,
      [id]
    );
    const medidas = await consulta(
      `SELECT id, ocorrencia_id AS "ocorrenciaId", descricao,
              prazo::text AS prazo, estado
         FROM medidas
        WHERE aluno_id = $1
        ORDER BY id`,
      [id]
    );

    const lista = ocorrencias.rows.map((ocorrencia) => ({
      ...ocorrencia,
      medidas: medidas.rows.filter((medida) => medida.ocorrenciaId === ocorrencia.id),
    }));
    res.json({ ...aluno.rows[0], ocorrencias: lista });
  } catch (erro) {
    next(erro);
  }
});

export default rotas;
