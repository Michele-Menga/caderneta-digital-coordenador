// Detalhe de uma ocorrência (issue #9): dados e alunos envolvidos.
import { api, iniciarPagina, mostrarMensagem, escapar, idDaPagina } from './comum.js';

try {
  await iniciarPagina();
  const ocorrencia = await api(`/api/ocorrencias/${idDaPagina()}`);
  document.getElementById('titulo').textContent = `Ocorrência de ${ocorrencia.dataHora}`;
  document.title = `Ocorrência de ${ocorrencia.dataHora} — Caderneta Digital`;
  document.getElementById('local').textContent = ocorrencia.local;
  document.getElementById('registada-por').textContent = ocorrencia.registadaPor;
  document.getElementById('descricao').textContent = ocorrencia.descricao;
  document.getElementById('lista-alunos').innerHTML = ocorrencia.alunos.map((a) => `
    <li><a href="aluno.html?id=${a.id}">${escapar(a.nome)}</a> — n.º ${escapar(a.numeroProcesso)}, ${escapar(a.turma)}</li>`).join('');
} catch (erro) {
  mostrarMensagem(erro.message);
}
