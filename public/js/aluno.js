import {
  api,
  iniciarPagina,
  mostrarMensagem,
  escapar,
  idDaPagina,
} from './comum.js';

const ESTADOS = {
  pendente: 'Pendente',
  cumprida: 'Cumprida',
  nao_cumprida: 'Não cumprida',
};

const LIMITE_ENCARREGADOS = 3;
const alunoId = idDaPagina();

function htmlMedidas(medidas) {
  if (medidas.length === 0) {
    return '<p>Sem medidas aplicadas a este aluno nesta ocorr?ncia.</p>';
  }

  return `<ul>${medidas.map((medida) => `
    <li>
      ${escapar(medida.descricao)}
      • prazo: ${escapar(medida.prazo ?? 'sem prazo')}
      • estado: ${escapar(ESTADOS[medida.estado] ?? medida.estado)}
    </li>
  `).join('')}</ul>`;
}

function htmlEncarregados(encarregados, podeEditar) {
  if (encarregados.length === 0) {
    return '<p>Este aluno não tem encarregados associados.</p>';
  }

  return encarregados.map((encarregado) => `
    <article class="cartao">
      <h4>${escapar(encarregado.nome)}</h4>
      <p><strong>Parentesco:</strong>
        ${escapar(encarregado.parentesco ?? 'Não indicado')}</p>
      <p><strong>Telefone:</strong>
        ${escapar(encarregado.telefone ?? 'Não indicado')}</p>
      <p><strong>E-mail:</strong>
        ${escapar(encarregado.email ?? 'Não indicado')}</p>

      ${podeEditar ? `
        <div class="botoes">
          <button type="button" class="btn-editar-encarregado"
            data-id="${encarregado.id}">
            Editar
          </button>
        </div>

        <form class="form-editar-encarregado" data-id="${encarregado.id}" hidden>
          <div class="campo">
            <label>Nome completo *
              <input name="nome" maxlength="120" required
                value="${escapar(encarregado.nome)}">
            </label>
          </div>

          <div class="campo">
            <label>Parentesco
              <input name="parentesco" maxlength="40"
                value="${escapar(encarregado.parentesco ?? '')}">
            </label>
          </div>

          <div class="campo">
            <label>Telefone
              <input name="telefone" maxlength="30"
                value="${escapar(encarregado.telefone ?? '')}">
            </label>
          </div>

          <div class="campo">
            <label>E-mail
              <input name="email" type="email" maxlength="150"
                value="${escapar(encarregado.email ?? '')}">
            </label>
          </div>

          <div class="botoes">
            <button type="submit">Guardar</button>
            <button type="button" class="btn-cancelar-edicao">Cancelar</button>
          </div>
        </form>
      ` : ''}
    </article>
  `).join('');
}

function htmlOcorrencias(ocorrencias) {
  if (ocorrencias.length === 0) {
    return '<p>Este aluno não tem ocorrências registadas.</p>';
  }

  return ocorrencias.map((ocorrencia) => `
    <article class="cartao">
      <h4>
        <a href="ocorrencia.html?id=${encodeURIComponent(ocorrencia.id)}">
          ${escapar(ocorrencia.dataHora)} — ${escapar(ocorrencia.local)}
        </a>
      </h4>
      <p>${escapar(ocorrencia.descricao)}</p>
      <h5>Medidas</h5>
      ${htmlMedidas(ocorrencia.medidas)}
    </article>
  `).join('');
}

async function carregarEncarregados(podeEditar) {
  const encarregados = await api(
    `/api/alunos/${encodeURIComponent(alunoId)}/encarregados`
  );

  document.getElementById('lista-encarregados').innerHTML =
    htmlEncarregados(encarregados, podeEditar);

  const total = encarregados.length;
  const indicador = document.getElementById('limite-encarregados');

  indicador.textContent =
    `${total} de ${LIMITE_ENCARREGADOS} encarregados associados.`;

  const botao = document.getElementById('btn-registar-encarregado');
  const formulario = document.getElementById('form-encarregado');

  if (botao && formulario) {
    const limiteAtingido = total >= LIMITE_ENCARREGADOS;

    botao.disabled = limiteAtingido;
    botao.textContent = limiteAtingido
      ? 'Limite de encarregados atingido'
      : 'Registar encarregado';

    formulario.querySelectorAll('input').forEach((campo) => {
      campo.disabled = limiteAtingido;
    });
  }
}

async function registarEncarregado(evento) {
  evento.preventDefault();

  const formulario = evento.target;
  const botao = document.getElementById('btn-registar-encarregado');

  const dados = {
    nome: formulario.elements.namedItem('nome').value.trim(),
    parentesco: formulario.elements.namedItem('parentesco').value.trim(),
    telefone: formulario.elements.namedItem('telefone').value.trim(),
    email: formulario.elements.namedItem('email').value.trim(),
  };

  botao.disabled = true;
  botao.textContent = 'A registar...';

  try {
    await api(`/api/alunos/${encodeURIComponent(alunoId)}/encarregados`, {
      metodo: 'POST',
      dados,
    });

    formulario.reset();
    await carregarEncarregados(true);

    mostrarMensagem(
      'Encarregado registado e associado ao aluno com sucesso.',
      'sucesso'
    );
  } catch (erro) {
    mostrarMensagem(erro.message);
    await carregarEncarregados(true);
  }
}

async function editarEncarregado(evento) {
  evento.preventDefault();

  const formulario = evento.target;
  const encarregadoId = formulario.dataset.id;
  const botao = formulario.querySelector('button[type="submit"]');

  const dados = {
    nome: formulario.elements.namedItem('nome').value.trim(),
    parentesco: formulario.elements.namedItem('parentesco').value.trim(),
    telefone: formulario.elements.namedItem('telefone').value.trim(),
    email: formulario.elements.namedItem('email').value.trim(),
  };

  botao.disabled = true;
  botao.textContent = 'A guardar...';

  try {
    await api(
      `/api/alunos/${encodeURIComponent(alunoId)}/encarregados/${encodeURIComponent(encarregadoId)}`,
      {
        metodo: 'PUT',
        dados,
      }
    );

    await carregarEncarregados(true);

    mostrarMensagem(
      'Dados do encarregado actualizados com sucesso.',
      'sucesso'
    );
  } catch (erro) {
    mostrarMensagem(erro.message);
    botao.disabled = false;
    botao.textContent = 'Guardar';
  }
}

try {
  if (!alunoId || !/^\d+$/.test(alunoId)) {
    throw new Error('Identificador do aluno inválido.');
  }

  const eu = await iniciarPagina();
  const podeEditar = eu.perfil === 'coordenador';

  const [aluno] = await Promise.all([
    api(`/api/alunos/${encodeURIComponent(alunoId)}/historico`),
    carregarEncarregados(podeEditar),
  ]);

  document.getElementById('titulo').textContent =
    `Histórico de ${aluno.nome}`;

  document.title =
    `Histórico de ${aluno.nome} — Caderneta Digital`;

  document.getElementById('dados-aluno').textContent =
    `N.? de processo ${aluno.numeroProcesso} ? Turma ${aluno.turma} ? ${aluno.ocorrencias.length} ocorr?ncia(s)`;

  document.getElementById('lista-ocorrencias').innerHTML =
    htmlOcorrencias(aluno.ocorrencias);

  if (podeEditar) {
    document.getElementById('form-encarregado')
      .addEventListener('submit', registarEncarregado);

    const lista = document.getElementById('lista-encarregados');

    lista.addEventListener('click', (evento) => {
      const editar = evento.target.closest('.btn-editar-encarregado');
      const cancelar = evento.target.closest('.btn-cancelar-edicao');

      if (editar) {
        const formulario = lista.querySelector(
          `.form-editar-encarregado[data-id="${editar.dataset.id}"]`
        );

        formulario.hidden = false;
        editar.hidden = true;
      }

      if (cancelar) {
        const formulario = cancelar.closest('.form-editar-encarregado');
        formulario.hidden = true;

        lista.querySelector(
          `.btn-editar-encarregado[data-id="${formulario.dataset.id}"]`
        ).hidden = false;
      }
    });

    lista.addEventListener('submit', (evento) => {
      if (evento.target.matches('.form-editar-encarregado')) {
        editarEncarregado(evento);
      }
    });
  }
} catch (erro) {
  mostrarMensagem(erro.message);
}
