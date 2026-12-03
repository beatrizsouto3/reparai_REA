const AREAS = ['#cabecalho', '#tela'];

function chaveDe(elemento) {
  return elemento.dataset.foco ?? elemento.getAttribute('aria-label') ?? elemento.textContent.trim();
}

export function guardarPosicao() {
  const ativo = document.activeElement;
  const dentroDoJogo = ativo?.closest(AREAS.join(', '));
  return {
    foco: dentroDoJogo ? { tag: ativo.tagName, chave: chaveDe(ativo) } : null,
    rolagens: [...document.querySelectorAll('[data-rolagem]')].map((el) => [el.dataset.rolagem, el.scrollLeft]),
  };
}

export function restaurarPosicao({ foco, rolagens }) {
  for (const [nome, posicao] of rolagens) {
    const faixa = document.querySelector(`[data-rolagem="${nome}"]`);
    if (faixa) faixa.scrollLeft = posicao;
  }
  if (!foco) return;
  const candidatos = document.querySelectorAll(AREAS.map((area) => `${area} ${foco.tag}`).join(', '));
  const alvo = [...candidatos].find((el) => chaveDe(el) === foco.chave && !el.disabled && el.tabIndex >= 0);
  if (alvo) alvo.focus({ preventScroll: true });
  else focarTitulo();
}

export function focarTitulo() {
  const alvo = document.querySelector('#tela h1') ?? document.getElementById('tela');
  alvo.tabIndex = -1;
  alvo.focus({ preventScroll: true });
}
