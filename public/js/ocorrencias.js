// Página de ocorrências (issue #9): lista e registo com vários alunos.
import { api, iniciarPagina, mostrarMensagem, escapar, celula } from './comum.js';

const form = document.getElementById('form-ocorrencia');
const filtro = document.getElementById('filtro-turma');
const listaAlunos = document.getElementById('lista-alunos');
const linhas = document.getElementById('linhas-ocorrencias');
const campoDataHora = form.elements.dataHora;

// Angola está em UTC+1 todo o ano, tal como a validação do servidor (RN05).
function agoraEmLuanda() {
  return new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 16);
}

function validarDataHora() {
  const valor = campoDataHora.value;
  campoDataHora.setCustomValidity(
    !valor
      ? 'Indique a data e hora da ocorrência.'
      : Number.isNaN(campoDataHora.valueAsNumber)
        ? 'Indique uma data e hora válida.'
        : valor > agoraEmLuanda()
          ? 'A data e hora não pode ser futura.'
          : ''
  );
  return campoDataHora.validity.valid;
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
  if (!validarDataHora()) {
    mostrarMensagem(campoDataHora.validationMessage);
    campoDataHora.focus();
    return;
  }
  const dados = {
    dataHora: campoDataHora.value,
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
  campoDataHora.max = agoraEmLuanda();
  campoDataHora.addEventListener('input', validarDataHora);
  await carregarAlunos();
  await carregarLista();
} catch (erro) {
  mostrarMensagem(erro.message);
}
