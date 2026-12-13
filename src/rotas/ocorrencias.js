// Módulo 3 do MVP: ocorrências com vários alunos.
import { Router } from 'express';
import { pool, consulta } from '../db.js';
import { soCoordenador } from '../autenticacao.js';
import { texto, inteiro, ErroValidacao } from '../validar.js';

const rotas = Router();

// Angola está em UTC+1 todo o ano. Devolve a data e hora actual de Luanda no formato AAAA-MM-DDTHH:MM,
// o mesmo do campo datetime-local do formulário, para comparar os dois como texto.
function agoraEmLuanda() {
  return new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 16);
}

// GET /api/ocorrencias: lista, a mais recente primeiro
rotas.get('/', async (req, res, next) => {
  try {
    const { rows } = await consulta(
      `SELECT o.id, to_char(o.data_hora, 'YYYY-MM-DD HH24:MI') AS "dataHora",
              o.local, count(oa.aluno_id)::int AS "numAlunos"
         FROM ocorrencias o
         LEFT JOIN ocorrencia_alunos oa ON oa.ocorrencia_id = o.id
        GROUP BY o.id
        ORDER BY o.data_hora DESC`
    );
    res.json(rows);
  } catch (erro) {
    next(erro);
  }
});

// GET /api/ocorrencias/:id: detalhe, com os alunos envolvidos
rotas.get('/:id', async (req, res, next) => {
  try {
    const id = inteiro(req.params.id, 'Ocorrência');
    const { rows } = await consulta(
      `SELECT o.id, to_char(o.data_hora, 'YYYY-MM-DD HH24:MI') AS "dataHora",
              o.local, o.descricao, u.nome AS "registadaPor"
         FROM ocorrencias o
         JOIN utilizadores u ON u.id = o.registada_por
        WHERE o.id = $1`,
      [id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ erro: 'Esta ocorrência não existe.' });
    }

    const alunos = await consulta(
      `SELECT a.id, a.numero_processo AS "numeroProcesso", a.nome, t.nome AS turma
         FROM ocorrencia_alunos oa
         JOIN alunos a ON a.id = oa.aluno_id
         JOIN turmas t ON t.id = a.turma_id
        WHERE oa.ocorrencia_id = $1
        ORDER BY a.nome`,
      [id]
    );

    res.json({ ...rows[0], alunos: alunos.rows });
  } catch (erro) {
    next(erro);
  }
});

// POST /api/ocorrencias: registar ocorrência com um ou mais alunos (só coordenador)
rotas.post('/', soCoordenador, async (req, res, next) => {
  try {
    const corpo = req.body ?? {};
    const dataHora = texto(corpo.dataHora, 'Data e hora', {
      padrao: /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/,
      ajuda: 'Escolha a data e a hora no calendário.',
    });
    if (dataHora > agoraEmLuanda()) {
      throw new ErroValidacao('A data e hora não pode ser futura (RN05).');
    }

    const local = texto(corpo.local, 'Local', { max: 100 });
    const descricao = texto(corpo.descricao, 'Descrição', { min: 20, max: 4000 });
    if (!Array.isArray(corpo.alunos) || corpo.alunos.length === 0) {
      throw new ErroValidacao('Escolha pelo menos um aluno envolvido (RN01).');
    }

    // new Set remove repetidos: o mesmo aluno não entra duas vezes (RN07).
    const alunos = [...new Set(corpo.alunos.map((a) => inteiro(a, 'Alunos envolvidos')))];

    const cliente = await pool.connect();
    try {
      await cliente.query('BEGIN');
      const { rows } = await cliente.query(
        'INSERT INTO ocorrencias (data_hora, local, descricao, registada_por) VALUES ($1, $2, $3, $4) RETURNING id',
        [dataHora, local, descricao, req.utilizador.id]
      );
      const id = rows[0].id;

      await cliente.query(
        'INSERT INTO ocorrencia_alunos (ocorrencia_id, aluno_id) SELECT $1, unnest($2::int[])',
        [id, alunos]
      );

      await cliente.query('COMMIT');
      res.status(201).json({ id });
    } catch (erro) {
      await cliente.query('ROLLBACK');
      throw erro;
    } finally {
      cliente.release();
    }
  } catch (erro) {
    next(erro);
  }
});

export default rotas;
