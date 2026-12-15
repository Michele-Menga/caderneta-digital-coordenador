// Módulo 4 do MVP: medidas aplicadas a cada aluno de uma ocorrência com validações e gestão completa.
import { Router } from 'express';
import { consulta } from '../db.js';
import { soCoordenador } from '../autenticacao.js';
import { texto, textoOpcional, inteiro, opcao, ErroValidacao } from '../validar.js';

const rotas = Router();
const ESTADOS_MEDIDA = ['pendente', 'cumprida', 'nao_cumprida'];

function validarPrazoMedida(prazoBruto) {
  const prazo = textoOpcional(prazoBruto, 'Prazo', {
    padrao: /^\d{4}-\d{2}-\d{2}$/,
    ajuda: 'Escolha uma data válida no calendário para o prazo.',
  });
  if (!prazo) return null;

  const [ano, mes, dia] = prazo.split('-').map(Number);
  const d = new Date(Date.UTC(ano, mes - 1, dia));
  const valida = d.getUTCFullYear() === ano && d.getUTCMonth() === mes - 1 && d.getUTCDate() === dia;
  if (!valida) {
    throw new ErroValidacao('A data do prazo indicada não existe no calendário.');
  }

  const hojeLuanda = new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 10);
  if (prazo < hojeLuanda) {
    throw new ErroValidacao('O prazo da medida não pode ser anterior à data de hoje.');
  }
  return prazo;
}

// GET /api/ocorrencias/:id/medidas
rotas.get('/ocorrencias/:id/medidas', async (req, res, next) => {
  try {
    const id = inteiro(req.params.id, 'Ocorrência');
    const { rows } = await consulta(
      `SELECT m.id,
              m.aluno_id AS "alunoId",
              a.nome AS aluno,
              a.numero_processo AS "numeroProcesso",
              m.descricao,
              m.prazo::text AS prazoIso,
              to_char(m.prazo, 'DD/MM/YYYY') AS prazo,
              m.estado
         FROM medidas m
         JOIN alunos a ON a.id = m.aluno_id
        WHERE m.ocorrencia_id = $1
        ORDER BY m.id`,
      [id]
    );
    res.json(rows);
  } catch (erro) {
    next(erro);
  }
});

// POST /api/ocorrencias/:id/medidas { alunoId, descricao, prazo } (só coordenador)
rotas.post('/ocorrencias/:id/medidas', soCoordenador, async (req, res, next) => {
  try {
    const ocorrenciaId = inteiro(req.params.id, 'Ocorrência');
    const corpo = req.body ?? {};
    const alunoId = inteiro(corpo.alunoId, 'Aluno');
    const descricao = texto(corpo.descricao, 'Medida aplicada', {
      min: 5,
      max: 1000,
      padrao: /[A-Za-zÀ-ÿ0-9]/,
      ajuda: 'A medida deve conter texto legível com pelo menos 5 caracteres.',
    });
    const prazo = validarPrazoMedida(corpo.prazo);

    const ocorrenciaExiste = await consulta('SELECT 1 FROM ocorrencias WHERE id = $1', [ocorrenciaId]);
    if (ocorrenciaExiste.rowCount === 0) {
      return res.status(404).json({ erro: 'Esta ocorrência não existe.' });
    }

    // RN02: o aluno tem de estar envolvido nesta ocorrência.
    const envolvido = await consulta(
      'SELECT 1 FROM ocorrencia_alunos WHERE ocorrencia_id = $1 AND aluno_id = $2',
      [ocorrenciaId, alunoId]
    );
    if (envolvido.rowCount === 0) {
      throw new ErroValidacao('Este aluno não está envolvido nesta ocorrência (RN02).');
    }

    const { rows } = await consulta(
      'INSERT INTO medidas (ocorrencia_id, aluno_id, descricao, prazo) VALUES ($1, $2, $3, $4) RETURNING id',
      [ocorrenciaId, alunoId, descricao, prazo]
    );
    res.status(201).json({ id: rows[0].id, mensagem: 'Medida gravada com sucesso.' });
  } catch (erro) {
    next(erro);
  }
});

// PUT /api/medidas/:id: editar medida aplicada (só coordenador)
rotas.put('/medidas/:id', soCoordenador, async (req, res, next) => {
  try {
    const id = inteiro(req.params.id, 'Medida');
    const corpo = req.body ?? {};
    const descricao = texto(corpo.descricao, 'Medida aplicada', {
      min: 5,
      max: 1000,
      padrao: /[A-Za-zÀ-ÿ0-9]/,
    });
    const prazo = textoOpcional(corpo.prazo, 'Prazo', {
      padrao: /^\d{4}-\d{2}-\d{2}$/,
      ajuda: 'Escolha uma data válida no calendário para o prazo.',
    });
    const estado = corpo.estado ? opcao(corpo.estado, 'Estado', ESTADOS_MEDIDA) : 'pendente';

    const resultado = await consulta(
      'UPDATE medidas SET descricao = $1, prazo = $2, estado = $3 WHERE id = $4 RETURNING id',
      [descricao, prazo, estado, id]
    );
    if (resultado.rowCount === 0) {
      return res.status(404).json({ erro: 'Esta medida não existe.' });
    }
    res.json({ id, mensagem: 'Medida alterada com sucesso.' });
  } catch (erro) {
    next(erro);
  }
});

// PATCH /api/medidas/:id/estado: alterar estado da medida (só coordenador)
rotas.patch('/medidas/:id/estado', soCoordenador, async (req, res, next) => {
  try {
    const id = inteiro(req.params.id, 'Medida');
    const estado = opcao(req.body?.estado, 'Estado', ESTADOS_MEDIDA);

    const resultado = await consulta(
      'UPDATE medidas SET estado = $1 WHERE id = $2 RETURNING id, estado',
      [estado, id]
    );
    if (resultado.rowCount === 0) {
      return res.status(404).json({ erro: 'Esta medida não existe.' });
    }
    res.json({ ...resultado.rows[0], mensagem: 'Estado da medida alterado com sucesso.' });
  } catch (erro) {
    next(erro);
  }
});

// DELETE /api/medidas/:id: apagar medida (só coordenador)
rotas.delete('/medidas/:id', soCoordenador, async (req, res, next) => {
  try {
    const id = inteiro(req.params.id, 'Medida');
    const resultado = await consulta('DELETE FROM medidas WHERE id = $1', [id]);
    if (resultado.rowCount === 0) {
      return res.status(404).json({ erro: 'Esta medida não existe ou já foi apagada.' });
    }
    res.json({ mensagem: 'Medida apagada com sucesso.' });
  } catch (erro) {
    next(erro);
  }
});

export default rotas;
