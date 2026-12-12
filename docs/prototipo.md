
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
