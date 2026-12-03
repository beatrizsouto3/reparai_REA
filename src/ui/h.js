// Mini-ajudante para criar elementos HTML sem usar innerHTML.
//
//   h('button', { class: 'btn', onClick: () => executarAcao() }, 'Clique')
//
// - props que começam com "on" viram eventos (onClick -> click)
// - "class" vira className
// - filhos podem ser texto, elementos, listas, null ou false (ignorados)

export function h(tag, props = {}, ...filhos) {
  const el = document.createElement(tag);
  for (const [chave, valor] of Object.entries(props ?? {})) {
    if (valor == null || valor === false) continue;
    if (chave.startsWith('on') && typeof valor === 'function') {
      el.addEventListener(chave.slice(2).toLowerCase(), valor);
    } else if (chave === 'class') {
      el.className = valor;
    } else if (chave === 'style' && typeof valor === 'object') {
      for (const [regra, conteudo] of Object.entries(valor)) {
        if (regra.startsWith('--')) el.style.setProperty(regra, conteudo);
        else el.style[regra] = conteudo;
      }
    } else {
      el.setAttribute(chave, valor === true ? '' : valor);
    }
  }
  for (const filho of filhos.flat(Infinity)) {
    if (filho == null || filho === false) continue;
    el.append(filho instanceof Node ? filho : String(filho));
  }
  return el;
}
