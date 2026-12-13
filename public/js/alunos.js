// Página de alunos (Issues #8 e #46): filtro de cursos por tipo, n.º sequencial, listar, alterar e apagar.
import { api, iniciarPagina, mostrarMensagem, escapar, celula, pedirConfirmacao } from './comum.js';

const form = document.getElementById('form-aluno');
const selectTipo = document.getElementById('tipoCurso');
const selectCurso = document.getElementById('cursoFiltro');
const selectTurmaForm = document.getElementById('turmaId');
const filtro = document.getElementById('filtro-turma');
const linhas = document.getElementById('linhas-alunos');

let alunos = [];
let todasTurmas = [];
let cursosFiltrados = [];

async function carregarProximoNumero() {
  if (form.elements.alunoId.value) return;
  const { proximo } = await api('/api/alunos/proximo-numero');
  form.elements.numeroProcesso.value = proximo;
}

function atualizarSelectTurmasForm() {
  const cursoEscolhido = selectCurso.value;
  const nomesCursosDaCategoria = new Set(cursosFiltrados.map((c) => c.nome.trim().toLowerCase()));

  const turmasDisponiveis = todasTurmas.filter((t) => {
    const cursoTurma = String(t.curso || '').trim().toLowerCase();
    if (cursoEscolhido) return cursoTurma === cursoEscolhido.trim().toLowerCase();
    if (selectTipo.value) return nomesCursosDaCategoria.has(cursoTurma);
    return true;
  });

  const opcoes = turmasDisponiveis
    .map((t) => `<option value="${t.id}">${escapar(t.nome)} — ${escapar(t.curso)} (${escapar(t.ano_lectivo)})</option>`)
    .join('');
  selectTurmaForm.innerHTML = `<option value="">Escolha a turma</option>${opcoes}`;
}

async function carregarCursosPorTipo() {
  const tipo = selectTipo.value;
  cursosFiltrados = await api(tipo ? `/api/cursos?tipo=${encodeURIComponent(tipo)}` : '/api/cursos');
  const opcoes = cursosFiltrados
    .map((c) => `<option value="${escapar(c.nome)}">${escapar(c.nome)} (${escapar(c.tipo)})</option>`)
    .join('');
  selectCurso.innerHTML = `<option value="">Todos os cursos${tipo ? ` (${escapar(tipo)})` : ''}</option>${opcoes}`;
  atualizarSelectTurmasForm();
}

async function carregarTurmas() {
  todasTurmas = await api('/api/turmas');
  const opcoes = todasTurmas
    .map((t) => `<option value="${t.id}">${escapar(t.nome)} — ${escapar(t.curso)} (${escapar(t.ano_lectivo)})</option>`)
    .join('');
  filtro.innerHTML = `<option value="">Todas as turmas</option>${opcoes}`;
  atualizarSelectTurmasForm();
}

async function carregar() {
  const turma = filtro.value;
  alunos = await api(turma ? `/api/alunos?turma=${turma}` : '/api/alunos');
  if (alunos.length === 0) {
    linhas.innerHTML = '<tr><td colspan="5">Não há alunos para mostrar.</td></tr>';
    return;
  }
  linhas.innerHTML = alunos.map((a) => `<tr>
    ${celula('N.º de processo', escapar(a.numeroProcesso))}
    ${celula('Nome', escapar(a.nome))}
    ${celula('Curso', `${escapar(a.curso)} (${escapar(a.tipoCurso)})`)}
    ${celula('Turma', escapar(a.turma))}
    ${celula('Acções', `<div class="botoes">
      <button type="button" class="secundario so-coordenador" data-alterar="${a.id}" aria-label="Alterar aluno ${escapar(a.nome)}">Alterar</button>
      <button type="button" class="secundario so-coordenador" data-apagar="${a.id}" aria-label="Apagar aluno ${escapar(a.nome)}">Apagar</button>
    </div>`)}
  </tr>`).join('');
}

selectTipo.addEventListener('change', () => {
  carregarCursosPorTipo().catch((erro) => mostrarMensagem(erro.message));
});

selectCurso.addEventListener('change', () => {
  atualizarSelectTurmasForm();
});

filtro.addEventListener('change', () => carregar().catch((erro) => mostrarMensagem(erro.message)));

linhas.addEventListener('click', async (evento) => {
  const btnAlterar = evento.target.closest('[data-alterar]');
  if (btnAlterar) {
    const aluno = alunos.find((a) => a.id === Number(btnAlterar.dataset.alterar));
    form.elements.alunoId.value = aluno.id;
    form.elements.numeroProcesso.value = aluno.numeroProcesso;
    form.elements.nome.value = aluno.nome;
    selectTipo.value = '';
    await carregarCursosPorTipo();
    selectCurso.value = '';
    atualizarSelectTurmasForm();
    selectTurmaForm.value = aluno.turmaId;
    document.getElementById('titulo-form').textContent = `Alterar aluno ${aluno.nome}`;
    form.elements.nome.focus();
    return;
  }

  const btnApagar = evento.target.closest('[data-apagar]');
  if (btnApagar) {
    const aluno = alunos.find((a) => a.id === Number(btnApagar.dataset.apagar));
    const confirmado = await pedirConfirmacao({
      titulo: 'Apagar aluno',
      pergunta: `Tem a certeza que pretende apagar o aluno "${aluno.nome}"?`,
      detalhe: `N.º de processo: ${aluno.numeroProcesso} • Turma: ${aluno.turma}. Esta acção não pode ser revertida.`,
      textoConfirmar: 'Sim, apagar aluno',
    });
    if (!confirmado) return;
    try {
      await api(`/api/alunos/${aluno.id}`, { metodo: 'DELETE' });
      if (Number(form.elements.alunoId.value) === aluno.id) form.reset();
      mostrarMensagem('Aluno apagado.', 'sucesso');
      await carregar();
      await carregarProximoNumero();
    } catch (erro) {
      mostrarMensagem(erro.message);
    }
  }
});

form.addEventListener('reset', () => {
  form.elements.alunoId.value = '';
  document.getElementById('titulo-form').textContent = 'Registar aluno';
  setTimeout(async () => {
    selectTipo.value = '';
    await carregarCursosPorTipo().catch(() => {});
    await carregarProximoNumero().catch(() => {});
  }, 0);
});

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const id = form.elements.alunoId.value;
  const dados = {
    numeroProcesso: form.elements.numeroProcesso.value,
    nome: form.elements.nome.value,
    turmaId: selectTurmaForm.value,
  };
  try {
    if (id) {
      await api(`/api/alunos/${id}`, { metodo: 'PUT', dados });
      form.reset();
      mostrarMensagem('Aluno alterado.', 'sucesso');
    } else {
      const criado = await api('/api/alunos', { metodo: 'POST', dados });
      form.reset();
      mostrarMensagem(`Aluno registado com o n.º de processo ${criado.numeroProcesso}.`, 'sucesso');
    }
    await carregar();
    await carregarProximoNumero();
  } catch (erro) {
    mostrarMensagem(erro.message);
  }
});

try {
  await iniciarPagina();
  await carregarTurmas();
  await carregarCursosPorTipo();
  await carregarProximoNumero();
  await carregar();
} catch (erro) {
  mostrarMensagem(erro.message);
}
