// Detalhe de uma ocorrência (issue #9): dados, estado, edição, eliminação com confirmação e feedback.
import { api, iniciarPagina, mostrarMensagem, escapar, idDaPagina, confirmarAccao } from './comum.js';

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

  // Mostra mensagem de sucesso se acabou de ser criada
  const params = new URLSearchParams(window.location.search);
  if (params.get('criada') === '1') {
    mostrarMensagem('Ocorrência gravada com sucesso.', 'sucesso');
    window.history.replaceState({}, '', `ocorrencia.html?id=${ocorrencia.id}`);
  }

  seletorEstado.addEventListener('change', async () => {
    const nomeEstado = ESTADOS[seletorEstado.value] || seletorEstado.value;
    try {
      await api(`/api/ocorrencias/${ocorrencia.id}/estado`, {
        metodo: 'PATCH',
        dados: { estado: seletorEstado.value },
      });
      document.getElementById('estado-texto').textContent = nomeEstado;
      mostrarMensagem(`Estado da ocorrência alterado para «${nomeEstado}».`, 'sucesso');
    } catch (erro) {
      mostrarMensagem(erro.message);
    }
  });

  document.getElementById('btn-apagar-ocorrencia').addEventListener('click', async () => {
    const confirmou = await confirmarAccao({
      titulo: 'Apagar ocorrência',
      mensagem: `Tem a certeza que pretende apagar a ocorrência de ${ocorrencia.dataHora} (${ocorrencia.local})?`,
      aviso: 'Esta acção não pode ser desfeita.',
      textoConfirmar: 'Sim, apagar',
      textoCancelar: 'Cancelar',
    });
    if (!confirmou) return;

    try {
      await api(`/api/ocorrencias/${ocorrencia.id}`, { metodo: 'DELETE' });
      window.location.href = 'ocorrencias.html?apagada=1';
    } catch (erro) {
      mostrarMensagem(erro.message);
    }
  });

  document.getElementById('lista-alunos').innerHTML = ocorrencia.alunos.map((a) => `
    <li><a href="aluno.html?id=${a.id}">${escapar(a.nome)}</a> — n.º ${escapar(a.numeroProcesso)}, ${escapar(a.turma)}</li>`).join('');
} catch (erro) {
  mostrarMensagem(erro.message);
}
