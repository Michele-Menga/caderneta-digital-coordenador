# Modelo de dados — Caderneta Digital

Documentos relacionados:
[arquitectura-backend.md](./arquitectura-backend.md) ·
[requisitos-funcionais.md](../requisitos/requisitos-funcionais.md).
Esquema executável: [db/schema.sql](../../db/schema.sql).

## 1. Descrição

O modelo representa a informação necessária para gerir utilizadores, cursos, turmas,
alunos, ocorrências, medidas e testemunhas. Está implementado em PostgreSQL.

## 2. Diagrama Entidade-Relacionamento

```mermaid
erDiagram
    UTILIZADORES ||--o{ OCORRENCIAS : regista
    TURMAS ||--o{ ALUNOS : possui
    OCORRENCIAS ||--|{ OCORRENCIA_ALUNOS : envolve
    ALUNOS ||--o{ OCORRENCIA_ALUNOS : participa
    OCORRENCIA_ALUNOS ||--o{ MEDIDAS : recebe
    OCORRENCIAS ||--o{ TESTEMUNHAS : possui

    UTILIZADORES {
        int id PK
        string nome
        string email UK
        string palavra_passe_hash
        string perfil
        boolean activo
        timestamptz criado_em
    }

    CURSOS {
        int id PK
        string nome UK
        string tipo
    }

    TURMAS {
        int id PK
        string nome
        string curso
        string classe
        string turno
        string ano_lectivo
    }

    ALUNOS {
        int id PK
        string numero_processo UK
        string nome
        string bi
        string morada
        string contacto
        int turma_id FK
    }

    OCORRENCIAS {
        int id PK
        timestamp data_hora
        string local
        string descricao
        int registada_por FK
        string estado
        timestamptz criada_em
    }

    OCORRENCIA_ALUNOS {
        int ocorrencia_id PK, FK
        int aluno_id PK, FK
    }

    MEDIDAS {
        int id PK
        int ocorrencia_id FK
        int aluno_id FK
        string descricao
        date prazo
        string estado
        timestamptz criada_em
    }

    TESTEMUNHAS {
        int id PK
        int ocorrencia_id FK
        string nome
        string funcao
    }
```

## 3. Descrição das entidades

### 3.1. UTILIZADORES
Contas que acedem ao sistema.
- `id` — identificador único.
- `nome` — nome completo.
- `email` — e-mail único.
- `palavra_passe_hash` — palavra-passe guardada como hash bcrypt.
- `perfil` — `coordenador` ou `direccao`.
- `activo` — se a conta pode iniciar sessão.
- `criado_em` — data de criação.

### 3.2. CURSOS
Catálogo de cursos da instituição.
- `id`, `nome` (único), `tipo` (`PUNIV` ou `Técnico`).

### 3.3. TURMAS
Turmas existentes.
- `id`, `nome`, `curso`, `classe`, `turno` (Manhã/Tarde/Noite), `ano_lectivo`.
- Restrição única: (`nome`, `ano_lectivo`).

### 3.4. ALUNOS
Dados dos alunos.
- `id`, `numero_processo` (único), `nome`, `bi`, `morada`, `contacto`, `turma_id` (FK).

### 3.5. OCORRENCIAS
Ocorrências disciplinares.
- `id`, `data_hora`, `local`, `descricao`, `registada_por` (FK utilizadores),
  `estado` (`pendente`/`resolvida`), `criada_em`.

### 3.6. OCORRENCIA_ALUNOS
Tabela associativa (relação muitos-para-muitos entre ocorrências e alunos).
- Chave primária composta (`ocorrencia_id`, `aluno_id`) — impede o mesmo aluno duas
  vezes na mesma ocorrência (RN07).

### 3.7. MEDIDAS
Medidas aplicadas aos alunos de uma ocorrência.
- `id`, `ocorrencia_id`, `aluno_id`, `descricao`, `prazo`, `estado`, `criada_em`.
- A FK é **composta** — (`ocorrencia_id`, `aluno_id`) referencia a chave composta de
  `OCORRENCIA_ALUNOS`, garantindo que só há medidas para alunos da ocorrência (RN02).
- `estado`: `pendente`, `cumprida` ou `nao_cumprida`; começa em `pendente` (RN06).

### 3.8. TESTEMUNHAS
Testemunhas e intervenientes de uma ocorrência.
- `id`, `ocorrencia_id` (FK), `nome`, `funcao`.

## 4. Relacionamentos

- Um utilizador pode registar várias ocorrências.
- Uma turma pode ter vários alunos.
- Uma ocorrência tem pelo menos um aluno e pode ter vários.
- Um aluno pode estar associado a várias ocorrências.
- Cada par (ocorrência, aluno) pode ter várias medidas.
- Uma ocorrência pode ter várias testemunhas.

## 5. Regras e restrições de integridade

1. O e-mail de cada utilizador é único.
2. A palavra-passe é guardada apenas como hash.
3. O perfil é `coordenador` ou `direccao`.
4. Não há duas turmas com o mesmo nome no mesmo ano lectivo.
5. O turno é Manhã, Tarde ou Noite.
6. O número de processo é único.
7. Uma ocorrência tem pelo menos um aluno.
8. A data e hora de uma ocorrência não pode ser futura.
9. O mesmo aluno não pode ser associado duas vezes à mesma ocorrência.
10. Uma medida só existe para um aluno associado à ocorrência.
11. O estado de uma medida é `pendente`, `cumprida` ou `nao_cumprida`.
12. O estado inicial de uma medida é `pendente`.

## 6. Justificação das decisões

- A tabela `OCORRENCIA_ALUNOS` representa a relação muitos-para-muitos entre ocorrências
  e alunos.
- `MEDIDAS` usa a FK composta sobre `OCORRENCIA_ALUNOS` para garantir que cada medida
  pertence a um aluno envolvido naquela ocorrência.
- As testemunhas estão numa entidade própria, permitindo várias por ocorrência.

## 7. Âmbito e observações

O modelo cobre os módulos do MVP: autenticação, cursos, turmas, alunos, ocorrências,
medidas, histórico e testemunhas. As funcionalidades de encarregados de educação,
contactos e reuniões (RF13–RF15) ficam fora deste modelo inicial.

> **Observação (pendente de decisão).** `turmas.curso` é texto simples, não uma chave
> estrangeira para `cursos`. Existe uma tabela `CURSOS` autónoma, mas a ligação entre
> turma e curso não é imposta pela base de dados. É uma inconsistência de modelação a
> avaliar pela equipa; não foi alterada nesta reorganização por estar fora do âmbito
> documental.
