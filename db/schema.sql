
DROP TABLE IF EXISTS testemunhas, medidas, ocorrencia_alunos, ocorrencias, alunos, turmas, cursos, utilizadores CASCADE;

CREATE TABLE utilizadores (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL CONSTRAINT email_unico UNIQUE,
  palavra_passe_hash VARCHAR(100) NOT NULL,
  perfil VARCHAR(20) NOT NULL CHECK (perfil IN ('coordenador', 'direccao')),
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  criado_em TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE cursos (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(80) NOT NULL CONSTRAINT curso_unico UNIQUE,
  tipo VARCHAR(15) NOT NULL CHECK (tipo IN ('PUNIV', 'Técnico'))
);

CREATE TABLE turmas (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(30) NOT NULL,
  curso VARCHAR(80) NOT NULL,
  classe VARCHAR(20) NOT NULL,
  turno VARCHAR(10) NOT NULL CHECK (turno IN ('Manhã', 'Tarde', 'Noite')),
  ano_lectivo VARCHAR(9) NOT NULL,
  CONSTRAINT turma_unica UNIQUE (nome, ano_lectivo)
);

CREATE TABLE alunos (
  id SERIAL PRIMARY KEY,
  numero_processo VARCHAR(20) NOT NULL CONSTRAINT numero_processo_unico UNIQUE,
  nome VARCHAR(120) NOT NULL,
  bi VARCHAR(14),
  morada TEXT,
  contacto VARCHAR(30),
  turma_id INTEGER NOT NULL REFERENCES turmas(id)
);

CREATE TABLE ocorrencias (
  id SERIAL PRIMARY KEY,
  data_hora TIMESTAMP NOT NULL,
  local VARCHAR(100) NOT NULL,
  descricao TEXT NOT NULL,
  registada_por INTEGER NOT NULL REFERENCES utilizadores(id),
  estado VARCHAR(15) NOT NULL DEFAULT 'pendente' CHECK (estado IN ('pendente', 'resolvida')),
  criada_em TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Ligação muitos-para-muitos: uma ocorrência tem vários alunos (MVP, módulo 3).
-- A chave primária composta impede o mesmo aluno duas vezes na mesma ocorrência (RN07).
CREATE TABLE ocorrencia_alunos (
  ocorrencia_id INTEGER NOT NULL REFERENCES ocorrencias(id) ON DELETE CASCADE,
  aluno_id INTEGER NOT NULL REFERENCES alunos(id),
  PRIMARY KEY (ocorrencia_id, aluno_id)
);

-- A medida aponta para o par (ocorrência, aluno): só existe para alunos da ocorrência (RN02).
CREATE TABLE medidas (
  id SERIAL PRIMARY KEY,
  ocorrencia_id INTEGER NOT NULL,
  aluno_id INTEGER NOT NULL,
  descricao TEXT NOT NULL,
  prazo DATE,
  estado VARCHAR(15) NOT NULL DEFAULT 'pendente' CHECK (estado IN ('pendente', 'cumprida', 'nao_cumprida')),
  criada_em TIMESTAMPTZ NOT NULL DEFAULT now(),
  FOREIGN KEY (ocorrencia_id, aluno_id) REFERENCES ocorrencia_alunos(ocorrencia_id, aluno_id) ON DELETE CASCADE
);

CREATE TABLE testemunhas (
  id SERIAL PRIMARY KEY,
  ocorrencia_id INTEGER NOT NULL REFERENCES ocorrencias(id) ON DELETE CASCADE,
  nome VARCHAR(120) NOT NULL,
  funcao VARCHAR(60)
);
