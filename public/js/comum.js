// Funções partilhadas por todas as páginas.

// Faz um pedido à API e devolve os dados. Se a resposta for um erro, lança-o
// com a mensagem do servidor.
export async function api(caminho, { metodo = 'GET', dados, semRedireccionar = false } = {}) {
  const resposta = await fetch(caminho, {
    method: metodo,
    headers: dados ? { 'Content-Type': 'application/json' } : {},
    body: dados ? JSON.stringify(dados) : undefined,
    credentials: 'same-origin',
  });

  let corpo = null;
  try {
    corpo = await resposta.json();
  } catch {
    corpo = null;
  }

  if (resposta.status === 401 && !semRedireccionar) {
    window.location.href = 'index.html'; // sem sessão: volta à página de entrada
    throw new Error('Precisa de entrar no sistema.');
  }

  if (!resposta.ok) {
    const erro = new Error(corpo?.erro || 'Ocorreu um erro. Tente de novo.');
    erro.status = resposta.status;
    throw erro;
  }
  return corpo;
}

// Evita que texto escrito por utilizadores seja interpretado como HTML
// (protecção contra XSS).
export function escapar(texto) {
  const trocas = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(texto ?? '').replace(/[&<>"']/g, (c) => trocas[c]);
}

// Célula de tabela com rótulo (no telemóvel, o rótulo aparece antes do valor).
export function celula(rotulo, html) {
  return `<td data-rotulo="${escapar(rotulo)}">${html}</td>`;
}

// Mostra uma mensagem na zona #mensagem. Os erros recebem o foco, para quem
// usa teclado ou leitor de ecrã.
export function mostrarMensagem(texto, tipo = 'erro') {
  const zona = document.getElementById('mensagem');
  zona.textContent = texto;
  zona.className = `mensagem ${tipo}`;
  if (tipo === 'erro') zona.focus();
}

// Páginas do menu. Cada módulo novo acrescenta aqui a sua página.
const PAGINAS = [
  ['cursos.html', 'Cursos'],
  ['turmas.html', 'Turmas'],
  ['alunos.html', 'Alunos'],
];

// Confirma a sessão, monta o menu e marca o perfil no <body>. Devolve o utilizador.
export async function iniciarPagina() {
  const eu = await api('/api/eu');
  document.body.classList.add(`perfil-${eu.perfil}`);
  const actual = window.location.pathname.split('/').pop();
  const perfil = eu.perfil === 'coordenador' ? 'coordenador' : 'direcção';
  const itens = PAGINAS.map(([href, nome]) =>
    `<li><a href="${href}"${href === actual ? ' aria-current="page"' : ''}>${nome}</a></li>`
  ).join('');

  document.getElementById('menu').innerHTML =
    `<ul>${itens}<li><button type="button" id="sair">Sair (${escapar(eu.nome)}, ${perfil})</button></li></ul>`;

  document.getElementById('sair').addEventListener('click', async () => {
    await api('/api/logout', { metodo: 'POST', semRedireccionar: true });
    window.location.href = 'index.html';
  });

  return eu;
}

// Lê o parâmetro ?id= do endereço da página.
export function idDaPagina() {
  return new URLSearchParams(window.location.search).get('id');
}


// Modal acessível de confirmação antes de operações destrutivas (apagar curso, turma ou aluno).
export function pedirConfirmacao({ titulo = 'Confirmar eliminação', pergunta, detalhe = '', textoConfirmar = 'Sim, eliminar' }) {
  return new Promise((resolver) => {
    const anterior = document.getElementById('modal-confirmacao');
    if (anterior) anterior.remove();

    const dialogo = document.createElement('dialog');
    dialogo.id = 'modal-confirmacao';
    dialogo.setAttribute('aria-labelledby', 'modal-conf-titulo');
    dialogo.setAttribute('aria-describedby', 'modal-conf-texto');
    dialogo.style.cssText = 'border: 2px solid #0b4f8a; border-radius: 8px; padding: 1.5rem; max-width: 440px; width: 92%; box-shadow: 0 12px 32px rgba(0,0,0,0.25);';

    dialogo.innerHTML = `
      <h3 id="modal-conf-titulo" style="margin-top: 0; color: #0b4f8a;">${escapar(titulo)}</h3>
      <p id="modal-conf-texto" style="margin: 0.75rem 0; font-weight: 600;">${escapar(pergunta)}</p>
      ${detalhe ? `<p style="margin: 0.5rem 0 1rem; color: #444; font-size: 0.95rem;">${escapar(detalhe)}</p>` : ''}
      <div class="botoes" style="display: flex; gap: 0.75rem; justify-content: flex-end; margin-top: 1.25rem;">
        <button type="button" id="btn-conf-cancelar" class="secundario">Cancelar</button>
        <button type="button" id="btn-conf-sim" style="background: #b42318; border-color: #b42318; color: #fff;">${escapar(textoConfirmar)}</button>
      </div>
    `;

    document.body.appendChild(dialogo);

    const fechar = (resposta) => {
      dialogo.close();
      dialogo.remove();
      resolver(resposta);
    };

    dialogo.querySelector('#btn-conf-cancelar').addEventListener('click', () => fechar(false));
    dialogo.querySelector('#btn-conf-sim').addEventListener('click', () => fechar(true));
    dialogo.addEventListener('cancel', (e) => {
      e.preventDefault();
      fechar(false);
    });

    dialogo.showModal();
    dialogo.querySelector('#btn-conf-cancelar').focus();
  });
}
