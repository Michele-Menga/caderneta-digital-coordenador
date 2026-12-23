// Testemunhas e intervenientes de uma ocorrência (issue #13).
import { api, mostrarMensagem, escapar, idDaPagina } from './comum.js';

const id = idDaPagina();
const seccao = document.getElementById('seccao-testemunhas');

seccao.innerHTML = `
  <h3 id="titulo-testemunhas">Testemunhas e intervenientes</h3>
  <ul id="lista-testemunhas"></ul>
  <form id="form-testemunha" class="so-coordenador" novalidate>
    <h4>Acrescentar testemunha</h4>
    <div class="grelha">
      <div class="campo">
        <label for="testemunha-nome">Nome</label>
        <input id="testemunha-nome" name="nome" required maxlength="120">
      </div>
      <div class="campo">
        <label for="testemunha-funcao">Função (opcional)</label>
        <input id="testemunha-funcao" name="funcao" maxlength="60" placeholder="Professor, funcionário...">
      </div>
    </div>
    <button type="submit">Acrescentar testemunha</button>
  </form>`;

const lista = document.getElementById('lista-testemunhas');
const form = document.getElementById('form-testemunha');

async function carregar() {
  const testemunhas = await api(`/api/ocorrencias/${id}/testemunhas`);
  lista.innerHTML = testemunhas.length === 0
    ? '<li>Ainda não há testemunhas registadas.</li>'
    : testemunhas.map((testemunha) => `
      <li>${escapar(testemunha.nome)}${testemunha.funcao ? ` — ${escapar(testemunha.funcao)}` : ''}</li>`
    ).join('');
}

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  if (!form.checkValidity()) {
    const campoInvalido = form.querySelector(':invalid');
    mostrarMensagem(campoInvalido.validationMessage);
    campoInvalido.focus();
    return;
  }

  const botao = form.querySelector('button[type="submit"]');
  botao.disabled = true;
  try {
    await api(`/api/ocorrencias/${id}/testemunhas`, {
      metodo: 'POST',
      dados: {
        nome: form.elements.nome.value,
        funcao: form.elements.funcao.value,
      },
    });
    form.reset();
    await carregar();
    mostrarMensagem('Testemunha acrescentada.', 'sucesso');
  } catch (erro) {
    mostrarMensagem(erro.message);
  } finally {
    botao.disabled = false;
  }
});

carregar().catch((erro) => mostrarMensagem(erro.message));
