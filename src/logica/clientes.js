import { ROSTOS, FALAS_FINAIS } from '../dados/clientes.js';

function numeroDoTexto(texto) {
  let numero = 2166136261;
  for (const letra of texto) numero = Math.imul(numero ^ letra.codePointAt(0), 16777619) >>> 0;
  return numero;
}

function escolher(lista, texto) {
  return lista[numeroDoTexto(texto) % lista.length];
}

export function tracosDoCliente(nome) {
  const pele = escolher(ROSTOS.peles, `${nome}:pele`);
  return {
    pele: pele.cor,
    cabelo: escolher(pele.cabelos, `${nome}:cabelo`),
    roupa: escolher(ROSTOS.roupas, `${nome}:roupa`),
    fundo: escolher(ROSTOS.fundos, `${nome}:fundo`),
    penteado: escolher(ROSTOS.penteados, `${nome}:penteado`),
    oculos: numeroDoTexto(`${nome}:oculos`) % 3 === 0,
  };
}

export function falaFinalDoCliente(chamado, recusado) {
  return escolher(FALAS_FINAIS[recusado ? 'recusado' : chamado.acao], `${chamado.cliente}:${chamado.id}`);
}
