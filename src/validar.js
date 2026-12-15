// Funções de validação. Cada uma devolve o valor limpo ou lança um ErroValidacao
// com uma mensagem que diz ao utilizador como corrigir.
export class ErroValidacao extends Error {}

export function texto(valor, nome, { min = 1, max = 200, padrao, ajuda = '' } = {}) {
  const limpo = typeof valor === 'string' ? valor.trim() : '';
  if (limpo.length === 0) throw new ErroValidacao(`Preencha o campo «${nome}».`);
  if (limpo.length < min) {
    throw new ErroValidacao(`O campo «${nome}» precisa de pelo menos ${min} caracteres (tem ${limpo.length}).`);
  }
  if (limpo.length > max) {
    throw new ErroValidacao(`O campo «${nome}» aceita no máximo ${max} caracteres.`);
  }
  if (padrao && !padrao.test(limpo)) {
    throw new ErroValidacao(`O campo «${nome}» não está no formato certo. ${ajuda}`.trim());
  }
  return limpo;
}

export function textoOpcional(valor, nome, opcoes) {
  if (valor === undefined || valor === null || String(valor).trim() === '') return null;
  return texto(String(valor), nome, opcoes);
}

export function inteiro(valor, nome) {
  const numero = Number(valor);
  if (!Number.isInteger(numero) || numero <= 0) {
    throw new ErroValidacao(`Escolha um valor válido em «${nome}».`);
  }
  return numero;
}

export function dataHoraLocal(valor, nome = 'Data e hora') {
  const limpa = texto(valor, nome, {
    padrao: /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/,
    ajuda: 'Use o formato AAAA-MM-DDTHH:MM.',
  });
  const [, ano, mes, dia, hora, minuto] =
    /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(limpa);
  const data = new Date(0);
  data.setUTCFullYear(Number(ano), Number(mes) - 1, Number(dia));
  data.setUTCHours(Number(hora), Number(minuto), 0, 0);

  if (
    Number(ano) === 0
    || data.getUTCFullYear() !== Number(ano)
    || data.getUTCMonth() !== Number(mes) - 1
    || data.getUTCDate() !== Number(dia)
    || data.getUTCHours() !== Number(hora)
    || data.getUTCMinutes() !== Number(minuto)
  ) {
    throw new ErroValidacao(`O campo «${nome}» não corresponde a uma data e hora válida.`);
  }

  return limpa;
}

export function opcao(valor, nome, permitidos) {
  if (!permitidos.includes(valor)) {
    throw new ErroValidacao(`Escolha uma das opções de «${nome}»: ${permitidos.join(', ')}.`);
  }
  return valor;
}
