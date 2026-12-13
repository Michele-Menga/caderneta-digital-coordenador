import { api, escapar, celula, mostrarMensagem, iniciarPagina } from './comum.js';

const form = document.getElementById('form-turma');
const inputId = document.getElementById('turma-id');
const inputNome = document.getElementById('nome');
const inputCurso = document.getElementById('curso');
const inputClasse = document.getElementById('classe');
const selectTurno = document.getElementById('turno');
const inputAno = document.getElementById('ano_lectivo');
const tituloForm = document.getElementById('titulo-form');
const btnGuardar = document.getElementById('btn-guardar');
const btnCancelar = document.getElementById('btn-cancelar');
const corpoTabela = document.getElementById('corpo-turmas');

let turmasCache = [];

function limparFormulario() {
  inputId.value = '';
  form.reset();
  inputAno.value = '2026/2027';
  tituloForm.textContent = 'Registar nova turma';
  btnGuardar.textContent = 'Guardar turma';
  btnCancelar.hidden = true;
}

function preencherEdicao(turma) {
  inputId.value = turma.id;
  inputNome.value = turma.nome;
  inputCurso.value = turma.curso;
  inputClasse.value = turma.classe;
  selectTurno.value = turma.turno;
  inputAno.value = turma.ano_lectivo;
  tituloForm.textContent = `Alterar turma: ${turma.nome} (${turma.ano_lectivo})`;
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
          <button type="button" class="secundario btn-editar" data-id="${t.id}">Alterar</button>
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
    curso: inputCurso.value,
    classe: inputClasse.value,
    turno: selectTurno.value,
    ano_lectivo: inputAno.value,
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
await carregarTurmas();
