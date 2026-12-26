// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Where the screen of light opens when the person has moved Neo. It is only sums: projecao.js does the drawing.
// There are four spaces around him: above, below and on both sides. The screen goes to the one that leaves it largest: with him at the top, it opens downwards; in the right corner, to the left. Where it does not fit whole, it shrinks.
/** `rosto`: the circle. `fala`: the conversation beside him, or null. `quer({ largo, espaco })`: the size the screen would like to have there. `minimo`: below this height, the conversation steps out of the way.
    Returns the rectangle of the screen, `onde` it ended up, `baixa` (the close button goes inside) and `apertada` (the conversation waits hidden) */
export function vaga({ L, A, rosto, fala = null, quer, minimo = 230, beira = 8 }) {
  const junta = q => ({ left: Math.min(rosto.left, q.left), right: Math.max(rosto.right, q.right), top: Math.min(rosto.top, q.top), bottom: Math.max(rosto.bottom, q.bottom) });
  const melhor = b => {
    const f = 14, vagas = [['cima', 0, 0, L, b.top - f], ['baixo', 0, b.bottom + f, L, A - b.bottom - f], ['esquerda', 0, 0, b.left - f, A], ['direita', b.right + f, 0, L - b.right - f, A]]; let r = null;
    for (const [onde, x, y, largo, alto] of vagas) for (const baixa of [false, true]) {
      const alem = baixa ? beira : 54, espaco = alto - alem - beira; if (largo < 120 || espaco < 60) continue; const t = quer({ largo, espaco }), l = Math.min(t.l, largo - 2 * beira), a = Math.min(t.a, espaco), nota = l * Math.min(a, l * 1.4) * (baixa ? 1 : 1.2); // a narrow tall strip is no good for reading; and with the close button outside, the scene stays whole
      if (!r || nota > r.nota) r = { onde, baixa, nota, l, a, x: x + (largo - l) / 2, y: y + alem + (espaco - a) / 2 };
    }
    return r;
  };
  const com = fala && melhor(junta(fala)); if (com && com.a >= minimo) return { ...com, apertada: false };
  const so = melhor(rosto); return so ? { ...so, apertada: Boolean(fala) } : { onde: 'cima', baixa: true, apertada: Boolean(fala), l: L - 2 * beira, a: Math.max(60, A / 2), x: beira, y: beira };
}
