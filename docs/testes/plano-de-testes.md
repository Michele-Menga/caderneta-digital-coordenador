# Plano de testes — Caderneta Digital

Documento derivado da [estratégia de testes](./estrategia-de-testes.md).

## 1. Âmbito

Testar as funcionalidades do núcleo do MVP e transversalmente a autenticação, o acesso
por perfil e a validação de dados.

## 2. Ambiente

| Elemento | Valor |
| --- | --- |
| Runtime | Node.js 22 |
| Base de dados | PostgreSQL local preparada com `npm run db:preparar` |
| Contas de teste | `coordenador@caderneta.test` / `Coordenador#2026`; `direccao@caderneta.test` / `Direccao#2026` |
| Dados | Fictícios (3 turmas, 9 alunos, Cenário 1) |

## 3. Casos de teste previstos

| ID | Módulo | Caso | Tipo |
| --- | --- | --- | --- |
| T01 | Entrada | Login válido cria cookie HttpOnly e devolve só dados públicos. | Integração |
| T02 | Entrada | Cookie recebe `Secure` em produção. | Integração |
| T03 | Entrada | E-mail inexistente e palavra-passe errada devolvem o mesmo erro. | Integração |
| T04 | Entrada | Sessão dá acesso a `/api/eu`; logout invalida o cookie. | Integração |
| T05 | Perfis | Direcção não usa rota de coordenador (403). | Integração |
| T06 | Perfis | Coordenador usa rota de alteração (200). | Integração |
| T07 | Entrada | Conta inactiva não inicia sessão. | Integração |
| T08 | Entrada | Credenciais inválidas são recusadas antes de consultar a BD. | Integração |
| T09 | Segurança | Segredo JWT ausente/curto não assina sessões. | Integração |
| T10 | Validação | `dataHoraLocal` aceita datas válidas e rejeita formatos/horas inexistentes. | Unitário |
| T11 | Turmas | Registo, alteração, validação de classe e duplicado (RN08); direcção só consulta. | Integração (BD) |
| T12 | Testemunhas | Lista, valida campos, restringe escrita e associa à ocorrência; 404 se a ocorrência não existe. | Integração (BD) |

## 4. Testes manuais previstos

| Área | Verificação |
| --- | --- |
| Ocorrências | Registar ocorrência com 3 alunos de turmas diferentes (RNF01); recusar data futura e descrição curta. |
| Medidas | Registar medida, garantir estado inicial `pendente`, impedir medida para aluno fora da ocorrência. |
| Histórico | Consultar histórico de aluno com e sem ocorrências. |
| Resumo | Consultar resumo por turma num período; validar mensagem quando a data final é anterior. |
| Acessibilidade | Percorrer as páginas só com teclado; verificar foco visível, contraste e etiquetas. |
| Responsividade | Verificar ausência de deslocamento horizontal de 360 px a 1920 px. |

## 5. Critérios de saída

- Todos os testes automatizados aplicáveis passam.
- Nenhum defeito crítico em aberto no núcleo do MVP.
- Resultados registados em [relatorio-de-testes.md](./relatorio-de-testes.md) com
  evidência.
