import { iniciarPagina, mostrarMensagem } from './comum.js';

try {
  const eu = await iniciarPagina();
  document.getElementById('boas-vindas').textContent = `Bem-vindo, ${eu.nome}`;
  document.getElementById('descricao-perfil').textContent =
    eu.perfil === 'coordenador'
      ? 'Como coordenador, pode registar e alterar dados da caderneta.'
      : 'Com o perfil direcção, pode consultar os dados, mas não os pode alterar.';
} catch (erro) {
  mostrarMensagem(erro.message);
}
