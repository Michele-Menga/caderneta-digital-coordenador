// Histórico individual do aluno (issue #11): ocorrências e medidas deste aluno.
import { api, iniciarPagina, mostrarMensagem, escapar, idDaPagina } from './comum.js';

const ESTADOS = {
  pendente: 'Pendente',
  cumprida: 'Cumprida',
  nao_cumprida: 'Não cumprida',
};

function htmlMedidas(medidas) {
  if (medidas.length === 0) {
    return '<p>Sem medidas aplicadas a este aluno nesta ocorrência.</p>';
  }
  return `<ul>${medidas.map((medida) => `
    <li>${escapar(medida.descricao)} — prazo: ${escapar(medida.prazo ?? 'sem prazo')}
      — estado: ${escapar(ESTADOS[medida.estado] ?? medida.estado)}</li>`).join('')}
  </ul>`;
}

try {
  await iniciarPagina();
  const aluno = await api(`/api/alunos/${idDaPagina()}/historico`);
  document.getElementById('titulo').textContent = `Histórico de ${aluno.nome}`;
  document.title = `Histórico de ${aluno.nome} — Caderneta Digital`;
  document.getElementById('dados-aluno').textContent =
    `N.º de processo ${aluno.numeroProcesso} · Turma ${aluno.turma} · ${aluno.ocorrencias.length} ocorrência(s)`;

  const lista = document.getElementById('lista-ocorrencias');
  lista.innerHTML = aluno.ocorrencias.length === 0
    ? '<p>Este aluno não tem ocorrências registadas.</p>'
    : aluno.ocorrencias.map((ocorrencia) => `
      <article class="cartao">
        <h4><a href="ocorrencia.html?id=${ocorrencia.id}">${escapar(ocorrencia.dataHora)} — ${escapar(ocorrencia.local)}</a></h4>
        <p>${escapar(ocorrencia.descricao)}</p>
        <h5>Medidas</h5>
        ${htmlMedidas(ocorrencia.medidas)}
      </article>`).join('');
} catch (erro) {
  mostrarMensagem(erro.message);
}
