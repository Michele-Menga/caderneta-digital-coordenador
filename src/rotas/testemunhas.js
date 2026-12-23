// Módulo 6: testemunhas e intervenientes de uma ocorrência (issue #13).
import { Router } from 'express';
import { consulta } from '../db.js';
import { soCoordenador } from '../autenticacao.js';
import { texto, textoOpcional, inteiro } from '../validar.js';

const rotas = Router();

async function ocorrenciaExiste(id) {
  const resultado = await consulta('SELECT 1 FROM ocorrencias WHERE id = $1', [id]);
  return resultado.rowCount > 0;
}

// GET /api/ocorrencias/:id/testemunhas
rotas.get('/ocorrencias/:id/testemunhas', async (req, res, next) => {
  try {
    const id = inteiro(req.params.id, 'Ocorrência');
    if (!(await ocorrenciaExiste(id))) {
      return res.status(404).json({ erro: 'Esta ocorrência não existe.' });
    }

    const { rows } = await consulta(
      'SELECT id, nome, funcao FROM testemunhas WHERE ocorrencia_id = $1 ORDER BY id',
      [id]
    );
    res.json(rows);
  } catch (erro) {
    next(erro);
  }
});

// POST /api/ocorrencias/:id/testemunhas { nome, funcao } (só coordenador)
rotas.post('/ocorrencias/:id/testemunhas', soCoordenador, async (req, res, next) => {
  try {
    const id = inteiro(req.params.id, 'Ocorrência');
    const nome = texto(req.body?.nome, 'Nome da testemunha', { max: 120 });
    const funcao = textoOpcional(req.body?.funcao, 'Função', { max: 60 });
    if (!(await ocorrenciaExiste(id))) {
      return res.status(404).json({ erro: 'Esta ocorrência não existe.' });
    }

    const { rows } = await consulta(
      'INSERT INTO testemunhas (ocorrencia_id, nome, funcao) VALUES ($1, $2, $3) RETURNING id',
      [id, nome, funcao]
    );
    res.status(201).json({ id: rows[0].id });
  } catch (erro) {
    next(erro);
  }
});

export default rotas;
