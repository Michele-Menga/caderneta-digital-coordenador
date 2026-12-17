// Módulo 4 do MVP: medidas aplicadas a cada aluno de uma ocorrência.
import { Router } from 'express';
import { consulta } from '../db.js';
import { soCoordenador } from '../autenticacao.js';
import { texto, textoOpcional, inteiro, opcao, ErroValidacao } from '../validar.js';

const rotas = Router();
const ESTADOS = ['pendente', 'cumprida', 'nao_cumprida'];

// GET /api/ocorrencias/:id/medidas
rotas.get('/ocorrencias/:id/medidas', async (req, res) => {
  const id = inteiro(req.params.id, 'Ocorrência');
  const { rows } = await consulta(
    `SELECT m.id, m.aluno_id AS "alunoId", a.nome AS aluno, m.descricao,
            m.prazo::text AS prazo, m.estado
     FROM medidas m JOIN alunos a ON a.id = m.aluno_id
     WHERE m.ocorrencia_id = $1 ORDER BY m.id`,
    [id]
  );
  res.json(rows);
});

// POST /api/ocorrencias/:id/medidas { alunoId, descricao, prazo } (só coordenador)
rotas.post('/ocorrencias/:id/medidas', soCoordenador, async (req, res) => {
  const ocorrenciaId = inteiro(req.params.id, 'Ocorrência');
  const corpo = req.body ?? {};
  const alunoId = inteiro(corpo.alunoId, 'Aluno');
  const descricao = texto(corpo.descricao, 'Medida aplicada', { min: 5, max: 1000 });
  const prazo = textoOpcional(corpo.prazo, 'Prazo', {
    padrao: /^\d{4}-\d{2}-\d{2}$/,
    ajuda: 'Escolha a data no calendário.',
  });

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
  res.status(201).json({ id: rows[0].id });
});

// PATCH /api/medidas/:id { estado } (só coordenador) — issue #12, acompanhar o cumprimento
rotas.patch('/medidas/:id', soCoordenador, async (req, res) => {
  const id = inteiro(req.params.id, 'Medida');
  const estado = opcao(req.body?.estado, 'Estado', ESTADOS);
  const resultado = await consulta('UPDATE medidas SET estado = $1 WHERE id = $2', [estado, id]);
  if (resultado.rowCount === 0) {
    return res.status(404).json({ erro: 'Esta medida não existe.' });
  }
  res.json({ id, estado });
});

export default rotas;
