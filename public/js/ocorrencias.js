// Página de ocorrências (issue #9): validações completas, pesquisa, edição, estado e eliminação com confirmação.
import { api, iniciarPagina, mostrarMensagem, escapar, celula, confirmarAccao } from './comum.js';

const form = document.getElementById('form-ocorrencia');
const tituloForm = document.getElementById('titulo-form');
const btnGravar = document.getElementById('btn-gravar');
const filtro = document.getElementById('filtro-turma');
const pesquisaAluno = document.getElementById('pesquisa-aluno');
const listaAlunos = document.getElementById('lista-alunos');
const linhas = document.getElementById('linhas-ocorrencias');
const campoDescricao = document.getElementById('descricao');
const contadorDescricao = document.getElementById('contador-descricao');
const campoDataPt = document.getElementById('dataPt');
const seletorCalendario = document.getElementById('seletorCalendario');
const campoHoraPt = document.getElementById('horaPt');

const ESTADOS = { pendente: 'Pendente', resolvida: 'Resolvida' };
let ocorrencias = [];
let gravando = false;

function agoraLocal() {
  const agora = new Date();
  return new Date(agora.getTime() - agora.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

function atualizarContador() {
  contadorDescricao.textContent = String(campoDescricao.value.trim().length);
}

campoDescricao.addEventListener('input', atualizarContador);

// Máscara automática dd/mm/aaaa enquanto o utilizador digita
campoDataPt.addEventListener('input', () => {
  const digitos = campoDataPt.value.replace(/\D/g, '').slice(0, 8);
  if (digitos.length <= 2) {
    campoDataPt.value = digitos;
  } else if (digitos.length <= 4) {
    campoDataPt.value = `${digitos.slice(0, 2)}/${digitos.slice(2)}`;
  } else {
    campoDataPt.value = `${digitos.slice(0, 2)}/${digitos.slice(2, 4)}/${digitos.slice(4)}`;
  }
  const iso = dataPtParaIso(campoDataPt.value);
  if (iso) seletorCalendario.value = iso;
});

seletorCalendario.addEventListener('change', () => {
  if (!seletorCalendario.value) return;
  const [ano, mes, dia] = seletorCalendario.value.split('-');
  campoDataPt.value = `${dia}/${mes}/${ano}`;
});

// Máscara automática hh:mm
campoHoraPt.addEventListener('input', () => {
  const digitos = campoHoraPt.value.replace(/\D/g, '').slice(0, 4);
  if (digitos.length <= 2) {
    campoHoraPt.value = digitos;
  } else {
    campoHoraPt.value = `${digitos.slice(0, 2)}:${digitos.slice(2)}`;
  }
});

function dataPtParaIso(valorPt) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(valorPt.trim());
  if (!m) return null;
  const dia = Number(m[1]);
  const mes = Number(m[2]);
  const ano = Number(m[3]);
  const d = new Date(Date.UTC(ano, mes - 1, dia));
  const valida = d.getUTCFullYear() === ano && d.getUTCMonth() === mes - 1 && d.getUTCDate() === dia;
  return valida ? `${m[3]}-${m[2]}-${m[1]}` : null;
}

function horaPtValida(valorHora) {
  const m = /^(\d{2}):(\d{2})$/.exec(valorHora.trim());
  if (!m) return false;
  const h = Number(m[1]);
  const min = Number(m[2]);
  return h >= 0 && h <= 23 && min >= 0 && min <= 59;
}

async function carregarAlunos() {
  const [turmas, alunos] = await Promise.all([api('/api/turmas'), api('/api/alunos')]);
  filtro.innerHTML = '<option value="">Todas as turmas</option>'
    + turmas.map((t) => `<option value="${t.id}">${escapar(t.nome)}</option>`).join('');
  listaAlunos.innerHTML = alunos.map((a) => `
    <label data-turma="${a.turmaId}" data-numero="${escapar(String(a.numeroProcesso).toLowerCase())}" data-nome="${escapar(a.nome.toLowerCase())}">
      <input type="checkbox" name="alunos" value="${a.id}">
      ${escapar(a.numeroProcesso)} — ${escapar(a.nome)} (${escapar(a.turma)})
    </label>`).join('');
}

function filtrarAlunos() {
  const turmaEscolhida = filtro.value;
  const termo = pesquisaAluno.value.trim().toLowerCase();

  listaAlunos.querySelectorAll('label').forEach((rotulo) => {
    const marcado = rotulo.querySelector('input').checked;
    if (marcado) {
      rotulo.hidden = false;
      return;
    }

    const correspondeTurma = !turmaEscolhida || rotulo.dataset.turma === turmaEscolhida;
    const correspondePesquisa = !termo
      || rotulo.dataset.numero.includes(termo)
      || rotulo.dataset.nome.includes(termo);

    rotulo.hidden = !(correspondeTurma && correspondePesquisa);
  });
}

filtro.addEventListener('change', filtrarAlunos);
pesquisaAluno.addEventListener('input', filtrarAlunos);
listaAlunos.addEventListener('change', filtrarAlunos);

function celulaEstado(o) {
  const opcoes = Object.entries(ESTADOS).map(([valor, nome]) =>
    `<option value="${valor}"${valor === o.estado ? ' selected' : ''}>${nome}</option>`
  ).join('');

  return `<span class="so-direccao">${ESTADOS[o.estado] ?? 'Pendente'}</span>
    <select class="so-coordenador" data-estado-ocorrencia="${o.id}" aria-label="Estado da ocorrência de ${escapar(o.dataHora)}">${opcoes}</select>`;
}

async function carregarLista() {
  ocorrencias = await api('/api/ocorrencias');
  if (ocorrencias.length === 0) {
    linhas.innerHTML = '<tr><td colspan="5">Ainda não há ocorrências registadas.</td></tr>';
    return;
  }
  linhas.innerHTML = ocorrencias.map((o) => `<tr>
    ${celula('Data e hora', escapar(o.dataHora))}
    ${celula('Local', escapar(o.local))}
    ${celula('Alunos', o.numAlunos)}
    ${celula('Estado', celulaEstado(o))}
    ${celula('Acções', `<div class="botoes">
      <a href="ocorrencia.html?id=${o.id}" aria-label="Abrir ocorrência de ${escapar(o.dataHora)}">Abrir</a>
      <button type="button" class="secundario so-coordenador" data-alterar="${o.id}" aria-label="Editar ocorrência de ${escapar(o.dataHora)}">Editar</button>
      <button type="button" class="secundario so-coordenador" data-apagar="${o.id}" aria-label="Apagar ocorrência de ${escapar(o.dataHora)}">Apagar</button>
    </div>`)}
  </tr>`).join('');
}

function preencherFormularioParaEdicao(o) {
  form.elements.ocorrenciaId.value = o.id;
  const [dataIso, horaIso] = (o.dataHoraIso || '').split('T');
  if (dataIso) {
    const [ano, mes, dia] = dataIso.split('-');
    campoDataPt.value = `${dia}/${mes}/${ano}`;
    seletorCalendario.value = dataIso;
  }
  campoHoraPt.value = horaIso || '';
  form.elements.local.value = o.local;
  form.elements.estado.value = o.estado || 'pendente';
  campoDescricao.value = o.descricao || '';
  atualizarContador();

  const idsSelecionados = new Set((o.alunosIds || []).map(Number));
  listaAlunos.querySelectorAll('input[name="alunos"]').forEach((cb) => {
    cb.checked = idsSelecionados.has(Number(cb.value));
  });
  filtro.value = '';
  pesquisaAluno.value = '';
  filtrarAlunos();

  tituloForm.textContent = `Editar ocorrência de ${o.dataHora}`;
  btnGravar.textContent = 'Guardar alterações';
  campoDataPt.focus();
}

// Mudança rápida de estado na tabela (Pendente / Resolvida)
linhas.addEventListener('change', async (evento) => {
  const seletor = evento.target.closest('[data-estado-ocorrencia]');
  if (!seletor) return;
  const idOcorrencia = Number(seletor.dataset.estadoOcorrencia);
  const novoEstado = seletor.value;
  const nomeEstado = ESTADOS[novoEstado] || novoEstado;

  try {
    await api(`/api/ocorrencias/${idOcorrencia}/estado`, {
      metodo: 'PATCH',
      dados: { estado: novoEstado },
    });
    mostrarMensagem(`Estado da ocorrência alterado para «${nomeEstado}».`, 'sucesso');
    await carregarLista();
  } catch (erro) {
    mostrarMensagem(erro.message);
    await carregarLista();
  }
});

// Cliques nos botões Editar e Apagar na tabela
linhas.addEventListener('click', async (evento) => {
  const botaoEditar = evento.target.closest('[data-alterar]');
  if (botaoEditar) {
    const ocorrencia = ocorrencias.find((o) => o.id === Number(botaoEditar.dataset.alterar));
    if (ocorrencia) preencherFormularioParaEdicao(ocorrencia);
    return;
  }

  const botaoApagar = evento.target.closest('[data-apagar]');
  if (botaoApagar) {
    const ocorrencia = ocorrencias.find((o) => o.id === Number(botaoApagar.dataset.apagar));
    if (!ocorrencia) return;

    const confirmou = await confirmarAccao({
      titulo: 'Apagar ocorrência',
      mensagem: `Tem a certeza que pretende apagar a ocorrência de ${ocorrencia.dataHora} (${ocorrencia.local})?`,
      aviso: 'Esta acção não pode ser desfeita.',
      textoConfirmar: 'Sim, apagar',
      textoCancelar: 'Cancelar',
    });
    if (!confirmou) return;

    try {
      await api(`/api/ocorrencias/${ocorrencia.id}`, { metodo: 'DELETE' });
      if (Number(form.elements.ocorrenciaId.value) === ocorrencia.id) {
        form.reset();
      }
      mostrarMensagem('Ocorrência apagada com sucesso.', 'sucesso');
      await carregarLista();
    } catch (erro) {
      mostrarMensagem(erro.message);
    }
  }
});

const btnResetOcorrencia = form.querySelector('button[type="reset"]');
btnResetOcorrencia.addEventListener('click', async (evento) => {
  const estavaAEditar = Boolean(form.elements.ocorrenciaId.value);
  if (estavaAEditar) {
    evento.preventDefault();
    const confirmou = await confirmarAccao({
      titulo: 'Cancelar edição',
      mensagem: 'Deseja cancelar a edição e descartar as alterações não guardadas?',
      aviso: '',
      textoConfirmar: 'Descartar alterações',
      textoCancelar: 'Continuar a editar',
    });
    if (!confirmou) return;
    form.elements.ocorrenciaId.value = '';
    form.reset();
    mostrarMensagem('Edição cancelada.', 'sucesso');
  }
});

form.addEventListener('reset', () => {
  form.elements.ocorrenciaId.value = '';
  tituloForm.textContent = 'Nova ocorrência';
  btnGravar.textContent = 'Gravar ocorrência';
  setTimeout(() => {
    atualizarContador();
    filtrarAlunos();
  }, 0);
});

function validarFormulario(dados) {
  const agora = agoraLocal();
  const anoAtual = Number(agora.slice(0, 4));
  seletorCalendario.max = agora.slice(0, 10);

  if (!campoDataPt.value.trim()) {
    campoDataPt.focus();
    return 'Preencha o campo «Data» no formato dia/mês/ano (ex.: 15/12/2026).';
  }
  const dataIso = dataPtParaIso(campoDataPt.value);
  if (!dataIso) {
    campoDataPt.focus();
    return 'A data indicada é inválida. Use o formato dia/mês/ano (ex.: 15/12/2026).';
  }
  const anoDigitado = Number(dataIso.slice(0, 4));
  if (anoDigitado < anoAtual - 1) {
    campoDataPt.focus();
    return `O ano indicado (${anoDigitado}) é demasiado antigo. Verifique a data.`;
  }
  if (!campoHoraPt.value.trim()) {
    campoHoraPt.focus();
    return 'Preencha o campo «Hora (24h)» no formato hh:mm (ex.: 14:30).';
  }
  if (!horaPtValida(campoHoraPt.value)) {
    campoHoraPt.focus();
    return 'Indique uma hora válida no formato 24h entre 00:00 e 23:59.';
  }
  if (dados.dataHora > agora) {
    campoDataPt.focus();
    return 'A data e hora não pode ser futura (RN05).';
  }
  if (!dados.local) {
    form.elements.local.focus();
    return 'Preencha o campo «Local» da ocorrência.';
  }
  if (dados.local.length < 3) {
    form.elements.local.focus();
    return 'O campo «Local» deve ter pelo menos 3 caracteres.';
  }
  if (!/[A-Za-zÀ-ÿ0-9]/.test(dados.local)) {
    form.elements.local.focus();
    return 'Indique um local válido com letras ou números.';
  }
  if (!dados.descricao) {
    campoDescricao.focus();
    return 'Preencha a «Descrição do que aconteceu».';
  }
  if (dados.descricao.length < 20) {
    campoDescricao.focus();
    return `A «Descrição» precisa de pelo menos 20 caracteres (tem actualmente ${dados.descricao.length}).`;
  }
  if (!/[A-Za-zÀ-ÿ0-9]/.test(dados.descricao)) {
    campoDescricao.focus();
    return 'A «Descrição» deve conter texto legível.';
  }
  if (dados.alunos.length === 0) {
    const primeiroCheck = listaAlunos.querySelector('input[type="checkbox"]');
    if (primeiroCheck) primeiroCheck.focus();
    return 'Escolha pelo menos um aluno envolvido (RN01).';
  }
  return null;
}

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  if (gravando) return;

  const idEdicao = form.elements.ocorrenciaId.value;
  const dataIso = dataPtParaIso(campoDataPt.value);
  const dados = {
    dataHora: dataIso ? `${dataIso}T${campoHoraPt.value.trim()}` : '',
    local: form.elements.local.value.trim(),
    estado: form.elements.estado.value,
    descricao: campoDescricao.value.trim(),
    alunos: [...form.querySelectorAll('input[name="alunos"]:checked')].map((c) => Number(c.value)),
  };

  const erroLocal = validarFormulario(dados);
  if (erroLocal) {
    mostrarMensagem(erroLocal);
    return;
  }

  gravando = true;
  btnGravar.disabled = true;

  try {
    if (idEdicao) {
      await api(`/api/ocorrencias/${idEdicao}`, { metodo: 'PUT', dados });
      form.elements.ocorrenciaId.value = '';
      form.reset();
      mostrarMensagem('Ocorrência alterada e guardada com sucesso.', 'sucesso');
      await carregarLista();
    } else {
      const { id } = await api('/api/ocorrencias', { metodo: 'POST', dados });
      window.location.href = `ocorrencia.html?id=${id}&criada=1`;
    }
  } catch (erro) {
    mostrarMensagem(erro.message);
  } finally {
    gravando = false;
    btnGravar.disabled = false;
  }
});

try {
  await iniciarPagina();
  const agora = agoraLocal();
  seletorCalendario.max = agora.slice(0, 10);
  seletorCalendario.min = `${Number(agora.slice(0, 4)) - 1}-01-01`;
  await carregarAlunos();
  await carregarLista();

  const params = new URLSearchParams(window.location.search);
  if (params.get('apagada') === '1') {
    mostrarMensagem('Ocorrência apagada com sucesso.', 'sucesso');
    window.history.replaceState({}, '', 'ocorrencias.html');
  }

  const editarId = params.get('editar');
  if (editarId) {
    const alvo = ocorrencias.find((o) => o.id === Number(editarId));
    if (alvo) preencherFormularioParaEdicao(alvo);
  }
} catch (erro) {
  mostrarMensagem(erro.message);
}
