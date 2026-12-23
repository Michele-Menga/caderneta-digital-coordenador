# Arquitectura do frontend — Caderneta Digital

Complementa [arquitectura-geral.md](./arquitectura-geral.md) e
[prototipo.md](./prototipo.md).

## 1. Visão geral

O frontend são ficheiros estáticos em `public/`, servidos pelo Express. Usa HTML, CSS e
JavaScript nativo com **módulos ES**, sem framework nem passo de compilação. Cada página
HTML carrega um módulo JavaScript próprio e as funções partilhadas de `js/comum.js`.

## 2. Páginas

| Ficheiro | Página | Protótipo |
| --- | --- | --- |
| `index.html` | Entrar | P1 |
| `inicio.html` | Painel inicial | P2 |
| `cursos.html` | Cursos | — |
| `turmas.html` | Gestão de turmas | P3 |
| `alunos.html` | Gestão de alunos | P4 |
| `aluno.html` | Histórico do aluno | P7 |
| `ocorrencias.html` | Lista e registo de ocorrências | P5 |
| `ocorrencia.html` | Detalhes da ocorrência, medidas e testemunhas | P6 |
| `resumo.html` | Resumo por turma | P8 |

## 3. Módulo partilhado `js/comum.js`

Fornece os serviços usados por todas as páginas:

- **`api(caminho, opcoes)`** — faz pedidos `fetch` à API com `credentials: 'same-origin'`;
  em `401` redirecciona para a página de entrada; lança erro com a mensagem do servidor.
- **`iniciarPagina()`** — confirma a sessão (`/api/eu`), marca o perfil no `<body>`
  (`perfil-coordenador`/`perfil-direccao`) e monta o menu de navegação. O CSS usa a classe
  de perfil para esconder acções de escrita à direcção.
- **`escapar()`** — escapa texto antes de o inserir no HTML (protecção contra XSS).
- **`mostrarMensagem()`** / modais (`pedirConfirmacao`, `confirmarAccao`) — mensagens e
  confirmações acessíveis, com foco gerido.
- **`inserirBotaoVoltar()`**, `idDaPagina()`, `celula()` — utilitários de interface.

## 4. Interacção com a API

Todos os pedidos passam pela função `api()`, garantindo cookies de sessão e tratamento
uniforme de erros. As mensagens de erro técnicas do navegador são traduzidas para
português claro (`traduzirErroTecnico`). O cliente nunca decide autorizações: apenas
esconde botões de escrita; o servidor é quem recusa (ver
[arquitectura-backend.md](./arquitectura-backend.md)).

## 5. Acessibilidade e responsividade

O frontend aplica os pontos de acessibilidade exigidos (RNF02–RNF05):

- **Contraste** de texto de pelo menos 4,5:1 (`css/estilo.css`).
- **Foco visível** com `:focus-visible`.
- **Etiquetas visíveis** (`<label for=…>`) em todos os campos de formulário.
- **Texto alternativo** em imagens informativas.
- **Mensagens de erro** com `role="alert"`/`aria-live` e foco no erro, a explicar como
  corrigir.
- **Link «Saltar para o conteúdo»** no topo das páginas.
- **Responsividade** com `@media` e tabelas com rótulos móveis (`data-rotulo`).

O estado concreto da verificação está em
[docs/testes/relatorio-de-testes.md](../testes/relatorio-de-testes.md).

## 6. Notas

- Não há dependências de frontend nem gestor de pacotes para o browser; tudo é carregado
  do próprio servidor.
- A página de verificação de saúde (`/api/saude`) é usada por `comum.js` para garantir
  que a aplicação está a ser aberta a partir do servidor (`http://localhost:3000`) e não
  por `file://`.
