// Módulo 2 do MVP: alunos de cada turma (com n.º sequencial, eliminação e curso).
import { Router } from 'express';
import { consulta, pool } from '../db.js';
import { soCoordenador } from '../autenticacao.js';
import { ErroValidacao, texto, inteiro } from '../validar.js';

const rotas = Router();

let estruturaOk = false;
async function garantirEstruturaAlunos() {
  if (estruturaOk) return;
  await consulta(`
    CREATE TABLE IF NOT EXISTS cursos (
      id SERIAL PRIMARY KEY,
      nome VARCHAR(80) NOT NULL CONSTRAINT curso_unico UNIQUE,
      tipo VARCHAR(15) NOT NULL CHECK (tipo IN ('PUNIV', 'Técnico'))
    );
    ALTER TABLE alunos
      ADD COLUMN IF NOT EXISTS bi VARCHAR(14),
      ADD COLUMN IF NOT EXISTS morada TEXT,
      ADD COLUMN IF NOT EXISTS contacto VARCHAR(30);
  `);
  estruturaOk = true;
}
const PADRAO_BI_ANGOLANO = /^\d{9}[A-Z]{2}\d{3}$/;
const MENSAGEM_REGISTO_EXTERNO_INDISPONIVEL =
  'Registo não encontrado na base externa; preencha manualmente.';

function validarBi(valor) {
  return texto(valor, 'BI', {
    max: 14,
    padrao: PADRAO_BI_ANGOLANO,
    ajuda: 'Use 9 dígitos, 2 letras maiúsculas e 3 dígitos (ex.: 123456789LA123).',
  });
}

function validarContacto(valor) {
  const contacto = texto(valor, 'Contacto', {
    max: 30,
    padrao: /^\+?[0-9][0-9\s().-]*$/,
    ajuda: 'Use um número de telefone válido.',
  });
  const digitos = contacto.replace(/\D/g, '');
  if (digitos.length < 7 || digitos.length > 15) {
    throw new ErroValidacao('O campo «Contacto» precisa de ter entre 7 e 15 dígitos.');
  }
  return contacto;
}

function respostaConsultaManual(res) {
  return res.json({
    encontrado: false,
    mensagem: MENSAGEM_REGISTO_EXTERNO_INDISPONIVEL,
  });
}

async function turmaInscritaNoAno(client, bi, turmaId, alunoId = null) {
  const { rows } = await client.query(
    `SELECT inscrita.nome
     FROM alunos a
     JOIN turmas inscrita ON inscrita.id = a.turma_id
     JOIN turmas destino
       ON destino.id = $2
      AND destino.ano_lectivo = inscrita.ano_lectivo
     WHERE a.bi = $1
       AND ($3::int IS NULL OR a.id <> $3)
     ORDER BY a.id
     LIMIT 1`,
    [bi, turmaId, alunoId]
  );
  return rows[0]?.nome;
}

async function proximoNumeroProcesso() {
  const ano = new Date().getFullYear();
  const { rows } = await consulta(
    "SELECT COALESCE(MAX(numero_processo::bigint), $1) + 1 AS proximo FROM alunos WHERE numero_processo ~ '^[0-9]+$'",
    [Number(`${ano}000`)]
  );
  return String(rows[0].proximo);
}

rotas.get('/proximo-numero', async (_req, res) => {
  res.json({ proximo: await proximoNumeroProcesso() });
});

rotas.get('/consultar-bi/:bi', async (req, res) => {
  const bi = validarBi(req.params.bi);
  const controlador = new AbortController();
  const timeout = setTimeout(() => controlador.abort(), 5000);

  try {
    const resposta = await fetch(
      `https://silac.gov.ao/api/gue/empresas/${encodeURIComponent(bi)}`,
      { signal: controlador.signal }
    );
    if (!resposta.ok) return respostaConsultaManual(res);

    const corpo = await resposta.json();
    const nomeRecebido = corpo?.data?.name || corpo?.data?.company_name;
    const nome = typeof nomeRecebido === 'string' ? nomeRecebido.trim() : '';
    if (!nome || corpo?.data?.status === 'not_found') return respostaConsultaManual(res);
    const moradaRecebida = corpo?.data?.morada
      || corpo?.data?.address
      || corpo?.data?.company_address;
    const morada = typeof moradaRecebida === 'string' ? moradaRecebida.trim() : '';
    return res.json({
      encontrado: true,
      nome,
      ...(morada ? { morada } : {}),
    });
  } catch {
    return respostaConsultaManual(res);
  } finally {
    clearTimeout(timeout);
  }
});

rotas.get('/', async (req, res) => {
  await garantirEstruturaAlunos();
  const turmaId = req.query.turma ? inteiro(req.query.turma, 'Turma') : null;
  const { rows } = await consulta(
    `SELECT a.id, a.numero_processo AS "numeroProcesso", a.nome, a.turma_id AS "turmaId",
            a.bi, a.morada, a.contacto, t.nome AS turma, t.curso,
            COALESCE(c.tipo, 'Técnico') AS "tipoCurso"
       FROM alunos a
       JOIN turmas t ON t.id = a.turma_id
       LEFT JOIN cursos c ON lower(trim(c.nome)) = lower(trim(t.curso))
      WHERE ($1::int IS NULL OR a.turma_id = $1)
      ORDER BY a.numero_processo::text, a.nome`,
    [turmaId]
  );
  res.json(rows);
});

rotas.post('/', soCoordenador, async (req, res) => {
  const nome = texto(req.body?.nome, 'Nome completo', { min: 3, max: 120 });
  const bi = validarBi(req.body?.bi);
  const morada = texto(req.body?.morada, 'Morada', { max: 250 });
  const contacto = validarContacto(req.body?.contacto);
  const turmaId = inteiro(req.body?.turmaId, 'Turma');
  const numeroProcesso = await proximoNumeroProcesso();
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query('SELECT pg_advisory_xact_lock(hashtext($1), 0)', [bi]);
    const turmaExistente = await turmaInscritaNoAno(client, bi, turmaId);
    if (turmaExistente) {
      await client.query('ROLLBACK');
      return res.status(409).json({
        erro: `Este aluno já está inscrito na turma ${turmaExistente}.`,
      });
    }

    const { rows } = await client.query(
      `INSERT INTO alunos (numero_processo, nome, bi, morada, contacto, turma_id)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, numero_processo AS "numeroProcesso", nome, bi, morada, contacto, turma_id AS "turmaId"`,
      [numeroProcesso, nome, bi, morada, contacto, turmaId]
    );
    await client.query('COMMIT');
    res.status(201).json(rows[0]);
  } catch (erro) {
    await client.query('ROLLBACK');
    throw erro;
  } finally {
    client.release();
  }
});

rotas.put('/:id', soCoordenador, async (req, res) => {
  const id = inteiro(req.params.id, 'Aluno');
  const numeroProcesso = texto(req.body?.numeroProcesso, 'N.º de processo', { max: 20, padrao: /^[0-9A-Za-z-]+$/ });
  const nome = texto(req.body?.nome, 'Nome completo', { min: 3, max: 120 });
  const bi = validarBi(req.body?.bi);
  const morada = texto(req.body?.morada, 'Morada', { max: 250 });
  const contacto = validarContacto(req.body?.contacto);
  const turmaId = inteiro(req.body?.turmaId, 'Turma');

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query('SELECT pg_advisory_xact_lock(hashtext($1), 0)', [bi]);
    const turmaExistente = await turmaInscritaNoAno(client, bi, turmaId, id);
    if (turmaExistente) {
      await client.query('ROLLBACK');
      return res.status(409).json({
        erro: `Este aluno já está inscrito na turma ${turmaExistente}.`,
      });
    }

    const resultado = await client.query(
      `UPDATE alunos
       SET numero_processo = $1, nome = $2, bi = $3, morada = $4, contacto = $5, turma_id = $6
       WHERE id = $7
       RETURNING id, numero_processo AS "numeroProcesso", nome, bi, morada, contacto, turma_id AS "turmaId"`,
      [numeroProcesso, nome, bi, morada, contacto, turmaId, id]
    );
    if (resultado.rowCount === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ erro: 'Este aluno não existe.' });
    }
    await client.query('COMMIT');
    res.json(resultado.rows[0]);
  } catch (erro) {
    await client.query('ROLLBACK');
    throw erro;
  } finally {
    client.release();
  }
});

rotas.delete('/:id', soCoordenador, async (req, res) => {
  const id = inteiro(req.params.id, 'Aluno');
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const aluno = await client.query('SELECT id FROM alunos WHERE id = $1 FOR UPDATE', [id]);
    if (aluno.rowCount === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ erro: 'Este aluno não existe.' });
    }

    await client.query('DELETE FROM ocorrencia_alunos WHERE aluno_id = $1', [id]);
    await client.query('DELETE FROM alunos WHERE id = $1', [id]);
    await client.query('COMMIT');
    res.json({ ok: true, mensagem: 'Aluno eliminado com sucesso.' });
  } catch (erro) {
    await client.query('ROLLBACK');
    if (erro.code === '23503') {
      return res.status(409).json({
        erro: 'Não é possível eliminar este aluno porque ainda existem registos associados.',
      });
    }
    throw erro;
  } finally {
    client.release();
  }
});

export default rotas;
