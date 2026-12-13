import { api, mostrarMensagem } from './comum.js';

api('/api/eu', { semRedireccionar: true })
  .then(() => {
    window.location.href = 'inicio.html';
  })
  .catch((erro) => {
    if (erro.redireccionando) return;
    if (erro.status !== 401) mostrarMensagem(erro.message);
  });

const formulario = document.getElementById('form-entrar');
const botao = document.getElementById('botao-entrar');

formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  botao.disabled = true;

  const dados = {
    email: document.getElementById('email').value,
    palavraPasse: document.getElementById('palavraPasse').value,
  };

  try {
    await api('/api/login', {
      metodo: 'POST',
      dados,
      semRedireccionar: true,
    });
    window.location.href = 'inicio.html';
  } catch (erro) {
    if (erro.redireccionando) return;
    document.getElementById('palavraPasse').value = '';
    mostrarMensagem(erro.message);
  } finally {
    botao.disabled = false;
  }
});
