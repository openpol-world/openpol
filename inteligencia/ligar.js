// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The Web: joins cases by equal or similar signals, using indexes.
import { doCaso, PESO } from './sinais.js';
import { esqueleto, distancia, trios, semelhanca } from '../modulos/letras.js';
export const PARECIDO = Object.freeze({ texto: .5, disfarce: .85, letra: .7 });

class Grupos { #pai = new Map(); raiz(x) { let r = x; while (this.#pai.has(r)) r = this.#pai.get(r); while (this.#pai.has(x)) { const p = this.#pai.get(x); this.#pai.set(x, r); x = p; if (x === r) break; } return r; } une(a, b) { a = this.raiz(a); b = this.raiz(b); if (a !== b) this.#pai.set(b, a); } }
export { Grupos };

const semUma = s => { const r = [s]; for (let i = 0; i < s.length; i++) r.push(s.slice(0, i) + s.slice(i + 1)); return r; };
// Accounts, numbers and payments link only when identical: one different digit is another person.
function parecidos(chaves) {
  const pares = [], sites = new Map(), porTrio = new Map(), textos = new Map();
  for (const k of chaves) {
    if (k.startsWith('site:')) {
      const v = k.slice(5), e = esqueleto(v), vistos = new Set([k]);
      for (const s of new Set(e.length >= 8 ? semUma(e) : [e])) { for (const [k2, e2] of sites.get(s) ?? []) if (!vistos.has(k2)) { vistos.add(k2); const d = distancia(e, e2, 1); if (d <= 1) pares.push([k2, k, d ? PARECIDO.letra : PARECIDO.disfarce]); } (sites.get(s) ?? sites.set(s, []).get(s)).push([k, e]); }
    } else if (k.startsWith('texto:')) {
      const t = trios(k.slice(6)), conta = new Map();
      for (const x of t) { for (const k2 of porTrio.get(x) ?? []) conta.set(k2, (conta.get(k2) ?? 0) + 1); (porTrio.get(x) ?? porTrio.set(x, []).get(x)).push(k); }
      for (const [k2, n] of conta) if (n * 3 >= t.size) { const s = semelhanca(t, textos.get(k2)); if (s >= PARECIDO.texto) pares.push([k2, k, s]); }
      textos.set(k, t);
    }
  }
  return pares;
}

export function tecer(casos, { comuns = [] } = {}) {
  const todos = casos.flatMap(doCaso), chaves = new Map();
  for (const s of todos) { const k = `${s.tipo}:${s.chave}`; (chaves.get(k) ?? chaves.set(k, []).get(k)).push(s); }
  const junta = new Grupos(), quase = new Map(), pares = parecidos(chaves.keys());
  for (const [a, b] of pares) junta.une(a, b);
  for (const [a, , g] of pares) { const r = junta.raiz(a); quase.set(r, Math.min(quase.get(r) ?? 1, g)); }
  const grupos = new Map(); for (const [k, l] of chaves) { const r = junta.raiz(k); (grupos.get(r) ?? grupos.set(r, []).get(r)).push(...l); }

  const crimeDe = new Map(casos.map(c => [c.id, c.crime])), listados = new Set(comuns.map(c => c.toLowerCase()));
  const sinais = [];
  for (const [k, oc] of grupos) {
    const ids = [...new Set(oc.map(o => o.caso))]; if (ids.length < 2) continue;
    const tipo = oc[0].tipo, quantosCrimes = new Set(ids.map(i => crimeDe.get(i))).size, grau = quase.get(k) ?? 1;
    const comum = oc.some(o => listados.has(o.chave)) || (!['pagamento', 'conta', 'numero'].includes(tipo) && quantosCrimes >= 4);
    sinais.push({ id: `s-${k.replace(/[^\p{L}\p{N}]+/gu, '-')}`, tipo, valor: oc[0].valor, valores: [...new Set(oc.map(o => o.valor))], casos: ids, ocorrencias: oc, grau, parecido: grau < 1, comum, peso: comum ? .05 : PESO[tipo] * grau });
  }
  sinais.sort((a, b) => b.casos.length - a.casos.length || b.peso - a.peso || a.id.localeCompare(b.id));

  const mapa = new Map();
  for (const s of sinais) { if (s.casos.length > 60) continue; for (let i = 0; i < s.casos.length; i++) for (let j = i + 1; j < s.casos.length; j++) { const [a, b] = [s.casos[i], s.casos[j]].sort(), k = `${a}|${b}`; (mapa.get(k) ?? mapa.set(k, { id: k, de: a, para: b, sinais: [] }).get(k)).sinais.push(s); } }
  const ligacoes = [...mapa.values()].map(l => ({ ...l, sinais: l.sinais.map(s => s.id), forca: 1 - l.sinais.reduce((p, s) => p * (1 - s.peso), 1), comum: l.sinais.every(s => s.comum) }));

  const f = new Grupos(); for (const s of sinais) if (!s.comum) s.casos.forEach(c => f.une(s.casos[0], c));
  const fam = new Map(); for (const c of casos) { const r = f.raiz(c.id); (fam.get(r) ?? fam.set(r, []).get(r)).push(c.id); }
  const familias = [...fam.values()].filter(l => l.length > 1).map((ids, i) => ({ id: `t${i + 1}`, casos: ids, sinais: sinais.filter(s => !s.comum && ids.includes(s.casos[0])).map(s => s.id) }));
  const presos = new Set(sinais.flatMap(s => s.casos));
  return { sinais, ligacoes, familias, sozinhos: casos.filter(c => !presos.has(c.id)).map(c => c.id) };
}
