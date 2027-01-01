import test from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/index.js';
import { pool } from '../src/db.js';

let servidor;
let baseUrl;
let ocorrenciaId;

async function entrar(email, palavraPasse) {
  const resposta = await fetch(`${baseUrl}/api/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Connection: 'close' },
    body: JSON.stringify({ email, palavraPasse }),
  });
  assert.equal(resposta.status, 200);
  return resposta.headers.get('set-cookie').split(';', 1)[0];
}

test.before(async () => {
  await new Promise((resolve) => {
    servidor = app.listen(0, '127.0.0.1', () => {
      baseUrl = `http://127.0.0.1:${servidor.address().port}`;
      resolve();
    });
  });

  const resultado = await pool.query(
    `INSERT INTO ocorrencias (data_hora, local, descricao, registada_por)
     VALUES ('2026-06-15 10:00:00', $1, $2, (SELECT id FROM utilizadores WHERE email = $3))
     RETURNING id`,
    ['Teste de indicadores', 'Ocorrência criada pelo teste de indicadores', 'coordenador@caderneta.test']
  );
  assert.equal(resultado.rowCount, 1);
  ocorrenciaId = resultado.rows[0].id;
});

test.after(async () => {
  try {
    if (ocorrenciaId) await pool.query('DELETE FROM ocorrencias WHERE id = $1', [ocorrenciaId]);
  } finally {
    if (servidor) {
      await new Promise((resolve) => {
        servidor.close(resolve);
        servidor.closeAllConnections();
      });
    }
    await pool.end();
  }
});

test('resumo/indicadores: rejeita acesso sem sessão activa', async () => {
  const res = await fetch(`${baseUrl}/api/resumo/indicadores?de=2026-01-01&ate=2026-12-31`);
  assert.equal(res.status, 401);
});

test('resumo/indicadores: devolve indicadores agregados num período válido', async () => {
  const cookie = await entrar('coordenador@caderneta.test', 'Coordenador#2026');
  const res = await fetch(`${baseUrl}/api/resumo/indicadores?de=2026-01-01&ate=2026-12-31`, {
    headers: { Cookie: cookie },
  });
  assert.equal(res.status, 200);
  const corpo = await res.json();

  assert.deepEqual(corpo.periodo, { de: '2026-01-01', ate: '2026-12-31' });
  assert.equal(typeof corpo.ocorrencias.total, 'number');
  assert.ok(corpo.ocorrencias.total >= 1);
  assert.equal(typeof corpo.ocorrencias.pendentes, 'number');
  assert.equal(typeof corpo.ocorrencias.resolvidas, 'number');
  assert.equal(typeof corpo.ocorrencias.alunosEnvolvidos, 'number');
  assert.ok(Array.isArray(corpo.porTurno));
  assert.equal(typeof corpo.medidas.total, 'number');
  assert.equal(typeof corpo.medidas.pendentes, 'number');
  assert.equal(typeof corpo.medidas.cumpridas, 'number');
  assert.equal(typeof corpo.medidas.naoCumpridas, 'number');
});

test('resumo/indicadores: devolve zeros num período sem ocorrências', async () => {
  const cookie = await entrar('coordenador@caderneta.test', 'Coordenador#2026');
  const res = await fetch(`${baseUrl}/api/resumo/indicadores?de=2029-01-01&ate=2029-12-31`, {
    headers: { Cookie: cookie },
  });
  assert.equal(res.status, 200);
  const corpo = await res.json();

  assert.deepEqual(corpo.ocorrencias, {
    total: 0,
    pendentes: 0,
    resolvidas: 0,
    alunosEnvolvidos: 0,
  });
  assert.deepEqual(corpo.medidas, {
    total: 0,
    pendentes: 0,
    cumpridas: 0,
    naoCumpridas: 0,
  });
});

test('resumo/indicadores: valida datas em falta, intervalo invertido e data anterior às turmas', async () => {
  const cookie = await entrar('coordenador@caderneta.test', 'Coordenador#2026');

  const semParams = await fetch(`${baseUrl}/api/resumo/indicadores`, {
    headers: { Cookie: cookie },
  });
  assert.equal(semParams.status, 400);

  const invertido = await fetch(`${baseUrl}/api/resumo/indicadores?de=2026-12-31&ate=2026-01-01`, {
    headers: { Cookie: cookie },
  });
  assert.equal(invertido.status, 400);

  const antigo = await fetch(`${baseUrl}/api/resumo/indicadores?de=2020-01-01&ate=2026-12-31`, {
    headers: { Cookie: cookie },
  });
  assert.equal(antigo.status, 400);
});
