CREATE TABLE IF NOT EXISTS encarregados (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  parentesco VARCHAR(40),
  telefone VARCHAR(30),
  email VARCHAR(150),
  criado_em TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS aluno_encarregados (
  aluno_id INTEGER NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  encarregado_id INTEGER NOT NULL REFERENCES encarregados(id) ON DELETE CASCADE,
  PRIMARY KEY (aluno_id, encarregado_id)
);

CREATE TABLE IF NOT EXISTS contactos (
  id SERIAL PRIMARY KEY,
  aluno_id INTEGER NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  encarregado_id INTEGER NOT NULL REFERENCES encarregados(id) ON DELETE CASCADE,
  registado_por INTEGER NOT NULL REFERENCES utilizadores(id),
  data_hora TIMESTAMP NOT NULL,
  meio VARCHAR(20) NOT NULL CHECK (meio IN ('telefone', 'presencial', 'mensagem', 'email', 'outro')),
  assunto VARCHAR(150) NOT NULL,
  notas TEXT,
  criado_em TIMESTAMPTZ NOT NULL DEFAULT now()
);
