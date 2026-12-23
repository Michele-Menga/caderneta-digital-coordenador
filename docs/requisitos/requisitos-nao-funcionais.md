# Requisitos não funcionais — Caderneta Digital do Coordenador

Requisitos que descrevem **qualidades** do sistema, não funcionalidades: usabilidade,
acessibilidade, responsividade, segurança, instalação e utilização de dados.

Documentos relacionados:
[requisitos-funcionais.md](./requisitos-funcionais.md) ·
[casos-de-uso.md](./casos-de-uso.md).

## Requisitos

| ID | Requisito não funcional | Família |
| --- | --- | --- |
| RNF01 | Usabilidade: um coordenador que nunca usou o sistema consegue registar uma ocorrência com 3 alunos em menos de 3 minutos, sem ajuda. | De produto |
| RNF02 | Acessibilidade: o texto tem contraste de pelo menos 4,5:1 com o fundo (WCAG 2.2, critério 1.4.3). | De produto |
| RNF03 | Acessibilidade: todas as funções se usam só com o teclado, com o foco sempre visível. | De produto |
| RNF04 | Acessibilidade: todos os campos de formulário têm etiqueta visível; as imagens informativas têm texto alternativo; cada mensagem de erro diz como corrigir. | De produto |
| RNF05 | Responsividade: todas as páginas se usam sem deslocamento horizontal em ecrãs de 360 px a 1920 px de largura. | De produto |
| RNF06 | Segurança: as palavras-passe são guardadas apenas como hash bcrypt, nunca em texto simples. | De produto |
| RNF07 | Segurança: 100% das consultas SQL são parametrizadas. | De produto |
| RNF08 | Segurança: o servidor recusa com 401 os pedidos sem sessão válida e com 403 as alterações feitas pelo perfil direccao, em 100% das rotas da API. | De produto |
| RNF09 | Segurança: a ligação à base de dados e a chave do token estão só em variáveis de ambiente; o repositório tem um `.env.example` e nenhum segredo. | Organizacional |
| RNF10 | Instalação: a aplicação arranca localmente seguindo o README em menos de 15 minutos num computador com Node.js e PostgreSQL instalados, sem internet. | Organizacional |
| RNF11 | Legal: todos os dados são fictícios, em cumprimento da Lei n.º 22/11, de 17 de Junho. | Externo |

## Pontos de acessibilidade aplicáveis (Lab02)

Os requisitos de acessibilidade (RNF02–RNF04) cobrem os pontos exigidos no laboratório:

1. Contraste de texto de pelo menos 4,5:1.
2. Uso completo por teclado, com foco visível.
3. Etiquetas visíveis em todos os campos de formulário.
4. Texto alternativo em imagens informativas.
5. Mensagens de erro que explicam como corrigir.
6. Responsividade sem deslocamento horizontal entre 360 px e 1920 px.

## Verificação

A verificação destes requisitos é feita através da revisão do código
(`public/css/estilo.css`, formulários) e dos testes. O estado da verificação está
registado em [docs/testes/](../testes/relatorio-de-testes.md).
