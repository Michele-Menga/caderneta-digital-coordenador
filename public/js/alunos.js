// Página de alunos (issue #8): n.º sequencial automático, listar, alterar e apagar.
import { api, iniciarPagina, mostrarMensagem, escapar, celula } from './comum.js';

const form = document.getElementById('form-aluno');
const filtro = document.getElementById('filtro-turma');
const linhas = document.getElementById('linhas-alunos');
let alunos = [];

async function carregarProximoNumero() {
  if (form.elements.alunoId.value) return;
  const { proximo } = await api('/api/alunos/proximo-numero');
  form.elements.numeroProcesso.value = proximo;
}

async function carregarTurmas() {
  const turmas = await api('/api/turmas');
  const opcoes = turmas.map((t) => `<option value="${t.id}">${escapar(t.nome)} (${escapar(t.anoLectivo)})</option>`).join('');
  form.elements.turmaId.innerHTML = `<option value="">Escolha a turma</option>${opcoes}`;
  filtro.innerHTML = `<option value="">Todas as turmas</option>${opcoes}`;
}

async function carregar() {
  const turma = filtro.value;
  alunos = await api(turma ? `/api/alunos?turma=${turma}` : '/api/alunos');
  if (alunos.length === 0) {
    linhas.innerHTML = '<tr><td colspan="4">Não há alunos para mostrar.</td></tr>';
    return;
  }
  linhas.innerHTML = alunos.map((a) => `<tr>
    ${celula('N.º de processo', escapar(a.numeroProcesso))}
    ${celula('Nome', escapar(a.nome))}
    ${celula('Turma', escapar(a.turma))}
    ${celula('Acções', `<div class="botoes">
      <button type="button" class="secundario so-coordenador" data-alterar="${a.id}" aria-label="Alterar aluno ${escapar(a.nome)}">Alterar</button>
      <button type="button" class="secundario so-coordenador" data-apagar="${a.id}" aria-label="Apagar aluno ${escapar(a.nome)}">Apagar</button>
    </div>`)}
  </tr>`).join('');
}

filtro.addEventListener('change', () => carregar().catch((erro) => mostrarMensagem(erro.message)));

linhas.addEventListener('click', async (evento) => {
  const btnAlterar = evento.target.closest('[data-alterar]');
  if (btnAlterar) {
    const aluno = alunos.find((a) => a.id === Number(btnAlterar.dataset.alterar));
    form.elements.alunoId.value = aluno.id;
    form.elements.numeroProcesso.value = aluno.numeroProcesso;
    form.elements.nome.value = aluno.nome;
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
  document.getElementById('titulo-form').textContent = 'Registar aluno';
  setTimeout(() => carregarProximoNumero().catch(() => {}), 0);
});

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const id = form.elements.alunoId.value;
  const dados = {
    numeroProcesso: form.elements.numeroProcesso.value,
    nome: form.elements.nome.value,
    turmaId: form.elements.turmaId.value,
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
  await carregarProximoNumero();
  await carregar();
} catch (erro) {
  mostrarMensagem(erro.message);
}
