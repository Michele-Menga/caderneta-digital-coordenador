import test from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/index.js';

async function comServidor(fn) {
  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  const { port } = server.address();
  try {
    await fn(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

test('contactos: rejeita consulta de histórico por aluno e encarregado sem sessão activa', async () => {
  await comServidor(async (base) => {
    const resAluno = await fetch(`${base}/api/alunos/1/contactos`);
    assert.equal(resAluno.status, 401);

    const resEncarregado = await fetch(`${base}/api/encarregados/1/contactos`);
    assert.equal(resEncarregado.status, 401);
  });
});
