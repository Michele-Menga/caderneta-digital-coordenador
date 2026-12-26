import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { after, before, test } from 'node:test';
import express from 'express';
import cookieParser from 'cookie-parser';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import {
  criarRotasAutenticacao,
  exigirSessao,
  soCoordenador,
} from '../src/autenticacao.js';
import app from '../src/index.js';
import { ErroValidacao } from '../src/validar.js';

const palavraPasseTeste = '  Palavra-Passe-Teste-2026  ';
const segredoTesteOriginal = process.env.JWT_SEGREDO;
let hashTeste;

before(async () => {
  process.env.JWT_SEGREDO = randomBytes(32).toString('hex');
  hashTeste = await bcrypt.hash(palavraPasseTeste, 10);
});

after(() => {
  if (segredoTesteOriginal === undefined) {
    delete process.env.JWT_SEGREDO;
  } else {
    process.env.JWT_SEGREDO = segredoTesteOriginal;
  }
});

function utilizador(perfil = 'coordenador', activo = true) {
  return {
    id: 1,
    nome: 'Coordenadora Exemplo',
    email: 'coordenador@caderneta.test',
    perfil,
    activo,
    palavra_passe_hash: hashTeste,
  };
}

async function iniciarServidor(conta = utilizador(), onConsulta = () => {}) {
  const app = express();
  app.use(express.json());
  app.use(cookieParser());

  const consultar = async (sql, valores) => {
    onConsulta(sql, valores);
    if (!conta || !conta.activo || conta.email !== valores[0]) return { rows: [] };
    return { rows: [conta] };
  };

  app.use('/api', criarRotasAutenticacao(consultar));
  app.use('/api', exigirSessao);
  app.get('/api/alterar', soCoordenador, (req, res) => res.json({ ok: true }));
  app.use('/api', (req, res) => res.status(404).json({ erro: 'Não encontrado.' }));
  app.use((erro, req, res, next) => {
    if (erro instanceof ErroValidacao) return res.status(400).json({ erro: erro.message });
    return res.status(500).json({ erro: 'Erro interno.' });
  });

  const servidor = app.listen(0, '127.0.0.1');
  await new Promise((resolve, reject) => {
    servidor.once('listening', resolve);
    servidor.once('error', reject);
  });

  return {
    url: `http://127.0.0.1:${servidor.address().port}`,
    fechar: () => new Promise((resolve, reject) => {
      servidor.close((erro) => erro ? reject(erro) : resolve());
      servidor.closeAllConnections();
    }),
  };
}

async function pedidoLogin(url, email = 'coordenador@caderneta.test', password = palavraPasseTeste) {
  return fetch(`${url}/api/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Connection: 'close' },
    body: JSON.stringify({ email, palavraPasse: password }),
  });
}

test('login válido cria cookie HttpOnly e devolve apenas dados públicos', async () => {
  const servidor = await iniciarServidor();
  try {
    const resposta = await pedidoLogin(servidor.url);
    assert.equal(resposta.status, 200);
    assert.deepEqual(await resposta.json(), {
      id: 1,
      nome: 'Coordenadora Exemplo',
      perfil: 'coordenador',
    });

    const cookie = resposta.headers.get('set-cookie');
    assert.match(cookie, /HttpOnly/i);
    assert.match(cookie, /SameSite=Lax/i);
    assert.match(cookie, /Max-Age=28800/i);
    assert.equal(resposta.headers.get('cache-control'), 'no-store');
  } finally {
    await servidor.fechar();
  }
});

test('cookie recebe o atributo Secure em produção', async () => {
  const nodeEnvOriginal = process.env.NODE_ENV;
  process.env.NODE_ENV = 'production';
  const servidor = await iniciarServidor();
  try {
    const resposta = await pedidoLogin(servidor.url);
    assert.equal(resposta.status, 200);
    assert.match(resposta.headers.get('set-cookie'), /Secure/i);
  } finally {
    if (nodeEnvOriginal === undefined) {
      delete process.env.NODE_ENV;
    } else {
      process.env.NODE_ENV = nodeEnvOriginal;
    }
    await servidor.fechar();
  }
});

test('e-mail inexistente e palavra-passe incorrecta devolvem o mesmo erro', async () => {
  const servidor = await iniciarServidor();
  try {
    const respostaPalavraPasse = await pedidoLogin(servidor.url, undefined, 'errada');
    const respostaEmail = await pedidoLogin(servidor.url, 'inexistente@caderneta.test');

    assert.equal(respostaPalavraPasse.status, 401);
    assert.equal(respostaEmail.status, 401);
    assert.deepEqual(await respostaPalavraPasse.json(), await respostaEmail.json());
  } finally {
    await servidor.fechar();
  }
});

test('sessão dá acesso a /api/eu e logout invalida o cookie', async () => {
  const servidor = await iniciarServidor();
  try {
    const login = await pedidoLogin(servidor.url);
    const cookie = login.headers.get('set-cookie').split(';', 1)[0];
    const eu = await fetch(`${servidor.url}/api/eu`, {
      headers: { Cookie: cookie, Connection: 'close' },
    });
    assert.equal(eu.status, 200);
    assert.equal((await eu.json()).perfil, 'coordenador');

    const logout = await fetch(`${servidor.url}/api/logout`, {
      method: 'POST',
      headers: { Cookie: cookie, Connection: 'close' },
    });
    assert.equal(logout.status, 200);
    assert.match(logout.headers.get('set-cookie'), /Expires=Thu, 01 Jan 1970/i);

    const semSessao = await fetch(`${servidor.url}/api/eu`, {
      headers: { Connection: 'close' },
    });
    assert.equal(semSessao.status, 401);
  } finally {
    await servidor.fechar();
  }
});

test('direcção não pode usar uma rota reservada ao coordenador', async () => {
  const servidor = await iniciarServidor(utilizador('direccao'));
  try {
    const login = await pedidoLogin(servidor.url);
    const cookie = login.headers.get('set-cookie').split(';', 1)[0];
    const resposta = await fetch(`${servidor.url}/api/alterar`, {
      headers: { Cookie: cookie, Connection: 'close' },
    });
    assert.equal(resposta.status, 403);
    assert.deepEqual(await resposta.json(), {
      erro: 'O seu perfil só permite consultar. Peça ao coordenador para fazer esta alteração.',
    });
  } finally {
    await servidor.fechar();
  }
});

test('coordenador pode usar uma rota de alteração protegida por perfil', async () => {
  const servidor = await iniciarServidor();
  try {
    const login = await pedidoLogin(servidor.url);
    const cookie = login.headers.get('set-cookie').split(';', 1)[0];
    const resposta = await fetch(`${servidor.url}/api/alterar`, {
      headers: { Cookie: cookie, Connection: 'close' },
    });
    assert.equal(resposta.status, 200);
    assert.deepEqual(await resposta.json(), { ok: true });
  } finally {
    await servidor.fechar();
  }
});

test('conta inactiva não inicia sessão', async () => {
  const servidor = await iniciarServidor(utilizador('coordenador', false));
  try {
    const resposta = await pedidoLogin(servidor.url);
    assert.equal(resposta.status, 401);
    assert.equal((await resposta.json()).erro,
      'E-mail ou palavra-passe incorrectos. Verifique os dois campos e tente de novo.');
  } finally {
    await servidor.fechar();
  }
});

test('credenciais inválidas são rejeitadas antes da consulta à base de dados', async () => {
  let consultas = 0;
  const servidor = await iniciarServidor(utilizador(), () => { consultas += 1; });
  try {
    const resposta = await pedidoLogin(servidor.url, 'endereco-invalido');
    assert.equal(resposta.status, 400);
    assert.equal(consultas, 0);
  } finally {
    await servidor.fechar();
  }
});

test('páginas protegidas rejeitam acesso sem sessão activa', async () => {
  const servidor = app.listen(0, '127.0.0.1');
  await new Promise((resolve, reject) => {
    servidor.once('listening', resolve);
    servidor.once('error', reject);
  });

  try {
    const url = `http://127.0.0.1:${servidor.address().port}`;
    const semSessao = await fetch(`${url}/inicio.html`, {
      redirect: 'manual',
      headers: { Connection: 'close' },
    });
    assert.equal(semSessao.status, 302);
    assert.equal(semSessao.headers.get('location'), '/index.html');

    const token = jwt.sign(
      { id: 1, nome: 'Coordenadora Exemplo', perfil: 'coordenador' },
      process.env.JWT_SEGREDO,
      {
        algorithm: 'HS256',
        audience: 'caderneta-digital',
        issuer: 'caderneta-digital',
        expiresIn: '8h',
      }
    );
    const comSessao = await fetch(`${url}/inicio.html`, {
      headers: { Cookie: `sessao=${token}`, Connection: 'close' },
    });
    assert.equal(comSessao.status, 200);
  } finally {
    await new Promise((resolve, reject) => {
      servidor.close((erro) => erro ? reject(erro) : resolve());
    });
  }
});

test('segredo JWT ausente ou curto não assina sessões', async () => {
  const segredoOriginal = process.env.JWT_SEGREDO;
  const servidor = await iniciarServidor();
  try {
    for (const segredoInvalido of ['curto', undefined]) {
      if (segredoInvalido === undefined) {
        delete process.env.JWT_SEGREDO;
      } else {
        process.env.JWT_SEGREDO = segredoInvalido;
      }
      const resposta = await pedidoLogin(servidor.url);
      assert.equal(resposta.status, 500);
    }
  } finally {
    if (segredoOriginal === undefined) {
      delete process.env.JWT_SEGREDO;
    } else {
      process.env.JWT_SEGREDO = segredoOriginal;
    }
    await servidor.fechar();
  }
});
