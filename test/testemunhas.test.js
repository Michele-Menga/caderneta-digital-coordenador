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
     VALUES (now(), $1, $2, (SELECT id FROM utilizadores WHERE email = $3))
     RETURNING id`,
    ['Teste de testemunhas', 'Ocorrência criada pelo teste de testemunhas', 'coordenador@caderneta.test']
  );
  assert.equal(resultado.rowCount, 1, 'a conta de teste deve existir para criar a ocorrência');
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

test('testemunhas: lista, valida campos, restringe escrita e associa registos à ocorrência', async () => {
  const cookieCoord = await entrar('coordenador@caderneta.test', 'Coordenador#2026');
  const cookieDireccao = await entrar('direccao@caderneta.test', 'Direccao#2026');
  const url = `${baseUrl}/api/ocorrencias/${ocorrenciaId}/testemunhas`;

  const semSessao = await fetch(url, { headers: { Connection: 'close' } });
  assert.equal(semSessao.status, 401);

  const vazia = await fetch(url, {
    headers: { Cookie: cookieDireccao, Connection: 'close' },
  });
  assert.equal(vazia.status, 200);
  assert.deepEqual(await vazia.json(), []);

  const proibida = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookieDireccao, Connection: 'close' },
    body: JSON.stringify({ nome: 'Testemunha não autorizada' }),
  });
  assert.equal(proibida.status, 403);

  const semNome = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookieCoord, Connection: 'close' },
    body: JSON.stringify({ nome: '   ' }),
  });
  assert.equal(semNome.status, 400);
  assert.equal((await semNome.json()).erro, 'Preencha o campo «Nome da testemunha».');

  const funcaoLonga = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookieCoord, Connection: 'close' },
    body: JSON.stringify({ nome: 'Testemunha', funcao: 'F'.repeat(61) }),
  });
  assert.equal(funcaoLonga.status, 400);

  const criada = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookieCoord, Connection: 'close' },
    body: JSON.stringify({ nome: 'Professor Exemplo' }),
  });
  assert.equal(criada.status, 201);
  const testemunha = await criada.json();
  assert.ok(testemunha.id);

  const listagemDireccao = await fetch(url, {
    headers: { Cookie: cookieDireccao, Connection: 'close' },
  });
  assert.equal(listagemDireccao.status, 200);
  assert.deepEqual(await listagemDireccao.json(), [
    { id: testemunha.id, nome: 'Professor Exemplo', funcao: null },
  ]);
});

test('testemunhas: devolve 404 para ocorrência inexistente', async () => {
  const cookieCoord = await entrar('coordenador@caderneta.test', 'Coordenador#2026');
  const { rows } = await pool.query(
    'SELECT COALESCE(MAX(id), 0)::int + 1 AS id FROM ocorrencias'
  );
  const idInexistente = rows[0].id;
  const url = `${baseUrl}/api/ocorrencias/${idInexistente}/testemunhas`;

  const obter = await fetch(url, {
    headers: { Cookie: cookieCoord, Connection: 'close' },
  });
  assert.equal(obter.status, 404);

  const criar = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookieCoord, Connection: 'close' },
    body: JSON.stringify({ nome: 'Testemunha' }),
  });
  assert.equal(criar.status, 404);
});
