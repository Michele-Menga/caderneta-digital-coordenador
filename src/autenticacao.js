import { randomBytes } from 'node:crypto';
import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { consulta } from './db.js';
import { ErroValidacao, texto } from './validar.js';

const NOME_COOKIE = 'sessao';
const OITO_HORAS = 8 * 60 * 60 * 1000;
const EMISSOR_JWT = 'caderneta-digital';
const AUDIENCIA_JWT = 'caderneta-digital';
const HASH_UTILIZADOR_INEXISTENTE = bcrypt.hash(randomBytes(32).toString('hex'), 10);
const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ERRO_CREDENCIAIS = 'E-mail ou palavra-passe incorrectos. Verifique os dois campos e tente de novo.';

function segredo() {
  const valor = process.env.JWT_SEGREDO;
  if (!valor || Buffer.byteLength(valor, 'utf8') < 32 || /^(replace|change|generate|your)[-_ ]/i.test(valor)) {
    throw new Error('JWT_SEGREDO tem de conter pelo menos 32 bytes aleatórios. Gere um segredo e guarde-o em .env.');
  }
  return valor;
}

function opcoesCookie() {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: Boolean(process.env.VERCEL) || process.env.NODE_ENV === 'production',
    maxAge: OITO_HORAS,
    path: '/',
  };
}

function credenciaisDoPedido(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new ErroValidacao('Envie o e-mail e a palavra-passe.');
  }

  const email = texto(body.email, 'E-mail', {
    max: 150,
    padrao: EMAIL_VALIDO,
    ajuda: 'Use um endereço de e-mail válido.',
  }).toLowerCase();

  const palavraPasse = body.palavraPasse;
  if (typeof palavraPasse !== 'string' || palavraPasse.length === 0 || palavraPasse.length > 200) {
    throw new ErroValidacao('A palavra-passe tem de ter entre 1 e 200 caracteres.');
  }

  return { email, palavraPasse };
}

function dadosDeSessaoValidos(payload) {
  return payload
    && typeof payload === 'object'
    && Number.isSafeInteger(payload.id)
    && payload.id > 0
    && typeof payload.nome === 'string'
    && payload.nome.length > 0
    && ['coordenador', 'direccao'].includes(payload.perfil);
}

export function criarRotasAutenticacao(consultaDb = consulta) {
  const rotas = Router();
  rotas.use((req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
  });

  // POST /api/login { email, palavraPasse }
  rotas.post('/login', async (req, res) => {
    const chave = segredo();
    const { email, palavraPasse } = credenciaisDoPedido(req.body);
    const { rows } = await consultaDb(
      'SELECT id, nome, perfil, palavra_passe_hash FROM utilizadores WHERE email = $1 AND activo = TRUE',
      [email]
    );
    const utilizador = rows[0];
    const hash = utilizador?.palavra_passe_hash ?? await HASH_UTILIZADOR_INEXISTENTE;
    const palavraPasseCorrecta = await bcrypt.compare(palavraPasse, hash);

    if (!utilizador || !palavraPasseCorrecta) {
      return res.status(401).json({ erro: ERRO_CREDENCIAIS });
    }

    const dados = {
      id: utilizador.id,
      nome: utilizador.nome,
      perfil: utilizador.perfil,
    };
    const token = jwt.sign(dados, chave, {
      algorithm: 'HS256',
      audience: AUDIENCIA_JWT,
      expiresIn: '8h',
      issuer: EMISSOR_JWT,
    });

    res.cookie(NOME_COOKIE, token, opcoesCookie());
    return res.json(dados);
  });

  // POST /api/logout
  rotas.post('/logout', (req, res) => {
    const { httpOnly, sameSite, secure, path } = opcoesCookie();
    res.clearCookie(NOME_COOKIE, { httpOnly, sameSite, secure, path });
    res.json({ ok: true });
  });

  // GET /api/eu
  rotas.get('/eu', exigirSessao, (req, res) => {
    const { id, nome, perfil } = req.utilizador;
    res.json({ id, nome, perfil });
  });

  return rotas;
}

export const rotasAutenticacao = criarRotasAutenticacao();

export function exigirSessao(req, res, next) {
  const token = req.cookies?.[NOME_COOKIE];
  if (!token) {
    return res.status(401).json({ erro: 'Precisa de entrar no sistema.' });
  }

  const chave = segredo();
  let payload;
  try {
    payload = jwt.verify(token, chave, {
      algorithms: ['HS256'],
      audience: AUDIENCIA_JWT,
      issuer: EMISSOR_JWT,
    });
  } catch {
    return res.status(401).json({ erro: 'A sessão expirou. Entre de novo.' });
  }

  if (!dadosDeSessaoValidos(payload)) {
    return res.status(401).json({ erro: 'A sessão expirou. Entre de novo.' });
  }

  req.utilizador = {
    id: payload.id,
    nome: payload.nome,
    perfil: payload.perfil,
  };
  return next();
}

export function exigirSessaoNaPagina(req, res, next) {
  if (!req.cookies?.[NOME_COOKIE]) {
    return res.redirect(302, '/index.html');
  }

  return exigirSessao(req, res, (erro) => {
    if (erro) return next(erro);
    return next();
  });
}

export function soCoordenador(req, res, next) {
  if (!req.utilizador) {
    return res.status(401).json({ erro: 'Precisa de entrar no sistema.' });
  }
  if (req.utilizador.perfil !== 'coordenador') {
    return res.status(403).json({
      erro: 'O seu perfil só permite consultar. Peça ao coordenador para fazer esta alteração.',
    });
  }
  return next();
}
