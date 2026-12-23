// Resumo de ocorrências por turma num período (issue #14, cenário 3).
import { api, iniciarPagina, mostrarMensagem, escapar, celula } from './comum.js';

const form = document.getElementById('form-resumo');
const linhas = document.getElementById('linhas-resumo');

async function carregar() {
  const de = form.elements.de.value;
  const ate = form.elements.ate.value;
  const resumo = await api(`/api/resumo?de=${encodeURIComponent(de)}&ate=${encodeURIComponent(ate)}`);
  document.getElementById('legenda-resumo').textContent = `Ocorrências por turma, de ${de} até ${ate}`;
  linhas.innerHTML = resumo.length === 0
    ? '<tr><td colspan="4">Não há turmas registadas.</td></tr>'
    : resumo.map((t) => `<tr>
      ${celula('Turma', escapar(t.nome))}
      ${celula('Ano lectivo', escapar(t.anoLectivo))}
      ${celula('N.º de ocorrências', t.ocorrencias)}
      ${celula('N.º de alunos envolvidos', t.alunos)}
    </tr>`).join('');
}

form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  carregar().catch((erro) => mostrarMensagem(erro.message));
});

try {
  await iniciarPagina();
  const { dataMinima } = await api('/api/resumo/limites');
  if (dataMinima) {
    form.elements.de.min = dataMinima;
    form.elements.ate.min = dataMinima;
  }

  // Por omissão: do primeiro dia do mês actual até hoje.
  const hoje = new Date();
  const local = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  form.elements.de.value = local(new Date(hoje.getFullYear(), hoje.getMonth(), 1));
  form.elements.ate.value = local(hoje);
  await carregar();
} catch (erro) {
  mostrarMensagem(erro.message);
}