
import { Router } from 'express';
import { consulta } from '../db.js';
import { soCoordenador } from '../autenticacao.js';
import {
  texto,
  textoOpcional,
  inteiro,
  ErroValidacao
} from '../validar.js';

const rotas = Router();

rotas.get('/ocorrencias/:id/medidas', async (req, res) => {
  const id = inteiro(req.params.id, 'Ocorrência');

  const { rows } = await consulta(
    `SELECT
       m.id,
       m.aluno_id AS "alunoId",
       a.nome AS aluno,
       m.descricao,
       m.prazo::text AS prazo,
       m.estado
     FROM medidas m
     JOIN alunos a ON a.id = m.aluno_id
     WHERE m.ocorrencia_id = $1
     ORDER BY m.id`,
    [id]
  );

  res.json(rows);
});

rotas.post('/ocorrencias/:id/medidas', soCoordenador, async (req, res) => {
  const ocorrenciaId = inteiro(req.params.id, 'Ocorrência');
  const corpo = req.body ?? {};

  const alunoId = inteiro(corpo.alunoId, 'Aluno');

  const descricao = texto(corpo.descricao, 'Medida aplicada', {
    min: 5,
    max: 1000
  });

  const prazo = textoOpcional(corpo.prazo, 'Prazo', {
    padrao: /^\d{4}-\d{2}-\d{2}$/,
    ajuda: 'Escolha a data no calendário.'
  });

  if (prazo) {
    const [ano, mes, dia] = prazo.split('-').map(Number);
    const data = new Date(Date.UTC(ano, mes - 1, dia));

    if (
      data.getUTCFullYear() !== ano ||
      data.getUTCMonth() !== mes - 1 ||
      data.getUTCDate() !== dia
    ) {
      throw new ErroValidacao('Escolha uma data válida.');
    }
  }

  const envolvido = await consulta(
    `SELECT 1
     FROM ocorrencia_alunos
     WHERE ocorrencia_id = $1 AND aluno_id = $2`,
    [ocorrenciaId, alunoId]
  );

  if (envolvido.rowCount === 0) {
    throw new ErroValidacao(
      'Este aluno não está envolvido nesta ocorrência (RN02).'
    );
  }

  const { rows } = await consulta(
    `INSERT INTO medidas (
       ocorrencia_id,
       aluno_id,
       descricao,
       prazo
     )
     VALUES ($1, $2, $3, $4)
     RETURNING id`,
    [ocorrenciaId, alunoId, descricao, prazo]
  );

  res.status(201).json({ id: rows[0].id });
});

export default rotas;
