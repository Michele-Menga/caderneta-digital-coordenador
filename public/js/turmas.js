import { api, escapar, celula, mostrarMensagem, iniciarPagina, pedirConfirmacao } from './comum.js';

const form = document.getElementById('form-turma');
const inputId = document.getElementById('turma-id');
const inputNome = document.getElementById('nome');
const selectCurso = document.getElementById('curso');
const inputClasse = document.getElementById('classe');
const selectTurno = document.getElementById('turno');
const selectAno = document.getElementById('ano_lectivo');
const tituloForm = document.getElementById('titulo-form');
const btnGuardar = document.getElementById('btn-guardar');
const btnCancelar = document.getElementById('btn-cancelar');
const corpoTabela = document.getElementById('corpo-turmas');

const ANO_CORRENTE = `${new Date().getFullYear()}/${new Date().getFullYear() + 1}`;
let turmasCache = [];

function preencherAnoCorrente() {
  selectAno.innerHTML = `<option value="${ANO_CORRENTE}">${ANO_CORRENTE}</option>`;
  selectAno.value = ANO_CORRENTE;
}

async function carregarCursosSelect() {
  const cursos = await api('/api/cursos');
  if (cursos.length === 0) {
    selectCurso.innerHTML = '<option value="">Sem cursos registados (crie um na aba Cursos)</option>';
    return;
  }
  selectCurso.innerHTML = cursos
    .map((c) => `<option value="${escapar(c.nome)}">${escapar(c.nome)} (${escapar(c.tipo)})</option>`)
    .join('');
}

function limparFormulario() {
  inputId.value = '';
  form.reset();
  preencherAnoCorrente();
  tituloForm.textContent = 'Registar nova turma';
  btnGuardar.textContent = 'Guardar turma';
  btnCancelar.hidden = true;
}

function preencherEdicao(turma) {
  inputId.value = turma.id;
  inputNome.value = turma.nome;
  if (![...selectCurso.options].some((o) => o.value === turma.curso)) {
    selectCurso.insertAdjacentHTML('beforeend', `<option value="${escapar(turma.curso)}">${escapar(turma.curso)}</option>`);
  }
  selectCurso.value = turma.curso;
  inputClasse.value = turma.classe;
  selectTurno.value = turma.turno;
  preencherAnoCorrente();
  tituloForm.textContent = `Alterar turma: ${turma.nome} (${ANO_CORRENTE})`;
  btnGuardar.textContent = 'Guardar alterações';
  btnCancelar.hidden = false;
  inputNome.focus();
}

function desenharTabela(turmas) {
  if (turmas.length === 0) {
    corpoTabela.innerHTML = '<tr><td colspan="6">Ainda não existem turmas registadas.</td></tr>';
    return;
  }

  corpoTabela.innerHTML = turmas
    .map(
      (t) => `<tr>
        ${celula('Nome', escapar(t.nome))}
        ${celula('Curso', escapar(t.curso))}
        ${celula('Classe', escapar(t.classe))}
        ${celula('Turno', escapar(t.turno))}
        ${celula('Ano lectivo', escapar(t.ano_lectivo))}
        <td data-rotulo="Acções" class="so-coordenador">
          <div class="botoes">
            <button type="button" class="secundario btn-editar" data-id="${t.id}">Alterar</button>
            <button type="button" class="secundario btn-eliminar" data-id="${t.id}">Eliminar</button>
          </div>
        </td>
      </tr>`
    )
    .join('');

  corpoTabela.querySelectorAll('.btn-editar').forEach((botao) => {
    botao.addEventListener('click', () => {
      const id = Number(botao.dataset.id);
      const turma = turmasCache.find((item) => item.id === id);
      if (turma) preencherEdicao(turma);
    });
  });

  corpoTabela.querySelectorAll('.btn-eliminar').forEach((botao) => {
    botao.addEventListener('click', async () => {
      const id = Number(botao.dataset.id);
      const turma = turmasCache.find((item) => item.id === id);
      if (!turma) return;
      const confirmado = await pedirConfirmacao({
        titulo: 'Eliminar turma',
        pergunta: `Deseja realmente eliminar a turma "${turma.nome}"?`,
        detalhe: `Curso: ${turma.curso} • Classe: ${turma.classe} • Turno: ${turma.turno} (${turma.ano_lectivo}). Esta acção é permanente.`,
        textoConfirmar: 'Sim, eliminar turma',
      });
      if (!confirmado) return;
      try {
        await api(`/api/turmas/${id}`, { metodo: 'DELETE' });
        if (Number(inputId.value) === id) limparFormulario();
        mostrarMensagem('Turma eliminada com sucesso.', 'sucesso');
        await carregarTurmas();
      } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
      }
    });
  });
}

async function carregarTurmas() {
  turmasCache = await api('/api/turmas');
  desenharTabela(turmasCache);
}

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const id = inputId.value;
  const dados = {
    nome: inputNome.value,
    curso: selectCurso.value,
    classe: inputClasse.value,
    turno: selectTurno.value,
    ano_lectivo: selectAno.value,
  };

  try {
    if (id) {
      await api(`/api/turmas/${id}`, { metodo: 'PUT', dados });
      mostrarMensagem('Turma alterada com sucesso.', 'sucesso');
    } else {
      await api('/api/turmas', { metodo: 'POST', dados });
      mostrarMensagem('Turma registada com sucesso.', 'sucesso');
    }
    limparFormulario();
    await carregarTurmas();
  } catch (erro) {
    mostrarMensagem(erro.message, 'erro');
  }
});

btnCancelar.addEventListener('click', () => {
  limparFormulario();
  mostrarMensagem('', 'sucesso');
});

await iniciarPagina();
preencherAnoCorrente();
await carregarCursosSelect();
await carregarTurmas();
