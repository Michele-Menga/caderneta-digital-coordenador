// Detalhe de uma ocorrência (issue #9): dados, estado (pendente/resolvida), edição e alunos envolvidos.
import { api, iniciarPagina, mostrarMensagem, escapar, idDaPagina } from './comum.js';

const ESTADOS = { pendente: 'Pendente', resolvida: 'Resolvida' };
const id = idDaPagina();

try {
  await iniciarPagina();
  const ocorrencia = await api(`/api/ocorrencias/${id}`);
  document.getElementById('titulo').textContent = `Ocorrência de ${ocorrencia.dataHora}`;
  document.title = `Ocorrência de ${ocorrencia.dataHora} — Caderneta Digital`;
  document.getElementById('local').textContent = ocorrencia.local;
  document.getElementById('registada-por').textContent = ocorrencia.registadaPor;
  document.getElementById('descricao').textContent = ocorrencia.descricao;

  const estadoAtual = ocorrencia.estado || 'pendente';
  document.getElementById('estado-texto').textContent = ESTADOS[estadoAtual] ?? 'Pendente';
  const seletorEstado = document.getElementById('estado-detalhe');
  seletorEstado.value = estadoAtual;

  document.getElementById('link-editar').href = `ocorrencias.html?editar=${ocorrencia.id}`;

  seletorEstado.addEventListener('change', async () => {
    try {
      await api(`/api/ocorrencias/${ocorrencia.id}/estado`, {
        metodo: 'PATCH',
        dados: { estado: seletorEstado.value },
      });
      document.getElementById('estado-texto').textContent = ESTADOS[seletorEstado.value];
      mostrarMensagem('Estado da ocorrência actualizado.', 'sucesso');
    } catch (erro) {
      mostrarMensagem(erro.message);
    }
  });

  document.getElementById('lista-alunos').innerHTML = ocorrencia.alunos.map((a) => `
    <li><a href="aluno.html?id=${a.id}">${escapar(a.nome)}</a> — n.º ${escapar(a.numeroProcesso)}, ${escapar(a.turma)}</li>`).join('');
} catch (erro) {
  mostrarMensagem(erro.message);
}
