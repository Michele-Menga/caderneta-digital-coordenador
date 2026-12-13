
import { readFile } from 'node:fs/promises';
import bcrypt from 'bcryptjs';
import { pool } from '../src/db.js';

const schema = await readFile(new URL('./schema.sql', import.meta.url), 'utf8');

try {
  await pool.query(schema);

  // As palavras-passe guardam-se só como hash (RNF06). O 10 é o "custo":
  // quanto maior, mais lento de adivinhar.
  const hashCoordenador = await bcrypt.hash('Coordenador#2026', 10);
  const hashDireccao = await bcrypt.hash('Direccao#2026', 10);
  await pool.query(
    `INSERT INTO utilizadores (nome, email, palavra_passe_hash, perfil)
     VALUES
       ('Coordenadora Exemplo', 'coordenador@caderneta.test', $1, 'coordenador'),
       ('Director Exemplo', 'direccao@caderneta.test', $2, 'direccao')`,
    [hashCoordenador, hashDireccao]
  );

  await pool.query(
    `INSERT INTO turmas (nome, curso, classe, turno, ano_lectivo) VALUES
       ('10.ª A', 'Informática', '10.ª', 'Manhã', '2026/2027'),
       ('11.ª B', 'Informática', '11.ª', 'Manhã', '2026/2027'),
       ('12.ª C', 'Electrónica', '12.ª', 'Tarde', '2026/2027')`
  );

  await pool.query(
    `INSERT INTO alunos (numero_processo, nome, turma_id) VALUES
       ('2026001', 'Ana Exemplo', 1), ('2026002', 'Bruno Exemplo', 1),
       ('2026003', 'Carla Exemplo', 1),
       ('2026004', 'Daniel Exemplo', 2), ('2026005', 'Eva Exemplo', 2),
       ('2026006', 'Filipe Exemplo', 2),
       ('2026007', 'Graça Exemplo', 3), ('2026008', 'Hugo Exemplo', 3),
       ('2026009', 'Inês Exemplo', 3)`
  );

  // Cenário 1 do Lab02 (fictício): discussão no intervalo entre três alunos de turmas diferentes.
  await pool.query(
    `INSERT INTO ocorrencias (data_hora, local, descricao, registada_por)
     VALUES
       ('2026-12-07 10:15', 'Pátio, durante o intervalo',
        'Discussão entre três alunos de turmas diferentes, com empurrões. Um professor e uma funcionária presenciaram e separaram os alunos.', 1)`
  );

  await pool.query('INSERT INTO ocorrencia_alunos (ocorrencia_id, aluno_id) VALUES (1, 1), (1, 4), (1, 7)');

  await pool.query(
    `INSERT INTO testemunhas (ocorrencia_id, nome, funcao) VALUES
       (1, 'Professor Exemplo', 'Professor'), (1, 'Funcionária Exemplo', 'Funcionária')`
  );

  await pool.query(
    `INSERT INTO medidas (ocorrencia_id, aluno_id, descricao, prazo) VALUES
       (1, 1, 'Advertência escrita e conversa com o encarregado de educação', '2026-12-14'),
       (1, 4, 'Advertência escrita', NULL)`
  );

  console.log('Base de dados preparada com dados fictícios.');
  console.log('Contas de teste: coordenador@caderneta.test / Coordenador#2026');
  console.log('                  direccao@caderneta.test / Direccao#2026');
} catch (erro) {
  console.error('Não foi possível preparar a base de dados:', erro.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
