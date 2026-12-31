
import { Router } from 'express';
import { pool, consulta } from '../db.js';
import { soCoordenador } from '../autenticacao.js';
import { inteiro, texto, textoOpcional } from '../validar.js';

const rotas = Router();

function validarDadosEncarregado(dados) {
  return {
    nome: texto(dados?.nome, 'Nome', { max: 120 }),
    parentesco: textoOpcional(dados?.parentesco, 'Parentesco', { max: 40 }),
    telefone: textoOpcional(dados?.telefone, 'Telefone', { max: 30 }),
    email: textoOpcional(dados?.email, 'E-mail', {
      max: 150,
      padrao: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      ajuda: 'Introduza um e-mail válido.',
    }),
  };
}

// Lista os encarregados associados a um aluno.
rotas.get('/alunos/:id/encarregados', async (req, res, next) => {
  try {
    const alunoId = inteiro(req.params.id, 'Aluno');

    const aluno = await consulta(
      'SELECT id FROM alunos WHERE id = $1',
      [alunoId]
    );

    if (aluno.rowCount === 0) {
      return res.status(404).json({ erro: 'Este aluno não existe.' });
    }

    const { rows } = await consulta(
      `SELECT e.id, e.nome, e.parentesco, e.telefone, e.email
       FROM aluno_encarregados ae
       JOIN encarregados e ON e.id = ae.encarregado_id
       WHERE ae.aluno_id = $1
       ORDER BY e.nome`,
      [alunoId]
    );

    return res.json(rows);
  } catch (erro) {
    next(erro);
  }
});

// Regista um encarregado e associa-o ao aluno.
// Máximo de três encarregados por aluno.
rotas.post('/alunos/:id/encarregados', soCoordenador, async (req, res, next) => {
  let cliente;
  let transacaoIniciada = false;

  try {
    const alunoId = inteiro(req.params.id, 'Aluno');
    const dados = validarDadosEncarregado(req.body);

    cliente = await pool.connect();
    await cliente.query('BEGIN');
    transacaoIniciada = true;

    // Serializa os registos feitos para o mesmo aluno.
    const aluno = await cliente.query(
      'SELECT id FROM alunos WHERE id = $1 FOR UPDATE',
      [alunoId]
    );

    if (aluno.rowCount === 0) {
      await cliente.query('ROLLBACK');
      transacaoIniciada = false;
      return res.status(404).json({ erro: 'Este aluno não existe.' });
    }

    const total = await cliente.query(
      `SELECT COUNT(*)::int AS total
       FROM aluno_encarregados
       WHERE aluno_id = $1`,
      [alunoId]
    );

    if (total.rows[0].total >= 3) {
      await cliente.query('ROLLBACK');
      transacaoIniciada = false;

      return res.status(409).json({
        erro: 'Este aluno já tem o limite máximo de 3 encarregados.',
      });
    }

    const encarregado = await cliente.query(
      `INSERT INTO encarregados (nome, parentesco, telefone, email)
       VALUES ($1, $2, $3, $4)
       RETURNING id, nome, parentesco, telefone, email`,
      [dados.nome, dados.parentesco, dados.telefone, dados.email]
    );

    const encarregadoId = encarregado.rows[0].id;

    await cliente.query(
      `INSERT INTO aluno_encarregados (aluno_id, encarregado_id)
       VALUES ($1, $2)`,
      [alunoId, encarregadoId]
    );

    await cliente.query('COMMIT');
    transacaoIniciada = false;

    return res.status(201).json({
      mensagem: 'Encarregado registado e associado ao aluno.',
      encarregado: encarregado.rows[0],
    });
  } catch (erro) {
    if (transacaoIniciada && cliente) {
      await cliente.query('ROLLBACK');
    }

    next(erro);
  } finally {
    cliente?.release();
  }
});

// Edita os dados centrais do encarregado.
// A alteração reflecte-se em todos os alunos associados.
rotas.put(
  '/alunos/:id/encarregados/:encarregadoId',
  soCoordenador,
  async (req, res, next) => {
    try {
      const alunoId = inteiro(req.params.id, 'Aluno');
      const encarregadoId = inteiro(req.params.encarregadoId, 'Encarregado');
      const dados = validarDadosEncarregado(req.body);

      const associacao = await consulta(
        `SELECT 1
         FROM aluno_encarregados
         WHERE aluno_id = $1 AND encarregado_id = $2`,
        [alunoId, encarregadoId]
      );

      if (associacao.rowCount === 0) {
        return res.status(404).json({
          erro: 'Este encarregado não está associado a este aluno.',
        });
      }

      const resultado = await consulta(
        `UPDATE encarregados
         SET nome = $1,
             parentesco = $2,
             telefone = $3,
             email = $4
         WHERE id = $5
         RETURNING id, nome, parentesco, telefone, email`,
        [
          dados.nome,
          dados.parentesco,
          dados.telefone,
          dados.email,
          encarregadoId,
        ]
      );

      if (resultado.rowCount === 0) {
        return res.status(404).json({
          erro: 'Este encarregado não existe.',
        });
      }

      return res.json({
        mensagem: 'Dados do encarregado actualizados com sucesso.',
        encarregado: resultado.rows[0],
      });
    } catch (erro) {
      next(erro);
    }
  }
);

// Consulta o histórico de contactos de um aluno.
rotas.get('/alunos/:id/contactos', async (req, res, next) => {
  try {
    const alunoId = inteiro(req.params.id, 'Aluno');

    const aluno = await consulta(
      `SELECT a.id, a.numero_processo AS "numeroProcesso",
              a.nome, t.nome AS turma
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
              c.meio, c.assunto, c.notas,
              e.id AS "encarregadoId", e.nome AS "encarregadoNome",
              e.parentesco, u.nome AS "registadoPor"
       FROM contactos c
       JOIN encarregados e ON e.id = c.encarregado_id
       JOIN utilizadores u ON u.id = c.registado_por
       WHERE c.aluno_id = $1
       ORDER BY c.data_hora DESC, c.id DESC`,
      [alunoId]
    );

    return res.json({
      ...aluno.rows[0],
      contactos: contactos.rows,
    });
  } catch (erro) {
    next(erro);
  }
});

// Consulta o histórico de contactos de um encarregado.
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
      return res.status(404).json({
        erro: 'Este encarregado não existe.',
      });
    }

    const contactos = await consulta(
      `SELECT c.id,
              to_char(c.data_hora, 'YYYY-MM-DD HH24:MI') AS "dataHora",
              c.meio, c.assunto, c.notas,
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

    return res.json({
      ...encarregado.rows[0],
      contactos: contactos.rows,
    });
  } catch (erro) {
    next(erro);
  }
});

export default rotas;
