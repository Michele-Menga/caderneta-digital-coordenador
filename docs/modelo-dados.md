
# Modelo de Dados — Caderneta Digital

## 1. Descrição

O modelo de dados representa a estrutura de informação necessária para o funcionamento da Caderneta Digital. Permite gerir utilizadores, turmas, alunos, ocorrências, medidas e testemunhas.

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
    }

    TURMAS {
        int id PK
        string nome
        string curso
        string classe
        string turno
        int ano_lectivo
    }

    ALUNOS {
        int id PK
        string numero_processo UK
        string nome
        int turma_id FK
    }

    OCORRENCIAS {
        int id PK
        datetime data_hora
        string local
        string descricao
        int registada_por FK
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
    }

    TESTEMUNHAS {
        int id PK
        int ocorrencia_id FK
        string nome
        string funcao
    }
```

## 3. Descrição das Entidades

### 3.1. UTILIZADORES

Armazena os dados dos utilizadores que acedem ao sistema.

- id: identificador único do utilizador.
- nome: nome completo.
- email: endereço electrónico único.
- palavra_passe_hash: palavra-passe armazenada através de hash.
- perfil: perfil de acesso (coordenador ou direcção).
- activo: indica se a conta está activa.

### 3.2. TURMAS

Armazena as turmas existentes na instituição.

- id: identificador único da turma.
- nome: designação da turma.
- curso: curso correspondente.
- classe: classe ou ano escolar.
- turno: manhã, tarde ou noite.
- ano_lectivo: ano lectivo da turma.

### 3.3. ALUNOS

Armazena os dados dos alunos.

- id: identificador único do aluno.
- numero_processo: número de processo único.
- nome: nome completo do aluno.
- turma_id: referência à turma a que pertence.

### 3.4. OCORRENCIAS

Regista as ocorrências disciplinares.

- id: identificador único da ocorrência.
- data_hora: data e hora em que aconteceu.
- local: local da ocorrência.
- descricao: descrição dos acontecimentos.
- registada_por: utilizador que registou a ocorrência.

### 3.5. OCORRENCIA_ALUNOS

Tabela associativa que estabelece a relação entre ocorrências e alunos.

- ocorrencia_id: referência à ocorrência.
- aluno_id: referência ao aluno.

A combinação dos dois campos constitui a chave primária composta, impedindo que o mesmo aluno seja associado duas vezes à mesma ocorrência.

Esta tabela permite representar a relação muitos-para-muitos entre ocorrências e alunos.

### 3.6. MEDIDAS

Armazena as medidas aplicadas aos alunos envolvidos nas ocorrências.

- id: identificador único da medida.
- ocorrencia_id: referência à ocorrência.
- aluno_id: referência ao aluno associado à ocorrência.
- descricao: descrição da medida aplicada.
- prazo: data limite para cumprimento, quando aplicável.
- estado: estado da medida (pendente, concluída ou não concluída).

A combinação de ocorrencia_id e aluno_id deve referenciar um registo existente na tabela OCORRENCIA_ALUNOS.

### 3.7. TESTEMUNHAS

Armazena os dados das testemunhas associadas às ocorrências.

- id: identificador único da testemunha.
- ocorrencia_id: referência à ocorrência.
- nome: nome da testemunha.
- funcao: papel ou função da testemunha.

## 4. Relacionamentos

- Um utilizador pode registar várias ocorrências.
- Uma turma pode possuir vários alunos.
- Uma ocorrência deve envolver pelo menos um aluno.
- Um aluno pode estar associado a várias ocorrências.
- Uma ocorrência pode envolver vários alunos.
- Cada associação entre ocorrência e aluno pode possuir várias medidas.
- Uma ocorrência pode possuir várias testemunhas.

## 5. Regras e Restrições de Integridade

1. O email de cada utilizador deve ser único.
2. A palavra-passe deve ser armazenada apenas em formato de hash.
3. O perfil do utilizador deve ser coordenador ou direcção.
4. Não podem existir turmas com o mesmo nome no mesmo ano lectivo.
5. O turno deve ser manhã, tarde ou noite.
6. O número de processo de cada aluno deve ser único.
7. Uma ocorrência deve possuir pelo menos um aluno associado.
8. A data e hora de uma ocorrência não podem ser futuras.
9. O mesmo aluno não pode ser associado mais de uma vez à mesma ocorrência.
10. Uma medida só pode ser registada para um aluno associado à ocorrência correspondente.
11. O estado de uma medida deve ser pendente, concluída ou não concluída.
12. O estado inicial de uma medida deve ser pendente.

## 6. Justificação das Decisões do Modelo

A tabela OCORRENCIA_ALUNOS foi criada para representar a relação muitos-para-muitos entre ocorrências e alunos, uma vez que uma ocorrência pode envolver vários alunos e um aluno pode participar em várias ocorrências.

A tabela MEDIDAS utiliza a associação entre ocorrência e aluno para garantir que cada medida pertence efectivamente a um aluno envolvido naquela ocorrência.

A separação das testemunhas numa entidade própria permite registar várias testemunhas para a mesma ocorrência.

## 7. Âmbito do Modelo

O modelo contempla as entidades necessárias para os principais módulos da Caderneta Digital:

- Autenticação e gestão de utilizadores.
- Gestão de turmas.
- Gestão de alunos.
- Registo de ocorrências.
- Registo e acompanhamento de medidas.
- Consulta do histórico disciplinar.
- Registo de testemunhas.

As funcionalidades relacionadas com encarregados de educação, contactos e agendamento de reuniões ficam fora deste modelo inicial, podendo ser acrescentadas numa fase posterior.
```

## 2. `docs/prototipo.md`

<CodeBlock language="markdown" editable>
# Protótipo de Baixa Fidelidade — Caderneta Digital

## 1. Objectivo

Este documento apresenta o protótipo de baixa fidelidade da Caderneta Digital, descrevendo a organização das páginas, os elementos da interface e as principais interacções do utilizador.

O protótipo serve como referência para o desenvolvimento da interface do sistema e para verificar se as funcionalidades previstas nos requisitos estão contempladas.

## 2. Utilizadores do Sistema

O sistema contempla dois perfis principais:

- **Coordenador:** pode registar, alterar e consultar informações.
- **Direcção:** pode consultar informações, sem permissão para registar ou alterar dados.

## 3. Estrutura Geral da Interface

As páginas internas do sistema deverão apresentar:

- Cabeçalho com o nome Caderneta Digital.
- Identificação do utilizador autenticado.
- Menu de navegação.
- Área principal para apresentação dos conteúdos.
- Opção para terminar sessão.

### Menu de Navegação

1. Painel inicial.
2. Turmas.
3. Alunos.
4. Ocorrências.
5. Histórico.
6. Resumo.
7. Terminar sessão.

As opções disponíveis devem respeitar as permissões de cada perfil.

## 4. Descrição das Páginas

### P1 — Página de Autenticação

**Objectivo:** permitir que os utilizadores acedam ao sistema.

**Elementos da interface:**

- Identificação da Caderneta Digital.
- Campo de email.
- Campo de palavra-passe.
- Botão Entrar.
- Mensagem de erro para credenciais inválidas.

**Interacção:**

O utilizador introduz as suas credenciais e selecciona Entrar. O sistema valida os dados e apresenta a página inicial de acordo com o perfil.

### P2 — Painel Inicial

**Objectivo:** apresentar uma visão geral do sistema.

**Elementos da interface:**

- Menu de navegação.
- Identificação do utilizador.
- Resumo das ocorrências registadas.
- Acesso rápido ao registo de ocorrência.
- Acesso às turmas e aos alunos.
- Área de notificações ou informações relevantes.

**Interacção:**

O utilizador selecciona uma opção do menu para aceder à respectiva funcionalidade.

### P3 — Gestão de Turmas

**Objectivo:** permitir a gestão das turmas da instituição.

**Elementos da interface:**

- Lista de turmas registadas.
- Nome da turma.
- Curso.
- Classe.
- Turno.
- Ano lectivo.
- Botão Nova Turma.
- Opções de consulta e edição.

**Formulário de registo:**

- Nome da turma.
- Curso.
- Classe.
- Turno.
- Ano lectivo.
- Botão Guardar.
- Botão Cancelar.

**Interacção:**

O coordenador pode registar uma nova turma, consultar as existentes e alterar os respectivos dados.

### P4 — Gestão de Alunos

**Objectivo:** permitir o registo e a consulta dos alunos.

**Elementos da interface:**

- Lista de alunos.
- Nome do aluno.
- Número de processo.
- Turma.
- Campo de pesquisa.
- Filtro por turma.
- Botão Novo Aluno.
- Opções de consulta e edição.

**Formulário de registo:**

- Nome completo.
- Número de processo.
- Selecção da turma.
- Botão Guardar.
- Botão Cancelar.

**Interacção:**

O coordenador pode registar alunos, consultar os seus dados e efectuar alterações.

### P5 — Registo de Ocorrências

**Objectivo:** permitir o registo de ocorrências disciplinares.

**Elementos da interface:**

- Data e hora da ocorrência.
- Local da ocorrência.
- Descrição dos acontecimentos.
- Selecção da turma.
- Lista de alunos disponíveis.
- Selecção de um ou vários alunos.
- Botão Registar Ocorrência.
- Botão Cancelar.

**Interacção:**

O coordenador preenche os dados da ocorrência, selecciona os alunos envolvidos e submete o formulário.

O sistema deve validar os campos obrigatórios e garantir que pelo menos um aluno está associado à ocorrência.

### P6 — Detalhes da Ocorrência e Medidas

**Objectivo:** permitir a consulta de uma ocorrência e o registo das medidas correspondentes a cada aluno envolvido.

**Elementos da interface:**

- Identificação da ocorrência.
- Data e hora.
- Local.
- Descrição.
- Lista de alunos envolvidos.
- Área de registo de medidas.
- Área de testemunhas.

**Formulário de medida:**

- Aluno envolvido.
- Descrição da medida.
- Prazo, quando aplicável.
- Estado da medida.
- Botão Guardar.

**Estados possíveis:**

- Pendente.
- Concluída.
- Não concluída.

**Área de testemunhas:**

- Nome da testemunha.
- Função.
- Botão Adicionar Testemunha.

**Interacção:**

O coordenador consulta a ocorrência e regista uma medida individual para cada aluno envolvido. Também pode registar testemunhas associadas à ocorrência.

### P7 — Histórico do Aluno

**Objectivo:** permitir a consulta do histórico de ocorrências de cada aluno.

**Elementos da interface:**

- Campo de pesquisa por nome ou número de processo.
- Identificação do aluno.
- Turma.
- Lista de ocorrências associadas.
- Data de cada ocorrência.
- Descrição.
- Medidas aplicadas.
- Estado das medidas.

**Interacção:**

O utilizador pesquisa um aluno e consulta o histórico das ocorrências em que esteve envolvido.

A direcção tem acesso de consulta, enquanto o coordenador pode consultar e efectuar as operações permitidas pelo seu perfil.

### P8 — Resumo por Turma

**Objectivo:** permitir a consulta da quantidade de ocorrências registadas por turma num determinado período.

**Elementos da interface:**

- Selecção da turma.
- Data inicial.
- Data final.
- Botão Consultar.
- Total de ocorrências.
- Lista ou tabela de resultados.

**Interacção:**

O utilizador selecciona a turma e o período pretendido. O sistema apresenta o resumo correspondente.

## 5. Navegação entre Páginas

O fluxo principal de navegação previsto é:

1. O utilizador acede à página de autenticação.
2. Após a validação, entra no painel inicial.
3. Pode consultar ou gerir turmas e alunos, conforme as permissões.
4. O coordenador pode registar uma ocorrência e associar os alunos envolvidos.
5. Pode consultar os detalhes da ocorrência e registar medidas.
6. Os utilizadores podem consultar o histórico dos alunos.
7. A direcção pode consultar os resumos disponíveis.
8. O utilizador pode terminar a sessão.

## 6. Regras de Interface e Permissões

- Os formulários devem apresentar indicação dos campos obrigatórios.
- O sistema deve apresentar mensagens de confirmação ou erro após as operações.
- A interface deve ser simples e de fácil utilização.
- As funcionalidades de registo e edição devem estar disponíveis apenas para o coordenador.
- A direcção deve ter acesso apenas às funcionalidades de consulta.
- Os dados apresentados devem respeitar as permissões do utilizador autenticado.

## 7. Âmbito do Protótipo

O protótipo representa a organização funcional e visual prevista para a Caderneta Digital.

As páginas de autenticação, gestão de turmas, gestão de alunos, registo de ocorrências, medidas e histórico representam as funcionalidades principais do sistema.

O resumo por turma e o registo de testemunhas são funcionalidades complementares, previstas no planeamento do sistema.
```

**Atenção a um detalhe técnico:** no modelo de dados, a tabela `MEDIDAS` deve ter uma chave estrangeira composta (`ocorrencia_id`, `aluno_id`) que referencia a chave composta de `OCORRENCIA_ALUNOS`. Não basta criar duas chaves estrangeiras independentes.

Depois de substituíres os dois ficheiros e guardares, avisa-me. Vamos validar a coerência com os requisitos antes de publicar a branch.
