// Pedido P1: número de ocorrências por turma num período (issue #14, cenário 3).
import { Router } from 'express';
import { consulta } from '../db.js';
import { texto, ErroValidacao } from '../validar.js';

const rotas = Router();
const DATA = { padrao: /^\d{4}-\d{2}-\d{2}$/, ajuda: 'Escolha a data no calendário.' };

async function obterDataMinimaTurmas() {
  const { rows } = await consulta(
    `SELECT MIN(SUBSTRING(ano_lectivo FROM 1 FOR 4)) AS ano_min FROM turmas`
  );
  const ano = rows[0]?.ano_min;
  return ano ? `${ano}-01-01` : null;
}

// GET /api/resumo/limites -> devolve a data mínima permitida
rotas.get('/limites', async (_req, res) => {
  const dataMinima = await obterDataMinimaTurmas();
  res.json({ dataMinima });
});

// GET /api/resumo?de=AAAA-MM-DD&ate=AAAA-MM-DD
rotas.get('/', async (req, res) => {
  const de = texto(req.query.de, 'De', DATA);
  const ate = texto(req.query.ate, 'Até', DATA);
  if (ate < de) throw new ErroValidacao('A data «Até» tem de ser igual ou posterior à data «De».');

  const dataMinima = await obterDataMinimaTurmas();
  if (dataMinima && de < dataMinima) {
    throw new ErroValidacao(`A data «De» não pode ser anterior à criação da turma mais antiga (${dataMinima}).`);
  }

  // As turmas sem ocorrências aparecem com 0 graças aos LEFT JOIN.
  const { rows } = await consulta(
    `SELECT t.id, t.nome, t.ano_lectivo AS "anoLectivo",
            count(DISTINCT o.id)::int AS ocorrencias,
            count(DISTINCT oa.aluno_id)::int AS alunos
     FROM turmas t
     LEFT JOIN alunos a ON a.turma_id = t.id
     LEFT JOIN (ocorrencia_alunos oa
       JOIN ocorrencias o ON o.id = oa.ocorrencia_id
         AND o.data_hora >= $1::date AND o.data_hora < $2::date + 1)
       ON oa.aluno_id = a.id
     GROUP BY t.id
     ORDER BY ocorrencias DESC, t.nome`,
    [de, ate]
  );
  res.json(rows);
});


// GET /api/resumo/indicadores?de=AAAA-MM-DD&ate=AAAA-MM-DD
rotas.get('/indicadores', async (req, res) => {
  const de = texto(req.query.de, 'De', DATA);
  const ate = texto(req.query.ate, 'Até', DATA);
  if (ate < de) {
    throw new ErroValidacao('A data «Até» tem de ser igual ou posterior à data «De».');
  }

  const dataMinima = await obterDataMinimaTurmas();
  if (dataMinima && de < dataMinima) {
    throw new ErroValidacao(`A data «De» não pode ser anterior à criação da turma mais antiga (${dataMinima}).`);
  }

  const [totaisRes, porTurnoRes, medidasRes] = await Promise.all([
    consulta(
      `SELECT
         count(DISTINCT o.id)::int AS total,
         count(DISTINCT o.id) FILTER (WHERE o.estado = 'pendente')::int AS pendentes,
         count(DISTINCT o.id) FILTER (WHERE o.estado = 'resolvida')::int AS resolvidas,
         count(DISTINCT oa.aluno_id)::int AS "alunosEnvolvidos"
       FROM ocorrencias o
       LEFT JOIN ocorrencia_alunos oa ON oa.ocorrencia_id = o.id
       WHERE o.data_hora >= $1::date AND o.data_hora < $2::date + 1`,
      [de, ate]
    ),
    consulta(
      `SELECT t.turno, count(DISTINCT o.id)::int AS ocorrencias
       FROM turmas t
       LEFT JOIN alunos a ON a.turma_id = t.id
       LEFT JOIN (ocorrencia_alunos oa
         JOIN ocorrencias o ON o.id = oa.ocorrencia_id
           AND o.data_hora >= $1::date AND o.data_hora < $2::date + 1)
         ON oa.aluno_id = a.id
       GROUP BY t.turno
       ORDER BY ocorrencias DESC, t.turno`,
      [de, ate]
    ),
    consulta(
      `SELECT
         count(m.id)::int AS total,
         count(m.id) FILTER (WHERE m.estado = 'pendente')::int AS pendentes,
         count(m.id) FILTER (WHERE m.estado = 'cumprida')::int AS cumpridas,
         count(m.id) FILTER (WHERE m.estado = 'nao_cumprida')::int AS "naoCumpridas"
       FROM medidas m
       JOIN ocorrencias o ON o.id = m.ocorrencia_id
       WHERE o.data_hora >= $1::date AND o.data_hora < $2::date + 1`,
      [de, ate]
    ),
  ]);

  res.json({
    periodo: { de, ate },
    ocorrencias: totaisRes.rows[0],
    porTurno: porTurnoRes.rows,
    medidas: medidasRes.rows[0],
  });
});

export default rotas;
