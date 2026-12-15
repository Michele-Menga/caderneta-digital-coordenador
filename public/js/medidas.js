// Medidas de uma ocorrência (issue #10): validações, formato dd/mm/aaaa, edição, estado e eliminação com confirmação.
import { api, mostrarMensagem, escapar, celula, idDaPagina, confirmarAccao } from './comum.js';

const id = idDaPagina();
const ESTADOS = { pendente: 'Pendente', cumprida: 'Cumprida', nao_cumprida: 'Não cumprida' };
const seccao = document.getElementById('seccao-medidas');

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

function isoParaDataPt(valorIso) {
  if (!valorIso) return '';
  const [ano, mes, dia] = valorIso.split('-');
  return ano && mes && dia ? `${dia}/${mes}/${ano}` : valorIso;
}

if (seccao) {
  seccao.innerHTML = `
    <h3 id="titulo-medidas">Medidas aplicadas</h3>
    <table>
      <caption>Medidas desta ocorrência</caption>
      <thead>
        <tr>
          <th scope="col">Aluno</th>
          <th scope="col">Medida</th>
          <th scope="col">Prazo</th>
          <th scope="col">Estado</th>
          <th scope="col" class="so-coordenador">Acções</th>
        </tr>
      </thead>
      <tbody id="linhas-medidas"></tbody>
    </table>
    <form id="form-medida" class="so-coordenador" novalidate>
      <h4 id="titulo-form-medida">Registar medida</h4>
      <input type="hidden" name="medidaId">
      <div class="grelha">
        <div class="campo">
          <label for="medida-aluno">Aluno</label>
          <select id="medida-aluno" name="alunoId" required></select>
        </div>
        <div class="campo">
          <label for="medida-prazo-pt">Prazo (opcional — dia/mês/ano)</label>
          <div style="display:flex; gap:0.4rem; align-items:center;">
            <input id="medida-prazo-pt" name="prazoPt" type="text" inputmode="numeric" maxlength="10" placeholder="dd/mm/aaaa">
            <input id="medida-prazo-cal" type="date" aria-label="Escolher prazo no calendário" style="width:2.6rem; padding:0.45rem; cursor:pointer;">
          </div>
          <span class="ajuda">Deixe em branco se não houver prazo definido.</span>
        </div>
      </div>
      <div class="campo">
        <label for="medida-descricao">Medida aplicada</label>
        <textarea id="medida-descricao" name="descricao" maxlength="1000" required aria-describedby="ajuda-medida"></textarea>
        <span id="ajuda-medida" class="ajuda">Por exemplo: advertência escrita, suspensão de 1 dia. Pelo menos 5 caracteres.</span>
      </div>
      <div class="botoes">
        <button type="submit" id="btn-gravar-medida">Registar medida</button>
        <button type="reset" class="secundario">Limpar / Cancelar</button>
      </div>
    </form>`;

  const linhas = document.getElementById('linhas-medidas');
  const form = document.getElementById('form-medida');
  const tituloFormMedida = document.getElementById('titulo-form-medida');
  const btnGravarMedida = document.getElementById('btn-gravar-medida');
  const campoPrazoPt = document.getElementById('medida-prazo-pt');
  const seletorPrazoCal = document.getElementById('medida-prazo-cal');

  let medidasLista = [];
  let gravandoMedida = false;

  // Máscara automática dd/mm/aaaa no campo de prazo
  campoPrazoPt.addEventListener('input', () => {
    const digitos = campoPrazoPt.value.replace(/\D/g, '').slice(0, 8);
    if (digitos.length <= 2) {
      campoPrazoPt.value = digitos;
    } else if (digitos.length <= 4) {
      campoPrazoPt.value = `${digitos.slice(0, 2)}/${digitos.slice(2)}`;
    } else {
      campoPrazoPt.value = `${digitos.slice(0, 2)}/${digitos.slice(2, 4)}/${digitos.slice(4)}`;
    }
    const iso = dataPtParaIso(campoPrazoPt.value);
    if (iso) seletorPrazoCal.value = iso;
  });

  seletorPrazoCal.addEventListener('change', () => {
    if (!seletorPrazoCal.value) return;
    campoPrazoPt.value = isoParaDataPt(seletorPrazoCal.value);
  });

  function celulaEstadoMedida(m) {
    const opcoes = Object.entries(ESTADOS).map(([valor, nome]) =>
      `<option value="${valor}"${valor === m.estado ? ' selected' : ''}>${nome}</option>`
    ).join('');
    return `<span class="so-direccao">${ESTADOS[m.estado] ?? m.estado}</span>
      <select class="so-coordenador" data-estado-medida="${m.id}" aria-label="Estado da medida de ${escapar(m.aluno)}">${opcoes}</select>`;
  }

  async function carregar() {
    medidasLista = await api(`/api/ocorrencias/${id}/medidas`);
    if (medidasLista.length === 0) {
      linhas.innerHTML = '<tr><td colspan="5">Ainda não há medidas registadas.</td></tr>';
      return;
    }
    linhas.innerHTML = medidasLista.map((m) => `<tr>
        ${celula('Aluno', escapar(m.aluno))}
        ${celula('Medida', escapar(m.descricao))}
        ${celula('Prazo', escapar(m.prazo ?? 'Sem prazo'))}
        ${celula('Estado', celulaEstadoMedida(m))}
        ${celula('Acções', `<div class="botoes so-coordenador">
          <button type="button" class="secundario" data-editar-medida="${m.id}">Editar</button>
          <button type="button" class="secundario" data-apagar-medida="${m.id}">Apagar</button>
        </div>`)}
      </tr>`).join('');
  }

  linhas.addEventListener('change', async (evento) => {
    const seletor = evento.target.closest('[data-estado-medida]');
    if (!seletor) return;
    const nomeEstado = ESTADOS[seletor.value] || seletor.value;
    try {
      await api(`/api/medidas/${seletor.dataset.estadoMedida}/estado`, {
        metodo: 'PATCH',
        dados: { estado: seletor.value },
      });
      mostrarMensagem(`Estado da medida alterado para «${nomeEstado}».`, 'sucesso');
      await carregar();
    } catch (erro) {
      mostrarMensagem(erro.message);
      await carregar();
    }
  });

  linhas.addEventListener('click', async (evento) => {
    const btnEditar = evento.target.closest('[data-editar-medida]');
    if (btnEditar) {
      const m = medidasLista.find((item) => item.id === Number(btnEditar.dataset.editarMedida));
      if (!m) return;
      form.elements.medidaId.value = m.id;
      form.elements.alunoId.value = m.alunoId;
      form.elements.alunoId.disabled = true;
      form.elements.descricao.value = m.descricao;
      campoPrazoPt.value = m.prazoIso ? isoParaDataPt(m.prazoIso) : '';
      seletorPrazoCal.value = m.prazoIso || '';
      tituloFormMedida.textContent = `Editar medida de ${m.aluno}`;
      btnGravarMedida.textContent = 'Guardar alterações';
      form.elements.descricao.focus();
      return;
    }

    const btnApagar = evento.target.closest('[data-apagar-medida]');
    if (btnApagar) {
      const m = medidasLista.find((item) => item.id === Number(btnApagar.dataset.apagarMedida));
      if (!m) return;

      const confirmou = await confirmarAccao({
        titulo: 'Apagar medida aplicada',
        mensagem: `Tem a certeza que pretende apagar a medida aplicada ao aluno ${m.aluno} («${m.descricao}»)?`,
        aviso: 'Esta acção não pode ser desfeita.',
        textoConfirmar: 'Sim, apagar',
        textoCancelar: 'Cancelar',
      });
      if (!confirmou) return;

      try {
        await api(`/api/medidas/${m.id}`, { metodo: 'DELETE' });
        if (Number(form.elements.medidaId.value) === m.id) {
          form.reset();
        }
        mostrarMensagem('Medida apagada com sucesso.', 'sucesso');
        await carregar();
      } catch (erro) {
        mostrarMensagem(erro.message);
      }
    }
  });

  const btnResetMedida = form.querySelector('button[type="reset"]');
  btnResetMedida.addEventListener('click', async (evento) => {
    const estavaAEditar = Boolean(form.elements.medidaId.value);
    if (estavaAEditar) {
      evento.preventDefault();
      const confirmou = await confirmarAccao({
        titulo: 'Cancelar edição da medida',
        mensagem: 'Deseja cancelar a edição da medida e descartar as alterações?',
        aviso: '',
        textoConfirmar: 'Descartar alterações',
        textoCancelar: 'Continuar a editar',
      });
      if (!confirmou) return;
      form.elements.medidaId.value = '';
      form.reset();
      mostrarMensagem('Edição da medida cancelada.', 'sucesso');
    }
  });

  form.addEventListener('reset', () => {
    form.elements.medidaId.value = '';
    form.elements.alunoId.disabled = false;
    seletorPrazoCal.value = '';
    tituloFormMedida.textContent = 'Registar medida';
    btnGravarMedida.textContent = 'Registar medida';
  });

  function validarMedida(dados, edicao) {
    if (!edicao && !dados.alunoId) {
      form.elements.alunoId.focus();
      return 'Seleccione o aluno ao qual a medida será aplicada.';
    }
    if (!dados.descricao) {
      form.elements.descricao.focus();
      return 'Preencha o campo «Medida aplicada».';
    }
    if (dados.descricao.length < 5) {
      form.elements.descricao.focus();
      return `A «Medida aplicada» deve ter pelo menos 5 caracteres (tem ${dados.descricao.length}).`;
    }
    if (!/[A-Za-zÀ-ÿ0-9]/.test(dados.descricao)) {
      form.elements.descricao.focus();
      return 'A «Medida aplicada» deve conter texto legível.';
    }
    if (campoPrazoPt.value.trim()) {
      const prazoIso = dataPtParaIso(campoPrazoPt.value);
      if (!prazoIso) {
        campoPrazoPt.focus();
        return 'O prazo indicado é inválido. Use o formato dia/mês/ano (ex.: 20/12/2026).';
      }
      const hoje = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      if (!edicao && prazoIso < hoje) {
        campoPrazoPt.focus();
        return 'O prazo da medida não pode ser anterior à data de hoje.';
      }
    }
    return null;
  }

  form.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    if (gravandoMedida) return;

    const medidaId = form.elements.medidaId.value;
    const prazoTexto = campoPrazoPt.value.trim();
    const dados = {
      alunoId: form.elements.alunoId.value,
      descricao: form.elements.descricao.value.trim(),
      prazo: prazoTexto ? dataPtParaIso(prazoTexto) : '',
    };

    const erroLocal = validarMedida(dados, Boolean(medidaId));
    if (erroLocal) {
      mostrarMensagem(erroLocal);
      return;
    }

    gravandoMedida = true;
    btnGravarMedida.disabled = true;

    try {
      if (medidaId) {
        await api(`/api/medidas/${medidaId}`, { metodo: 'PUT', dados });
        form.elements.medidaId.value = '';
        form.reset();
        mostrarMensagem('Medida alterada e guardada com sucesso.', 'sucesso');
      } else {
        await api(`/api/ocorrencias/${id}/medidas`, { metodo: 'POST', dados });
        form.reset();
        mostrarMensagem('Medida gravada com sucesso.', 'sucesso');
      }
      await carregar();
    } catch (erro) {
      mostrarMensagem(erro.message);
    } finally {
      gravandoMedida = false;
      btnGravarMedida.disabled = false;
    }
  });

  try {
    const ocorrencia = await api(`/api/ocorrencias/${id}`);
    const hoje = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    seletorPrazoCal.min = hoje;
    form.elements.alunoId.innerHTML = '<option value="">Escolha o aluno</option>'
      + ocorrencia.alunos.map((a) => `<option value="${a.id}">${escapar(a.nome)}</option>`).join('');
    await carregar();
  } catch (erro) {
    mostrarMensagem(erro.message);
  }
}
