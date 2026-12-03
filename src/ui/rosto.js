import { tracosDoCliente } from '../logica/clientes.js';

function forma(tag, atributos, filhos = []) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [nome, valor] of Object.entries(atributos)) el.setAttribute(nome, valor);
  el.append(...filhos);
  return el;
}

const BOCAS = {
  normal: 'M41 63 Q50 67 59 63',
  feliz: 'M38 60 Q50 76 62 60 Z',
  triste: 'M41 67 Q50 59 59 67',
};

const ATRAS = {
  longo: (cor) => [forma('path', { d: 'M22 46 Q22 14 50 14 Q78 14 78 46 L80 84 L20 84 Z', fill: cor })],
  trancas: (cor) => [forma('path', { d: 'M24 46 L18 86 L30 86 L34 50 Z M76 46 L82 86 L70 86 L66 50 Z', fill: cor })],
  cacheado: (cor) => [[28, 34], [38, 22], [50, 18], [62, 22], [72, 34], [24, 48], [76, 48]].map(([cx, cy]) => forma('circle', { cx, cy, r: 13, fill: cor })),
  coque: (cor) => [forma('circle', { cx: 50, cy: 13, r: 11, fill: cor })],
};

const FRENTE = {
  bone: (cor, roupa) => [
    forma('path', { d: 'M26 40 Q26 18 50 18 Q74 18 74 40 Z', fill: roupa }),
    forma('path', { d: 'M24 38 H82 Q82 45 74 45 H24 Z', fill: roupa, stroke: '#00000033', 'stroke-width': 1.5 }),
  ],
  cacheado: (cor) => [forma('path', { d: 'M25 46 Q24 16 50 16 Q76 16 75 46 Q64 34 50 36 Q36 34 25 46 Z', fill: cor })],
};

function franja(cor) {
  return [forma('path', { d: 'M26 46 Q24 18 50 18 Q76 18 74 46 Q68 32 54 32 Q38 33 26 46 Z', fill: cor })];
}

function oculos() {
  return [39, 61].map((cx) => forma('circle', { cx, cy: 50, r: 9, fill: '#ffffff30', stroke: '#14202a', 'stroke-width': 2 }))
    .concat(forma('path', { d: 'M48 50 H52', stroke: '#14202a', 'stroke-width': 2 }));
}

export function rostoDoCliente(nome, expressao = 'normal') {
  const t = tracosDoCliente(nome);
  return forma('svg', { viewBox: '0 0 100 100', class: 'rosto', 'aria-hidden': 'true', 'data-expressao': expressao }, [
    forma('rect', { width: 100, height: 100, fill: t.fundo }),
    ...(ATRAS[t.penteado]?.(t.cabelo) ?? []),
    forma('path', { d: 'M14 104 Q16 80 50 80 Q84 80 86 104 Z', fill: t.roupa }),
    forma('rect', { x: 42, y: 68, width: 16, height: 18, rx: 7, fill: t.pele }),
    forma('ellipse', { cx: 50, cy: 49, rx: 25, ry: 28, fill: t.pele }),
    ...(FRENTE[t.penteado]?.(t.cabelo, t.roupa) ?? franja(t.cabelo)),
    ...[40, 60].flatMap((cx) => [
      forma('ellipse', { cx, cy: 50, rx: 5, ry: 5.5, fill: '#fff' }),
      forma('circle', { cx, cy: 50.5, r: 3, fill: '#1d1a18' }),
    ]),
    ...(t.oculos ? oculos() : []),
    forma('path', { d: BOCAS[expressao], fill: expressao === 'feliz' ? '#fff' : 'none', stroke: '#2b0f0c', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
  ]);
}
