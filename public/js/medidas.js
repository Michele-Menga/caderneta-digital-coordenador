
import {
    api,
    mostrarMensagem,
    escapar,
    celula,
    idDaPagina
} from './comum.js';

const id = idDaPagina();

const ESTADOS = {
    pendente: 'Pendente',
    cumprida: 'Cumprida',
    nao_cumprida: 'Não cumprida'
};

const seccao = document.getElementById('seccao-medidas');

if (!seccao) {
    throw new Error('A secção de medidas não foi encontrada na página.');
}

seccao.innerHTML = `
  <h2>Medidas aplicadas</h2>

  <h3>Medidas desta ocorrência</h3>

  <table>
    <thead>
      <tr>
        <th>Aluno</th>
        <th>Medida</th>
        <th>Prazo</th>
        <th>Estado</th>
      </tr>
    </thead>
    <tbody id="linhas-medidas">
      <tr>
        <td colspan="4">A carregar medidas...</td>
      </tr>
    </tbody>
  </table>

  <h3>Registar medida</h3>

  <form id="form-medida">
    <label for="aluno-medida">Aluno</label>
    <select id="aluno-medida" name="alunoId" required>
      <option value="">Escolha o aluno</option>
    </select>

    <label for="descricao-medida">Medida aplicada</label>
    <textarea
      id="descricao-medida"
      name="descricao"
      minlength="5"
      maxlength="1000"
      placeholder="Por exemplo: advertência escrita, suspensão de 1 dia."
      required
    ></textarea>

    <label for="prazo-medida">Prazo (opcional)</label>
    <input
      type="date"
      id="prazo-medida"
      name="prazo"
    >

    <button type="submit">Registar medida</button>
  </form>
`;

const linhas = document.getElementById('linhas-medidas');
const form = document.getElementById('form-medida');

async function carregar() {
    const medidas = await api(`/api/ocorrencias/${id}/medidas`);

    if (medidas.length === 0) {
        linhas.innerHTML = `
      <tr>
        <td colspan="4">Ainda não há medidas registadas.</td>
      </tr>
    `;
        return;
    }

    linhas.innerHTML = medidas.map((medida) => `
    <tr>
      ${celula('Aluno', escapar(medida.aluno))}
      ${celula('Medida', escapar(medida.descricao))}
      ${celula('Prazo', escapar(medida.prazo ?? 'Sem prazo'))}
      ${celula('Estado', escapar(ESTADOS[medida.estado] ?? medida.estado))}
    </tr>
  `).join('');
}

form.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const dados = {
        alunoId: form.elements.alunoId.value,
        descricao: form.elements.descricao.value,
        prazo: form.elements.prazo.value
    };

    try {
        await api(`/api/ocorrencias/${id}/medidas`, {
            metodo: 'POST',
            dados
        });

        form.reset();
        mostrarMensagem('Medida registada.', 'sucesso');
        await carregar();
    } catch (erro) {
        mostrarMensagem(erro.message);
    }
});

async function iniciar() {
    try {
        const ocorrencia = await api(`/api/ocorrencias/${id}`);

        form.elements.alunoId.innerHTML = `
      <option value="">Escolha o aluno</option>
      ${ocorrencia.alunos.map((aluno) => `
        <option value="${escapar(aluno.id)}">
          ${escapar(aluno.nome)}
        </option>
      `).join('')}
    `;

        await carregar();
    } catch (erro) {
        mostrarMensagem(erro.message);
    }
}

iniciar();
