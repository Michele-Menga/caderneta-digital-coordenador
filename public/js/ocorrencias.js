// Página de ocorrências (issue #9): lista e registo com vários alunos.
import { api, iniciarPagina, mostrarMensagem, escapar, celula } from './comum.js';

const form = document.getElementById('form-ocorrencia');
const filtro = document.getElementById('filtro-turma');
const listaAlunos = document.getElementById('lista-alunos');
const linhas = document.getElementById('linhas-ocorrencias');

// Não deixa escolher datas futuras no calendário (o servidor também verifica: RN05).
function agoraLocal() {
  const agora = new Date();
  return new Date(agora.getTime() - agora.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

async function carregarAlunos() {
  const [turmas, alunos] = await Promise.all([api('/api/turmas'), api('/api/alunos')]);
  filtro.innerHTML = '<option value="">Todas as turmas</option>'
    + turmas.map((t) => `<option value="${t.id}">${escapar(t.nome)}</option>`).join('');
  listaAlunos.innerHTML = alunos.map((a) => `
    <label data-turma="${a.turmaId}">
      <input type="checkbox" name="alunos" value="${a.id}">
      ${escapar(a.numeroProcesso)} — ${escapar(a.nome)} (${escapar(a.turma)})
    </label>`).join('');
}

// O filtro esconde os alunos de outras turmas, mas nunca esconde um aluno já marcado.
filtro.addEventListener('change', () => {
  listaAlunos.querySelectorAll('label').forEach((rotulo) => {
    const marcado = rotulo.querySelector('input').checked;
    rotulo.hidden = Boolean(filtro.value) && rotulo.dataset.turma !== filtro.value && !marcado;
  });
});

async function carregarLista() {
  const ocorrencias = await api('/api/ocorrencias');
  if (ocorrencias.length === 0) {
    linhas.innerHTML = '<tr><td colspan="4">Ainda não há ocorrências registadas.</td></tr>';
    return;
  }
  linhas.innerHTML = ocorrencias.map((o) => `<tr>
    ${celula('Data e hora', escapar(o.dataHora))}
    ${celula('Local', escapar(o.local))}
    ${celula('Alunos', o.numAlunos)}
    ${celula('Detalhe', `<a href="ocorrencia.html?id=${o.id}" aria-label="Abrir ocorrência de ${escapar(o.dataHora)}">Abrir</a>`)}
  </tr>`).join('');
}

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const dados = {
    dataHora: form.elements.dataHora.value,
    local: form.elements.local.value,
    descricao: form.elements.descricao.value,
    alunos: [...form.querySelectorAll('input[name="alunos"]:checked')].map((c) => Number(c.value)),
  };
  try {
    const { id } = await api('/api/ocorrencias', { metodo: 'POST', dados });
    window.location.href = `ocorrencia.html?id=${id}`;
  } catch (erro) {
    mostrarMensagem(erro.message);
  }
});

try {
  await iniciarPagina();
  form.elements.dataHora.max = agoraLocal();
  await carregarAlunos();
  await carregarLista();
} catch (erro) {
  mostrarMensagem(erro.message);
}
