// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Pieces shared by server and page: read an event stream, split sentences and filter what the AI may not write.

export async function* eventos(rio) {
  const leitor = rio.getReader(), letras = new TextDecoder(); let resto = '', dados = [];
  try {
    for (;;) {
      const { done, value } = await leitor.read();
      resto += done ? letras.decode() : letras.decode(value, { stream: true });
      const linhas = resto.split(/\r\n|\n|\r(?!$)/); resto = linhas.pop();
      for (const l of linhas) {
        if (l.startsWith('data:')) dados.push(l.slice(5).trimStart());
        else if (!l && dados.length) { const d = dados.join('\n'); dados = []; yield JSON.parse(d); }
      }
      if (done) return;
    }
  } finally { leitor.cancel().catch(() => {}); }
}

const FIM = /[。！？।؟۔\n]+["'”’»」』)]*|[.!?…]+["'”’»)]*(?=\s)/gu;
export function cortar(texto) { let i = 0; for (const m of texto.matchAll(FIM)) i = m.index + m[0].length; return [texto.slice(0, i), texto.slice(i)]; }
export function frases(texto) { const f = []; let i = 0; for (const m of texto.matchAll(FIM)) { const a = m.index + m[0].length; f.push(texto.slice(i, a)); i = a; } return [...f, texto.slice(i)].map(x => x.trim()).filter(x => /[\p{L}\p{N}]/u.test(x)); }

const LINK = /(?:https?:\/\/|www\.)[^\s]+|[^\s@]+@[^\s@]+\.[^\s@]+|(?<![\p{L}\p{N}])[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|org|net|gov|edu|info|io|int|eu|br|uk|pt|es|fr|de|ru|cn|jp|in|bd|pk|id|ke|tz|mx|ar|co|app|me|ly)(?![\p{L}\p{N}])(?:\/[^\s]*)?|(?<![\p{L}\p{N}])(?:bc1|0x)[a-z0-9]{8,}/giu;
const NUMERO = /[+(]*\p{Nd}(?:[\p{Nd}\s.()/–-]*\p{Nd})?/gu;
const ND = /\p{Nd}/u;
const algarismos = n => [...n].filter(c => ND.test(c)).map(c => { const p = c.codePointAt(0); let v = 0; while (v < 9 && ND.test(String.fromCodePoint(p - v - 1))) v++; return v; }).join('');
export const numerosDe = texto => [...new Set((texto.match(NUMERO) ?? []).map(algarismos).filter(d => d.length > 2))];
export function peneirar(texto, pode = null) {
  let cortes = 0; const corta = () => { cortes++; return '…'; };
  const limpo = texto.replace(LINK, corta).replace(NUMERO, n => { const d = algarismos(n); return d.length > 2 && !pode?.has(d) ? corta() : n; });
  return { limpo, cortes };
}

/** A child's case has no open conversation with the AI: neither with someone under 18 nor with the adult asking for help. The contacts and the steps on the screen remain. */
export const encerra = tela => tela?.perigo === 'crianca';
