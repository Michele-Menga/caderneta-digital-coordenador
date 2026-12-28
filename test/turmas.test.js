import test from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import app from '../src/index.js';
import { pool } from '../src/db.js';

let servidor;
let baseUrl;

async function entrar(email, palavraPasse) {
  const res = await fetch(`${baseUrl}/api/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Connection: 'close' },
    body: JSON.stringify({ email, palavraPasse }),
  });
  assert.equal(res.status, 200);
  return res.headers.get('set-cookie').split(';', 1)[0];
}

test.before(async () => {
  await new Promise((resolve) => {
    servidor = app.listen(0, '127.0.0.1', () => {
      const { port } = servidor.address();
      baseUrl = `http://127.0.0.1:${port}`;
      resolve();
    });
  });
});

test.after(async () => {
  await new Promise((resolve) => {
    servidor.close(() => resolve());
    servidor.closeAllConnections();
  });
  await pool.end();
});

test('US02: coordenador regista, altera, valida classe e impede duplicado; direcção apenas consulta', async () => {
  const cookieCoord = await entrar('coordenador@caderneta.test', 'Coordenador#2026');
  const cookieDir = await entrar('direccao@caderneta.test', 'Direccao#2026');
  const nomeTurma = `Teste 13.ª T-${randomBytes(4).toString('hex')}`;

  // 1. Rejeitar classe inexistente (ex.: 14.ª -> 400)
  const classeInvalida = await fetch(`${baseUrl}/api/turmas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookieCoord, Connection: 'close' },
    body: JSON.stringify({
      nome: '14.ª A',
      curso: 'Informática',
      classe: '14.ª',
      turno: 'Manhã',
      ano_lectivo: '2026/2027',
    }),
  });
  assert.equal(classeInvalida.status, 400);

  // 2. Criar turma válida (até 13.ª para cursos técnicos)
  const criar = await fetch(`${baseUrl}/api/turmas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookieCoord, Connection: 'close' },
    body: JSON.stringify({
      nome: nomeTurma,
      curso: 'Informática',
      classe: '13.ª',
      turno: 'Noite',
      ano_lectivo: '2026/2027',
    }),
  });
  assert.equal(criar.status, 201);
  const turma = await criar.json();
  assert.equal(turma.classe, '13.ª');

  // 3. Impedir turma duplicada no mesmo ano lectivo (RN08 -> 409)
  const duplicada = await fetch(`${baseUrl}/api/turmas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookieCoord, Connection: 'close' },
    body: JSON.stringify({
      nome: nomeTurma,
      curso: 'Informática',
      classe: '13.ª',
      turno: 'Noite',
      ano_lectivo: '2026/2027',
    }),
  });
  assert.equal(duplicada.status, 409);

  // 4. Alterar turma existente
  const alterar = await fetch(`${baseUrl}/api/turmas/${turma.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Cookie: cookieCoord, Connection: 'close' },
    body: JSON.stringify({
      nome: nomeTurma,
      curso: 'Gestão de Sistemas Informáticos',
      classe: '13.ª',
      turno: 'Noite',
      ano_lectivo: '2026/2027',
    }),
  });
  assert.equal(alterar.status, 200);
  const alterada = await alterar.json();
  assert.equal(alterada.curso, 'Gestão de Sistemas Informáticos');

  // 5. Direcção pode listar (200) mas não pode criar (403)
  const listarDir = await fetch(`${baseUrl}/api/turmas`, {
  headers: { Cookie: cookieDir, Connection: 'close' },
  });
  assert.equal(listarDir.status, 200);

  const criarDir = await fetch(`${baseUrl}/api/turmas`, {
  method: 'POST',
  headers: {
  'Content-Type': 'application/json',
  Cookie: cookieDir,
  Connection: 'close',
  },
  body: JSON.stringify({
  nome: '10.ª X',
  curso: 'Contabilidade',
  classe: '10.ª',
  turno: 'Manhã',
  ano_lectivo: '2026/2027',
  }),
  });
  assert.equal(criarDir.status, 403);

  const alterarDir = await fetch(`${baseUrl}/api/turmas/${turma.id}`, {
  method: 'PUT',
  headers: {
  'Content-Type': 'application/json',
  Cookie: cookieDir,
  Connection: 'close',
  },
  body: JSON.stringify({
  nome: nomeTurma,
  curso: 'Informática',
  classe: '13.ª',
  turno: 'Noite',
  ano_lectivo: '2026/2027',
  }),
  });
  assert.equal(alterarDir.status, 403);

  const eliminarDir = await fetch(`${baseUrl}/api/turmas/${turma.id}`, {
  method: 'DELETE',
  headers: { Cookie: cookieDir, Connection: 'close' },
  });
  assert.equal(eliminarDir.status, 403);
});
