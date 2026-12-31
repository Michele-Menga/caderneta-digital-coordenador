
import test from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/index.js';
import { pool } from '../src/db.js';

let servidor;
let baseUrl;
let alunoId;
let encarregadoId;
let contactoId;

async function entrar(email, palavraPasse) {
  const resposta = await fetch(`${baseUrl}/api/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Connection: 'close',
    },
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
    `SELECT a.id
     FROM alunos a
     LEFT JOIN aluno_encarregados ae ON ae.aluno_id = a.id
     GROUP BY a.id
     HAVING COUNT(ae.encarregado_id) < 3
     ORDER BY a.id
     LIMIT 1`
  );

  assert.equal(
    resultado.rowCount,
    1,
    'deve existir pelo menos um aluno com vaga para associar um encarregado'
  );

  alunoId = resultado.rows[0].id;
});

test.after(async () => {
  try {
    if (contactoId) {
      await pool.query(
        'DELETE FROM contactos WHERE id = $1',
        [contactoId]
      );
    }

    if (encarregadoId) {
      await pool.query(
        'DELETE FROM aluno_encarregados WHERE encarregado_id = $1',
        [encarregadoId]
      );

      await pool.query(
        'DELETE FROM encarregados WHERE id = $1',
        [encarregadoId]
      );
    }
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

test('encarregados: exige sessão activa', async () => {
  const resposta = await fetch(
    `${baseUrl}/api/alunos/${alunoId}/encarregados`,
    { headers: { Connection: 'close' } }
  );

  assert.equal(resposta.status, 401);
});

test('encarregados: coordenador regista e associa; direcção apenas consulta', async () => {
  const cookieCoord = await entrar(
    'coordenador@caderneta.test',
    'Coordenador#2026'
  );

  const cookieDireccao = await entrar(
    'direccao@caderneta.test',
    'Direccao#2026'
  );

  const url = `${baseUrl}/api/alunos/${alunoId}/encarregados`;

  const proibido = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: cookieDireccao,
      Connection: 'close',
    },
    body: JSON.stringify({ nome: 'Encarregado não autorizado' }),
  });

  assert.equal(proibido.status, 403);

  const semNome = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: cookieCoord,
      Connection: 'close',
    },
    body: JSON.stringify({ nome: '   ' }),
  });

  assert.equal(semNome.status, 400);
  assert.match((await semNome.json()).erro, /Nome/);

  const emailInvalido = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: cookieCoord,
      Connection: 'close',
    },
    body: JSON.stringify({
      nome: 'Encarregado Teste',
      email: 'email-invalido',
    }),
  });

  assert.equal(emailInvalido.status, 400);

  const alunoInexistente = await pool.query(
    'SELECT COALESCE(MAX(id), 0)::int + 1 AS id FROM alunos'
  );

  const respostaInexistente = await fetch(
    `${baseUrl}/api/alunos/${alunoInexistente.rows[0].id}/encarregados`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookieCoord,
        Connection: 'close',
      },
      body: JSON.stringify({ nome: 'Encarregado Teste' }),
    }
  );

  assert.equal(respostaInexistente.status, 404);

  const criada = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: cookieCoord,
      Connection: 'close',
    },
    body: JSON.stringify({
      nome: 'Encarregado Teste',
      parentesco: 'Pai',
      telefone: '923000000',
      email: 'encarregado.teste@example.com',
    }),
  });

  assert.equal(criada.status, 201, await criada.clone().text());

  const resultado = await criada.json();

  assert.equal(
    resultado.mensagem,
    'Encarregado registado e associado ao aluno.'
  );

  assert.ok(resultado.encarregado.id);

  encarregadoId = resultado.encarregado.id;

  assert.equal(resultado.encarregado.nome, 'Encarregado Teste');
  assert.equal(resultado.encarregado.parentesco, 'Pai');
  assert.equal(resultado.encarregado.telefone, '923000000');
  assert.equal(resultado.encarregado.email, 'encarregado.teste@example.com');

  const associacao = await pool.query(
    `SELECT 1
     FROM aluno_encarregados
     WHERE aluno_id = $1 AND encarregado_id = $2`,
    [alunoId, encarregadoId]
  );

  assert.equal(associacao.rowCount, 1);

  const listagem = await fetch(url, {
    headers: {
      Cookie: cookieDireccao,
      Connection: 'close',
    },
  });

  assert.equal(listagem.status, 200);

  const encarregados = await listagem.json();

  assert.ok(
    encarregados.some((encarregado) => encarregado.id === encarregadoId)
  );
});

test('encarregados: devolve 404 para aluno inexistente na consulta', async () => {
  const cookieCoord = await entrar(
    'coordenador@caderneta.test',
    'Coordenador#2026'
  );

  const resultado = await pool.query(
    'SELECT COALESCE(MAX(id), 0)::int + 1 AS id FROM alunos'
  );

  const resposta = await fetch(
    `${baseUrl}/api/alunos/${resultado.rows[0].id}/encarregados`,
    {
      headers: {
        Cookie: cookieCoord,
        Connection: 'close',
      },
    }
  );

  assert.equal(resposta.status, 404);
});

test('contactos: rejeita consulta de histórico por aluno e encarregado sem sessão activa', async () => {
  const resAluno = await fetch(
    `${baseUrl}/api/alunos/${alunoId}/contactos`,
    { headers: { Connection: 'close' } }
  );

  assert.equal(resAluno.status, 401);

  const resEncarregado = await fetch(
    `${baseUrl}/api/encarregados/1/contactos`,
    { headers: { Connection: 'close' } }
  );

  assert.equal(resEncarregado.status, 401);
});

test('contactos: valida dados, associação e integridade do registo', async () => {
  const cookieCoord = await entrar(
    'coordenador@caderneta.test',
    'Coordenador#2026'
  );

  const cookieDireccao = await entrar(
    'direccao@caderneta.test',
    'Direccao#2026'
  );

  const url = `${baseUrl}/api/alunos/${alunoId}/contactos`;

  const dadosValidos = {
    encarregadoId,
    dataHora: '2026-12-31T10:30',
    meio: 'telefone',
    assunto: 'Contacto de teste',
    notas: 'Teste de validação da issue 77',
  };

  // A Direcção apenas pode consultar.
  const proibido = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: cookieDireccao,
      Connection: 'close',
    },
    body: JSON.stringify(dadosValidos),
  });

  assert.equal(proibido.status, 403);

  // Rejeita data e hora inválidas.
  const dataInvalida = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: cookieCoord,
      Connection: 'close',
    },
    body: JSON.stringify({
      ...dadosValidos,
      dataHora: '2026-02-30T10:30',
    }),
  });

  assert.equal(dataInvalida.status, 400);

  // Rejeita meio de contacto não permitido.
  const meioInvalido = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: cookieCoord,
      Connection: 'close',
    },
    body: JSON.stringify({
      ...dadosValidos,
      meio: 'fax',
    }),
  });

  assert.equal(meioInvalido.status, 400);

  // Rejeita assunto vazio.
  const assuntoVazio = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: cookieCoord,
      Connection: 'close',
    },
    body: JSON.stringify({
      ...dadosValidos,
      assunto: '   ',
    }),
  });

  assert.equal(assuntoVazio.status, 400);

  // Rejeita encarregado não associado ao aluno.
  const associacaoInvalida = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: cookieCoord,
      Connection: 'close',
    },
    body: JSON.stringify({
      ...dadosValidos,
      encarregadoId: 99999999,
    }),
  });

  assert.equal(associacaoInvalida.status, 400);

  // Rejeita aluno inexistente.
  const alunoInexistente = await pool.query(
    'SELECT COALESCE(MAX(id), 0)::int + 1 AS id FROM alunos'
  );

  const respostaInexistente = await fetch(
    `${baseUrl}/api/alunos/${alunoInexistente.rows[0].id}/contactos`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookieCoord,
        Connection: 'close',
      },
      body: JSON.stringify(dadosValidos),
    }
  );

  assert.equal(respostaInexistente.status, 400);

  // Regista um contacto válido.
  const criada = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: cookieCoord,
      Connection: 'close',
    },
    body: JSON.stringify(dadosValidos),
  });

  assert.equal(criada.status, 201, await criada.clone().text());

  const resultado = await criada.json();

  assert.equal(
    resultado.mensagem,
    'Contacto registado com sucesso.'
  );

  assert.ok(resultado.contacto.id);

  contactoId = resultado.contacto.id;

  assert.equal(resultado.contacto.alunoId, alunoId);
  assert.equal(resultado.contacto.encarregadoId, encarregadoId);
  assert.equal(resultado.contacto.meio, 'telefone');
  assert.equal(resultado.contacto.assunto, 'Contacto de teste');

  // Confirma a integridade do registo na base de dados.
  const registo = await pool.query(
    `SELECT aluno_id, encarregado_id, registado_por, meio, assunto
     FROM contactos
     WHERE id = $1`,
    [contactoId]
  );

  assert.equal(registo.rowCount, 1);
  assert.equal(registo.rows[0].aluno_id, alunoId);
  assert.equal(registo.rows[0].encarregado_id, encarregadoId);
  assert.equal(registo.rows[0].meio, 'telefone');
  assert.equal(registo.rows[0].assunto, 'Contacto de teste');

  // Confirma que foi registado pelo coordenador autenticado.
  const utilizador = await pool.query(
    `SELECT id
     FROM utilizadores
     WHERE email = $1`,
    ['coordenador@caderneta.test']
  );

  assert.equal(registo.rows[0].registado_por, utilizador.rows[0].id);
});
