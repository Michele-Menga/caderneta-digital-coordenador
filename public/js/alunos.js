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

function validarContactoInput() {
  const valor = form.elements.contacto.value;
  const digitos = valor.replace(/\D/g, '');
  form.elements.contacto.setCustomValidity(
    !valor || (digitos.length >= 7 && digitos.length <= 15)
      ? ''
      : 'O contacto precisa de ter entre 7 e 15 dígitos.'
  );
}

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
    linhas.innerHTML = '<tr><td colspan="8">Não há alunos para mostrar.</td></tr>';
    return;
  }
  linhas.innerHTML = alunos.map((a) => `<tr>
    ${celula('N.º de processo', escapar(a.numeroProcesso))}
    ${celula('Nome', escapar(a.nome))}
    ${celula('BI', escapar(a.bi))}
    ${celula('Morada', escapar(a.morada))}
    ${celula('Contacto', escapar(a.contacto))}
    ${celula('Curso', `${escapar(a.curso)} (${escapar(a.tipoCurso)})`)}
    ${celula('Turma', escapar(a.turma))}
    ${celula('Acções', `<div class="botoes">
      <a href="aluno.html?id=${a.id}">Histórico</a>
      <button type="button" class="secundario so-coordenador" data-alterar="${a.id}" aria-label="Alterar aluno ${escapar(a.nome)}">Alterar</button>
      <button type="button" class="secundario so-coordenador" data-apagar="${a.id}" aria-label="Apagar aluno ${escapar(a.nome)}">Apagar</button>
    </div>`)}
  </tr>`).join('');
}

selectTipo.addEventListener('change', () => {
  carregarCursosPorTipo().catch((erro) => mostrarMensagem(erro.message, 'erro'));
});

selectCurso.addEventListener('change', () => {
  atualizarSelectTurmasForm();
});

filtro.addEventListener('change', () => carregar().catch((erro) => mostrarMensagem(erro.message, 'erro')));

form.elements.bi.addEventListener('input', () => {
  form.elements.bi.value = form.elements.bi.value.toUpperCase();
  form.elements.bi.setCustomValidity('');
  mostrarMensagem('', 'sucesso');
});
form.elements.contacto.addEventListener('input', validarContactoInput);

document.getElementById('verificar-bi').addEventListener('click', async () => {
  const bi = form.elements.bi.value.trim().toUpperCase();
  if (!/^\d{9}[A-Z]{2}\d{3}$/.test(bi)) {
    form.elements.bi.setCustomValidity('Use 9 dígitos, 2 letras maiúsculas e 3 dígitos.');
    mostrarMensagem(form.elements.bi.validationMessage, 'erro');
    return;
  }
  form.elements.bi.setCustomValidity('');
  try {
    const resultado = await api(`/api/alunos/consultar-bi/${encodeURIComponent(bi)}`);
    if (resultado.encontrado) {
      form.elements.nome.value = resultado.nome;
      if (resultado.morada) form.elements.morada.value = resultado.morada;
      mostrarMensagem(
        resultado.morada
          ? 'Nome e morada encontrados. Confirme os dados antes de gravar.'
          : 'Nome encontrado. A consulta não forneceu morada; preencha-a manualmente.',
        'sucesso'
      );
    } else {
      mostrarMensagem('BI válido; preencha os restantes dados manualmente.', 'sucesso');
    }
  } catch {
    mostrarMensagem('Não foi possível consultar o BI. Pode preencher os dados manualmente.', 'erro');
  }
});

linhas.addEventListener('click', async (evento) => {
  const btnAlterar = evento.target.closest('[data-alterar]');
  if (btnAlterar) {
    const aluno = alunos.find((a) => a.id === Number(btnAlterar.dataset.alterar));
    if (!aluno) return;
    form.elements.alunoId.value = aluno.id;
    form.elements.numeroProcesso.value = aluno.numeroProcesso;
    form.elements.nome.value = aluno.nome;
    form.elements.bi.value = aluno.bi || '';
    form.elements.morada.value = aluno.morada || '';
    form.elements.contacto.value = aluno.contacto || '';
    selectTipo.value = aluno.tipoCurso || '';
    try {
      await carregarCursosPorTipo();
      selectCurso.value = aluno.curso || '';
      atualizarSelectTurmasForm();
      selectTurmaForm.value = aluno.turmaId;
    } catch (erro) {
      mostrarMensagem(erro.message, 'erro');
      return;
    }
    document.getElementById('titulo-form').textContent = `Alterar aluno ${aluno.nome}`;
    form.elements.nome.focus();
    return;
  }

  const btnApagar = evento.target.closest('[data-apagar]');
  if (btnApagar) {
    const aluno = alunos.find((a) => a.id === Number(btnApagar.dataset.apagar));
    if (!aluno) return;
    const confirmado = await pedirConfirmacao({
      titulo: 'Apagar aluno',
      pergunta: `Tem a certeza que pretende apagar o aluno "${aluno.nome}"?`,
      detalhe: `N.º de processo: ${aluno.numeroProcesso} • Turma: ${aluno.turma}. Os vínculos a ocorrências e as medidas associadas também serão removidos. Esta acção não pode ser revertida.`,
      textoConfirmar: 'Sim, apagar aluno',
    });
    if (!confirmado) return;
    try {
      await api(`/api/alunos/${aluno.id}`, { metodo: 'DELETE' });
      if (Number(form.elements.alunoId.value) === aluno.id) form.reset();
      mostrarMensagem('Aluno eliminado com sucesso.', 'sucesso');
      await carregar();
      await carregarProximoNumero();
    } catch (erro) {
      mostrarMensagem(erro.message, 'erro');
    }
  }
});

form.addEventListener('reset', () => {
  form.elements.alunoId.value = '';
  form.elements.bi.setCustomValidity('');
  form.elements.contacto.setCustomValidity('');
  document.getElementById('titulo-form').textContent = 'Registar aluno';
  mostrarMensagem('', 'sucesso');
  setTimeout(async () => {
    selectTipo.value = '';
    try {
      await carregarCursosPorTipo();
      await carregarProximoNumero();
    } catch (erro) {
      mostrarMensagem(erro.message, 'erro');
    }
  }, 0);
});

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  validarContactoInput();
  if (!form.checkValidity()) {
    const campoInvalido = form.querySelector(':invalid');
    mostrarMensagem(campoInvalido?.validationMessage || 'Verifique os dados do formulário.', 'erro');
    return;
  }
  const botaoGravar = form.querySelector('button[type="submit"]');
  botaoGravar.disabled = true;
  const id = form.elements.alunoId.value;
  let mensagemSucesso;
  const dados = {
    numeroProcesso: form.elements.numeroProcesso.value,
    nome: form.elements.nome.value,
    bi: form.elements.bi.value.trim().toUpperCase(),
    morada: form.elements.morada.value,
    contacto: form.elements.contacto.value,
    turmaId: selectTurmaForm.value,
  };
  try {
    if (id) {
      await api(`/api/alunos/${id}`, { metodo: 'PUT', dados });
      mensagemSucesso = 'Aluno alterado com sucesso.';
    } else {
      await api('/api/alunos', { metodo: 'POST', dados });
      mensagemSucesso = 'Aluno registado com sucesso.';
    }
  } catch (erro) {
    mostrarMensagem(erro.message, 'erro');
    return;
  } finally {
    botaoGravar.disabled = false;
  }

  form.reset();
  mostrarMensagem(mensagemSucesso, 'sucesso');
  try {
    await carregar();
    await carregarProximoNumero();
  } catch (erro) {
    mostrarMensagem(erro.message, 'erro');
  }
});

try {
  await iniciarPagina();
  await carregarTurmas();
  await carregarCursosPorTipo();
  await carregarProximoNumero();
  await carregar();
} catch (erro) {
  mostrarMensagem(erro.message, 'erro');
}
