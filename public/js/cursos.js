import { api, escapar, celula, mostrarMensagem, iniciarPagina, pedirConfirmacao } from './comum.js';

const form = document.getElementById('form-curso');
const corpoTabela = document.getElementById('corpo-cursos');
let cursosCache = [];

async function carregarCursos() {
  cursosCache = await api('/api/cursos');
  if (cursosCache.length === 0) {
    corpoTabela.innerHTML = '<tr><td colspan="3">Ainda não existem cursos registados.</td></tr>';
    return;
  }

  corpoTabela.innerHTML = cursosCache
    .map(
      (c) => `<tr>
        ${celula('Nome do curso', escapar(c.nome))}
        ${celula('Tipo', escapar(c.tipo))}
        <td data-rotulo="Acções" class="so-coordenador">
          <button type="button" class="secundario btn-eliminar" data-id="${c.id}">Eliminar</button>
        </td>
      </tr>`
    )
    .join('');

  corpoTabela.querySelectorAll('.btn-eliminar').forEach((botao) => {
    botao.addEventListener('click', async () => {
      const id = Number(botao.dataset.id);
      const curso = cursosCache.find((item) => item.id === id);
      if (!curso) return;

      const confirmado = await pedirConfirmacao({
        titulo: 'Eliminar curso',
        pergunta: `Tem a certeza que deseja eliminar o curso "${curso.nome}"?`,
        detalhe: `Categoria: ${curso.tipo}. Esta acção remove o curso da oferta formativa e não pode ser desfeita.`,
        textoConfirmar: 'Sim, eliminar curso',
      });
      if (!confirmado) return;

      try {
        await api(`/api/cursos/${id}`, { metodo: 'DELETE' });
        mostrarMensagem('Curso eliminado com sucesso.', 'sucesso');
        await carregarCursos();
      } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
      }
    });
  });
}

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const dados = {
    nome: form.elements.nome.value,
    tipo: form.elements.tipo.value,
  };
  try {
    await api('/api/cursos', { metodo: 'POST', dados });
    form.reset();
    mostrarMensagem('Curso adicionado com sucesso.', 'sucesso');
    await carregarCursos();
  } catch (erro) {
    mostrarMensagem(erro.message, 'erro');
  }
});

await iniciarPagina();
await carregarCursos();
