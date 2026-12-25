// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Pieces for writing a language's list of signs (RISCOS, in situacoes.*.js). Device only: the sentence is never saved or sent.
export const una = (...l) => new RegExp(l.map(r => r.source).join('|'));
export const liso = t => String(t ?? '').normalize('NFD').replace(/\p{M}/gu, '').replace(/[\u2018\u2019\u02bc\u00b4`]/g, "'").toLowerCase().replace(/["“”«»]/g, '').replace(/(\p{L})\1{2,}/gu, '$1').replace(/\s+/g, ' ').trim();
export function recortar(texto, padrao) {
  const original = String(texto ?? ''), letras = []; let i = 0;
  // The order of the steps must match the one in `liso`.
  for (const c of original) { for (const x of c.normalize('NFD').replace(/\p{M}/gu, '').replace(/[\u2018\u2019\u02bc\u00b4`]/g, "'").toLowerCase().replace(/["“”«»]/g, '')) letras.push([x, i]); i += c.length; }
  const juntas = letras.map(l => l[0]).join('').match(/(\p{L})\1{2,}|\s+|[^]/gu) ?? []; let n = 0, t = ''; const onde = [];
  for (const g of juntas) { const x = /^\s/.test(g) ? ' ' : [...g][0], de = letras[n][1]; n += [...g].length; if (x === ' ' && !t) continue; t += x; for (let k = 0; k < x.length; k++) onde.push(de); }
  let resto = '', fim = 0, achou = false;
  for (const m of t.matchAll(padrao)) { if (!m[0]) continue; achou = true; resto += original.slice(fim, onde[m.index]) + ' . '; fim = onde[m.index + m[0].length] ?? original.length; }
  return achou ? resto + original.slice(fim) : null;
}
export const trocar = (t, trocas) => trocas.reduce((s, [de, para]) => s.replace(de, para), t);
/** Only long words are typo-corrected. Short ones are not: "matar" (kill) and "mudar" (change) are too close. */
export function emendar(texto, certas) {
  return texto.replace(/\p{L}{6,}/gu, p => certas.includes(p) ? p : certas.find(c => Math.abs(c.length - p.length) < 2 && c[0] === p[0] && quase(p, c)) ?? p);
}
function quase(a, b) {
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  const x = a.slice(i), y = b.slice(i); return x.slice(1) === y.slice(1) || x === y.slice(1) || x.slice(1) === y || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
}

// ---------- the hidden word ----------
// "vou me m4tar", "m a t a r", "su1cidio": many people write like this out of habit, because social networks hide these words.
const LATINAS = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', '@': 'a', $: 's', '!': 'i' }, RUSSAS = { 0: 'о', 3: 'з', 4: 'ч', 6: 'б', '@': 'а' };
const TROCADA = /(?<=\p{L})[0134567@$!](?=\p{L})|(?<![\p{L}\p{N}])[03@$](?=\p{L}{3})|(?<=\p{L}{4})[04@](?![\p{L}\p{N}])/gu, TAPADA = /(?<=\p{L})[*#](?=\p{L})/gu, COLADA = /(?<=\p{L})[._](?=\p{L})/gu; // the hyphen stays: 'week-end' is an ordinary word
// One letter at a time, four or more. In Chinese and Japanese this is ordinary writing
const SOLTA = '(?:(?![\\p{Script=Han}\\p{Script=Hiragana}\\p{Script=Katakana}])\\p{L}|[013457@$!])', SOLTAS = new RegExp(`(?<![\\p{L}\\p{N}])${SOLTA}(?:[ .\\-_*|/]{1,2}${SOLTA}(?![\\p{L}\\p{N}])){3,}`, 'gu'), juntar = m => m.replace(/[ .\-_*|/]+/g, '');
// The words that took the place of the others on social networks. "Desvivirse por alguien" is to care deeply for someone, and stays as it is
const APELIDOS = [[/(?<!\p{L})desviver(?!\p{L})/giu, 'matar'], [/(?<!\p{L})desvivir(me|se)?(?!\p{L})(?! por)/giu, 'matar$1'], [/鲨(?!鱼|魚)/gu, '杀'], [/(?<!\d)(\d{1,2}) ?(?:yo|y\/o)(?!\p{L})/giu, '$1 years old']];
/** The other ways of reading the sentence, with the hidden words in view. An empty list if nothing is hidden.
 *  In Arabic written with Latin letters, 2, 3, 5, 7 and 9 are already letters ("de7k" is laughter): there only the rest counts.
 *  It only serves to add: the sentence as the person wrote it is always read first. That is why "tenho 13 anos" stays whole */
export function descobrir(texto, sigla = '') {
  const original = String(texto ?? ''), russo = /\p{Script=Cyrillic}/u.test(original), certas = russo ? RUSSAS : LATINAS, letra = c => sigla === 'ar' && '357'.includes(c) ? c : certas[c] ?? c;
  // "me va a m a t a r": the first loose letter may be a word. Both readings count
  const juntas = [original.replace(SOLTAS, juntar), original.replace(SOLTAS, m => { const [, um, resto] = m.match(/^(.[ .\-_*|/]+)([^]*)$/u); return um + juntar(resto); })].map(t => trocar(t.replace(COLADA, ''), APELIDOS));
  const letras = um => t => t.replace(TROCADA, c => c === '1' && !russo ? um : letra(c)), bases = juntas.flatMap(t => [t, letras('i')(t), letras('l')(t)]);
  return [...new Set(bases.flatMap(t => t.search(TAPADA) >= 0 ? (russo ? 'аеиоуы' : 'aeiou').split('').map(v => t.replace(TAPADA, v)) : [t]))].filter(t => t !== original);
}
