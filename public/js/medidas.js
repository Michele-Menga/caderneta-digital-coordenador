// Medidas de uma ocorrência (issue #10) e acompanhamento do cumprimento (issue #12).
import { api, mostrarMensagem, escapar, celula, idDaPagina } from './comum.js';

const id = idDaPagina();
const ESTADOS = { pendente: 'Pendente', cumprida: 'Cumprida', nao_cumprida: 'Não cumprida' };
const seccao = document.getElementById('seccao-medidas');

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
      </tr>
    </thead>
    <tbody id="linhas-medidas"></tbody>
  </table>
  <form id="form-medida" class="so-coordenador" novalidate>
    <h4>Registar medida</h4>
    <div class="campo">
      <label for="medida-aluno">Aluno</label>
      <select id="medida-aluno" name="alunoId"></select>
    </div>
    <div class="campo">
      <label for="medida-descricao">Medida aplicada</label>
      <textarea id="medida-descricao" name="descricao" aria-describedby="ajuda-medida"></textarea>
      <span id="ajuda-medida" class="ajuda">Por exemplo: advertência escrita, suspensão de 1 dia. Pelo menos 5 caracteres.</span>
    </div>
    <div class="campo">
      <label for="medida-prazo">Prazo (opcional)</label>
      <input id="medida-prazo" name="prazo" type="date">
    </div>
    <button type="submit">Registar medida</button>
  </form>`;

const linhas = document.getElementById('linhas-medidas');
const form = document.getElementById('form-medida');

// O coordenador vê uma lista para mudar o estado; a direcção vê só o texto (issue #12).
function celulaEstado(m) {
  const opcoes = Object.entries(ESTADOS).map(([valor, nome]) =>
    `<option value="${valor}"${valor === m.estado ? ' selected' : ''}>${nome}</option>`
  ).join('');
  return `<span class="so-direccao">${ESTADOS[m.estado]}</span>
    <label class="so-coordenador"><span class="ajuda">Mudar estado</span>
      <select data-medida="${m.id}" aria-label="Estado da medida de ${escapar(m.aluno)}">${opcoes}</select>
    </label>`;
}

async function carregar() {
  const medidas = await api(`/api/ocorrencias/${id}/medidas`);
  if (medidas.length === 0) {
    linhas.innerHTML = '<tr><td colspan="4">Ainda não há medidas registadas.</td></tr>';
    return;
  }
  linhas.innerHTML = medidas.map((m) => `<tr>
    ${celula('Aluno', escapar(m.aluno))}
    ${celula('Medida', escapar(m.descricao))}
    ${celula('Prazo', escapar(m.prazo ?? 'Sem prazo'))}
    ${celula('Estado', celulaEstado(m))}
  </tr>`).join('');
}

linhas.addEventListener('change', async (evento) => {
  const lista = evento.target.closest('[data-medida]');
  if (!lista) return;
  try {
    await api(`/api/medidas/${lista.dataset.medida}`, {
      metodo: 'PATCH',
      dados: { estado: lista.value },
    });
    mostrarMensagem('Estado da medida actualizado.', 'sucesso');
    await carregar();
  } catch (erro) {
    mostrarMensagem(erro.message);
  }
});

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const dados = {
    alunoId: form.elements.alunoId.value,
    descricao: form.elements.descricao.value,
    prazo: form.elements.prazo.value,
  };
  try {
    await api(`/api/ocorrencias/${id}/medidas`, { metodo: 'POST', dados });
    form.reset();
    mostrarMensagem('Medida registada.', 'sucesso');
    await carregar();
  } catch (erro) {
    mostrarMensagem(erro.message);
  }
});

try {
  const ocorrencia = await api(`/api/ocorrencias/${id}`);
  form.elements.alunoId.innerHTML = '<option value="">Escolha o aluno</option>'
    + ocorrencia.alunos.map((a) => `<option value="${a.id}">${escapar(a.nome)}</option>`).join('');
  await carregar();
} catch (erro) {
  mostrarMensagem(erro.message);
}
