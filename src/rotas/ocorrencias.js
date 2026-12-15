// Módulo 3 do MVP: ocorrências com vários alunos, validações completas, edição, estado e eliminação.
import { Router } from 'express';
import { pool, consulta } from '../db.js';
import { soCoordenador } from '../autenticacao.js';
import { texto, inteiro, opcao, ErroValidacao } from '../validar.js';

const rotas = Router();
const ESTADOS_OCORRENCIA = ['pendente', 'resolvida'];

let colunaEstadoGarantida = false;
async function garantirColunaEstadoOcorrencia() {
  if (colunaEstadoGarantida) return;
  await consulta(`
    ALTER TABLE ocorrencias
      ADD COLUMN IF NOT EXISTS estado VARCHAR(15) NOT NULL DEFAULT 'pendente';
  `);
  colunaEstadoGarantida = true;
}

// Angola está em UTC+1 todo o ano. Devolve a data e hora actual de Luanda no formato AAAA-MM-DDTHH:MM.
function agoraEmLuanda() {
  return new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 16);
}

// Valida formato, existência real no calendário, limite futuro (RN05) e ano mínimo razoável.
function validarDataHoraOcorrencia(valor) {
  const dataHora = texto(valor, 'Data e hora', {
    padrao: /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/,
    ajuda: 'Indique uma data válida (dd/mm/aaaa) e uma hora válida (hh:mm).',
  });

  const [parteData, parteHora] = dataHora.split('T');
  const [ano, mes, dia] = parteData.split('-').map(Number);
  const [hora, minuto] = parteHora.split(':').map(Number);

  const dataVerificada = new Date(Date.UTC(ano, mes - 1, dia, hora, minuto));
  const dataValida =
    dataVerificada.getUTCFullYear() === ano &&
    dataVerificada.getUTCMonth() === mes - 1 &&
    dataVerificada.getUTCDate() === dia &&
    dataVerificada.getUTCHours() === hora &&
    dataVerificada.getUTCMinutes() === minuto;

  if (!dataValida) {
    throw new ErroValidacao('A data ou hora indicada não existe no calendário.');
  }

  const agora = agoraEmLuanda();
  if (dataHora > agora) {
    throw new ErroValidacao('A data e hora não pode ser futura (RN05).');
  }

  const anoAtual = Number(agora.slice(0, 4));
  if (ano < anoAtual - 1) {
    throw new ErroValidacao(`O ano da ocorrência (${ano}) é demasiado antigo. Verifique a data.`);
  }

  return dataHora;
}

function validarCorpoOcorrencia(corpo = {}) {
  const dataHora = validarDataHoraOcorrencia(corpo.dataHora);
  const local = texto(corpo.local, 'Local', {
    min: 3,
    max: 100,
    padrao: /[A-Za-zÀ-ÿ0-9]/,
    ajuda: 'Indique um local válido (ex.: Pátio, Sala 12, Cantina).',
  });
  const descricao = texto(corpo.descricao, 'Descrição', {
    min: 20,
    max: 4000,
    padrao: /[A-Za-zÀ-ÿ0-9]/,
    ajuda: 'A descrição deve conter texto legível com pelo menos 20 caracteres.',
  });
  const estado = corpo.estado
    ? opcao(corpo.estado, 'Estado', ESTADOS_OCORRENCIA)
    : 'pendente';

  if (!Array.isArray(corpo.alunos) || corpo.alunos.length === 0) {
    throw new ErroValidacao('Escolha pelo menos um aluno envolvido (RN01).');
  }
  if (corpo.alunos.length > 50) {
    throw new ErroValidacao('Não é possível associar mais de 50 alunos a uma única ocorrência.');
  }

  // new Set remove repetidos: o mesmo aluno não entra duas vezes (RN07).
  const alunos = [...new Set(corpo.alunos.map((a) => inteiro(a, 'Alunos envolvidos')))];

  return { dataHora, local, descricao, estado, alunos };
}

// GET /api/ocorrencias: lista, a mais recente primeiro
rotas.get('/', async (_req, res, next) => {
  try {
    await garantirColunaEstadoOcorrencia();
    const { rows } = await consulta(
      `SELECT o.id,
              to_char(o.data_hora, 'DD/MM/YYYY HH24:MI') AS "dataHora",
              to_char(o.data_hora, 'YYYY-MM-DD"T"HH24:MI') AS "dataHoraIso",
              o.local,
              o.descricao,
              o.estado,
              count(oa.aluno_id)::int AS "numAlunos",
              COALESCE(array_agg(oa.aluno_id) FILTER (WHERE oa.aluno_id IS NOT NULL), '{}') AS "alunosIds"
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
    await garantirColunaEstadoOcorrencia();
    const id = inteiro(req.params.id, 'Ocorrência');
    const { rows } = await consulta(
      `SELECT o.id,
              to_char(o.data_hora, 'DD/MM/YYYY HH24:MI') AS "dataHora",
              to_char(o.data_hora, 'YYYY-MM-DD"T"HH24:MI') AS "dataHoraIso",
              o.local,
              o.descricao,
              o.estado,
              u.nome AS "registadaPor"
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
    await garantirColunaEstadoOcorrencia();
    const { dataHora, local, descricao, estado, alunos } = validarCorpoOcorrencia(req.body);

    const cliente = await pool.connect();
    try {
      await cliente.query('BEGIN');

      const { rows: alunosValidos } = await cliente.query(
        'SELECT id FROM alunos WHERE id = ANY($1::int[])',
        [alunos]
      );
      if (alunosValidos.length !== alunos.length) {
        throw new ErroValidacao('Um ou mais alunos seleccionados não existem. Actualize a página e tente de novo.');
      }

      const { rows } = await cliente.query(
        'INSERT INTO ocorrencias (data_hora, local, descricao, registada_por, estado) VALUES ($1, $2, $3, $4, $5) RETURNING id',
        [dataHora, local, descricao, req.utilizador.id, estado]
      );
      const id = rows[0].id;

      await cliente.query(
        'INSERT INTO ocorrencia_alunos (ocorrencia_id, aluno_id) SELECT $1, unnest($2::int[])',
        [id, alunos]
      );

      await cliente.query('COMMIT');
      res.status(201).json({ id, mensagem: 'Ocorrência gravada com sucesso.' });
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

// PUT /api/ocorrencias/:id: editar ocorrência e alunos envolvidos (só coordenador)
rotas.put('/:id', soCoordenador, async (req, res, next) => {
  try {
    await garantirColunaEstadoOcorrencia();
    const id = inteiro(req.params.id, 'Ocorrência');
    const { dataHora, local, descricao, estado, alunos } = validarCorpoOcorrencia(req.body);

    const cliente = await pool.connect();
    try {
      await cliente.query('BEGIN');

      const { rows: alunosValidos } = await cliente.query(
        'SELECT id FROM alunos WHERE id = ANY($1::int[])',
        [alunos]
      );
      if (alunosValidos.length !== alunos.length) {
        throw new ErroValidacao('Um ou mais alunos seleccionados não existem. Actualize a página e tente de novo.');
      }

      const resultado = await cliente.query(
        `UPDATE ocorrencias
            SET data_hora = $1, local = $2, descricao = $3, estado = $4
          WHERE id = $5`,
        [dataHora, local, descricao, estado, id]
      );
      if (resultado.rowCount === 0) {
        await cliente.query('ROLLBACK');
        return res.status(404).json({ erro: 'Esta ocorrência não existe.' });
      }

      await cliente.query(
        'DELETE FROM ocorrencia_alunos WHERE ocorrencia_id = $1 AND NOT (aluno_id = ANY($2::int[]))',
        [id, alunos]
      );
      await cliente.query(
        `INSERT INTO ocorrencia_alunos (ocorrencia_id, aluno_id)
         SELECT $1, unnest($2::int[])
         ON CONFLICT (ocorrencia_id, aluno_id) DO NOTHING`,
        [id, alunos]
      );

      await cliente.query('COMMIT');
      res.json({ id, mensagem: 'Ocorrência alterada com sucesso.' });
    } catch (erro) {
      await cliente.query('ROLLBACK');
      if (erro.code === '23503') {
        return res.status(409).json({
          erro: 'Não é possível remover um aluno que já tenha medidas registadas nesta ocorrência.',
        });
      }
      throw erro;
    } finally {
      cliente.release();
    }
  } catch (erro) {
    next(erro);
  }
});

// PATCH /api/ocorrencias/:id/estado: alterar apenas o estado para pendente ou resolvida (só coordenador)
rotas.patch('/:id/estado', soCoordenador, async (req, res, next) => {
  try {
    await garantirColunaEstadoOcorrencia();
    const id = inteiro(req.params.id, 'Ocorrência');
    const estado = opcao(req.body?.estado, 'Estado', ESTADOS_OCORRENCIA);

    const resultado = await consulta(
      'UPDATE ocorrencias SET estado = $1 WHERE id = $2 RETURNING id, estado',
      [estado, id]
    );
    if (resultado.rowCount === 0) {
      return res.status(404).json({ erro: 'Esta ocorrência não existe.' });
    }
    res.json({ ...resultado.rows[0], mensagem: 'Estado da ocorrência alterado com sucesso.' });
  } catch (erro) {
    next(erro);
  }
});

// DELETE /api/ocorrencias/:id: apagar ocorrência (se não tiver medidas associadas) (só coordenador)
rotas.delete('/:id', soCoordenador, async (req, res, next) => {
  try {
    const id = inteiro(req.params.id, 'Ocorrência');

    const { rows: medidas } = await consulta(
      'SELECT count(*)::int AS total FROM medidas WHERE ocorrencia_id = $1',
      [id]
    );
    if (medidas[0].total > 0) {
      return res.status(409).json({
        erro: 'Não é possível apagar esta ocorrência porque já existem medidas aplicadas associadas. Apague primeiro as medidas.',
      });
    }

    const cliente = await pool.connect();
    try {
      await cliente.query('BEGIN');
      await cliente.query('DELETE FROM ocorrencia_alunos WHERE ocorrencia_id = $1', [id]);
      const resultado = await cliente.query('DELETE FROM ocorrencias WHERE id = $1', [id]);
      if (resultado.rowCount === 0) {
        await cliente.query('ROLLBACK');
        return res.status(404).json({ erro: 'Esta ocorrência não existe ou já foi apagada.' });
      }
      await cliente.query('COMMIT');
      res.json({ mensagem: 'Ocorrência apagada com sucesso.' });
    } catch (erro) {
      await cliente.query('ROLLBACK');
      if (erro.code === '23503') {
        return res.status(409).json({
          erro: 'Não é possível apagar esta ocorrência porque tem registos dependentes.',
        });
      }
      throw erro;
    } finally {
      cliente.release();
    }
  } catch (erro) {
    next(erro);
  }
});

export default rotas;
