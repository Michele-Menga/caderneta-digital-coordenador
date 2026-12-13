// Página de alunos (issue #8): n.º sequencial automático, listar, alterar e apagar.
import { api, iniciarPagina, mostrarMensagem, escapar, celula } from './comum.js';

const form = document.getElementById('form-aluno');
const filtro = document.getElementById('filtro-turma');
const linhas = document.getElementById('linhas-alunos');
const estadoConsultaBi = document.getElementById('estado-consulta-bi');
const tipoCurso = form.elements.tipoCurso;
let alunos = [];
let turmas = [];

function tipoDaTurma(turma) {
  return turma.tipo || turma.tipoCurso || turma.cursoTipo || turma.curso?.tipo || '';
}

function validarContactoInput() {
  const valor = form.elements.contacto.value;
  const digitos = valor.replace(/\D/g, '');
  form.elements.contacto.setCustomValidity(
    !valor || (digitos.length >= 7 && digitos.length <= 15)
      ? ''
      : 'O contacto precisa de ter entre 7 e 15 dígitos.'
  );
}

function actualizarOpcoesTurma(turmaSelecionada = form.elements.turmaId.value) {
  const tipoSelecionado = tipoCurso.value;
  const temTipos = turmas.some((turma) => tipoDaTurma(turma));
  const turmasVisiveis = tipoSelecionado && temTipos
    ? turmas.filter((turma) => tipoDaTurma(turma) === tipoSelecionado)
    : turmas;
  const opcoes = turmasVisiveis
    .map((turma) => `<option value="${turma.id}">${escapar(turma.nome)} (${escapar(turma.anoLectivo)})</option>`)
    .join('');
  form.elements.turmaId.innerHTML = `<option value="">Escolha a turma</option>${opcoes}`;
  if (turmasVisiveis.some((turma) => String(turma.id) === String(turmaSelecionada))) {
    form.elements.turmaId.value = turmaSelecionada;
  }
  if (tipoSelecionado && !temTipos) {
    document.getElementById('ajuda-tipo-curso').textContent =
      'A API de turmas ainda não fornece «tipo»; a lista mantém todas as turmas até esse campo estar disponível.';
  } else {
    document.getElementById('ajuda-tipo-curso').textContent =
      'O filtro usa o campo «tipo» quando a API de turmas o disponibilizar.';
  }
}

async function carregarProximoNumero() {
  if (form.elements.alunoId.value) return;
  const { proximo } = await api('/api/alunos/proximo-numero');
  form.elements.numeroProcesso.value = proximo;
}

async function carregarTurmas() {
  turmas = await api('/api/turmas');
  actualizarOpcoesTurma();
  filtro.innerHTML = `<option value="">Todas as turmas</option>${turmas.map((turma) =>
    `<option value="${turma.id}">${escapar(turma.nome)} (${escapar(turma.anoLectivo)})</option>`
  ).join('')}`;
}

async function carregar() {
  const turma = filtro.value;
  alunos = await api(turma ? `/api/alunos?turma=${turma}` : '/api/alunos');
  if (alunos.length === 0) {
    linhas.innerHTML = '<tr><td colspan="7">Não há alunos para mostrar.</td></tr>';
    return;
  }
  linhas.innerHTML = alunos.map((a) => `<tr>
    ${celula('N.º de processo', escapar(a.numeroProcesso))}
    ${celula('Nome', escapar(a.nome))}
    ${celula('BI', escapar(a.bi))}
    ${celula('Morada', escapar(a.morada))}
    ${celula('Contacto', escapar(a.contacto))}
    ${celula('Turma', escapar(a.turma))}
    ${celula('Acções', `<div class="botoes">
      <button type="button" class="secundario so-coordenador" data-alterar="${a.id}" aria-label="Alterar aluno ${escapar(a.nome)}">Alterar</button>
      <button type="button" class="secundario so-coordenador" data-apagar="${a.id}" aria-label="Apagar aluno ${escapar(a.nome)}">Apagar</button>
    </div>`)}
  </tr>`).join('');
}

filtro.addEventListener('change', () => carregar().catch((erro) => mostrarMensagem(erro.message)));
tipoCurso.addEventListener('change', () => actualizarOpcoesTurma());

form.elements.bi.addEventListener('input', () => {
  form.elements.bi.value = form.elements.bi.value.toUpperCase();
  form.elements.bi.setCustomValidity('');
  estadoConsultaBi.textContent = '';
});
form.elements.contacto.addEventListener('input', validarContactoInput);

document.getElementById('verificar-bi').addEventListener('click', async () => {
  const bi = form.elements.bi.value.trim().toUpperCase();
  if (!/^\d{9}[A-Z]{2}\d{3}$/.test(bi)) {
    form.elements.bi.setCustomValidity('Use 9 dígitos, 2 letras maiúsculas e 3 dígitos.');
    form.elements.bi.reportValidity();
    return;
  }
  form.elements.bi.setCustomValidity('');
  estadoConsultaBi.textContent = 'A consultar o registo...';
  try {
    const resultado = await api(`/api/alunos/consultar-bi/${encodeURIComponent(bi)}`);
    if (resultado.encontrado) {
      form.elements.nome.value = resultado.nome;
      if (resultado.morada) form.elements.morada.value = resultado.morada;
      estadoConsultaBi.textContent = resultado.morada
        ? 'Nome e morada encontrados; confirme os dados antes de gravar.'
        : 'Nome encontrado; a consulta não forneceu morada. Preencha-a manualmente.';
    } else {
      estadoConsultaBi.textContent = 'BI válido; preencha os restantes dados manualmente.';
    }
  } catch {
    estadoConsultaBi.textContent = 'BI válido; preencha os restantes dados manualmente.';
  }
});

linhas.addEventListener('click', async (evento) => {
  const btnAlterar = evento.target.closest('[data-alterar]');
  if (btnAlterar) {
    const aluno = alunos.find((a) => a.id === Number(btnAlterar.dataset.alterar));
    form.elements.alunoId.value = aluno.id;
    form.elements.numeroProcesso.value = aluno.numeroProcesso;
    form.elements.nome.value = aluno.nome;
    form.elements.bi.value = aluno.bi || '';
    form.elements.morada.value = aluno.morada || '';
    form.elements.contacto.value = aluno.contacto || '';
    const turma = turmas.find((item) => item.id === aluno.turmaId);
    tipoCurso.value = tipoDaTurma(turma || {});
    actualizarOpcoesTurma(aluno.turmaId);
    form.elements.turmaId.value = aluno.turmaId;
    document.getElementById('titulo-form').textContent = `Alterar aluno ${aluno.nome}`;
    form.elements.nome.focus();
    return;
  }

  const btnApagar = evento.target.closest('[data-apagar]');
  if (btnApagar) {
    const aluno = alunos.find((a) => a.id === Number(btnApagar.dataset.apagar));
    if (!confirm(`Tem a certeza que pretende apagar o aluno "${aluno.nome}" (n.º ${aluno.numeroProcesso})?`)) return;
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
  estadoConsultaBi.textContent = '';
  form.elements.bi.setCustomValidity('');
  form.elements.contacto.setCustomValidity('');
  document.getElementById('titulo-form').textContent = 'Registar aluno';
  tipoCurso.value = '';
  actualizarOpcoesTurma('');
  setTimeout(() => carregarProximoNumero().catch((erro) => mostrarMensagem(erro.message)), 0);
});

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  validarContactoInput();
  if (!form.reportValidity()) return;
  const botaoGravar = form.querySelector('button[type="submit"]');
  botaoGravar.disabled = true;
  const id = form.elements.alunoId.value;
  const dados = {
    numeroProcesso: form.elements.numeroProcesso.value,
    nome: form.elements.nome.value,
    bi: form.elements.bi.value.trim().toUpperCase(),
    morada: form.elements.morada.value,
    contacto: form.elements.contacto.value,
    turmaId: form.elements.turmaId.value,
  };
  try {
    if (id) {
      await api(`/api/alunos/${id}`, { metodo: 'PUT', dados });
    } else {
      await api('/api/alunos', { metodo: 'POST', dados });
    }
  } catch (erro) {
    const mensagem = erro.status === 409
      && erro.message.startsWith('Este aluno já está inscrito na turma ')
      ? erro.message
      : `Falha ao gravar: ${erro.message}`;
    mostrarMensagem(mensagem);
    return;
  } finally {
    botaoGravar.disabled = false;
  }

  form.reset();
  mostrarMensagem('Mensagem gravada com sucesso.', 'sucesso');
  try {
    await carregar();
    await carregarProximoNumero();
  } catch (erro) {
    mostrarMensagem(`Mensagem gravada com sucesso, mas não foi possível atualizar a lista: ${erro.message}`, 'sucesso');
  }
});

try {
  await iniciarPagina();
  await carregarTurmas();
  await carregarProximoNumero();
  await carregar();
} catch (erro) {
  mostrarMensagem(erro.message);
}
