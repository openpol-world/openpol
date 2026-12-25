// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Who may be next: kinds of places and countries, never a person. It also measures its own accuracy.
import { tr } from '../idiomas/tr.js';
import { AVISO, CHANCE, RAMO, PAIS, QUEM, LARGO } from './textos.pt.js';
import { idade } from './sinais.js';
const FALA = { pt: ['br', 'pt', 'mz', 'ao', 'cv'], es: ['mx', 'es', 'ar', 'co', 'cl'], en: ['us', 'gb', 'ng', 'in', 'ke'], fr: ['fr', 'sn'] };
const pontua = (casos, campo) => { const m = new Map(), hoje = Math.min(...casos.map(idade)); for (const c of casos) if (c[campo]) m.set(c[campo], (m.get(c[campo]) ?? 0) + .5 ** ((idade(c) - hoje) / 15)); return [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([v]) => v); };
export function estimar(casos) {
  const ordem = [...casos].sort((a, b) => idade(b) - idade(a)), vistos = pontua(casos, 'pais'), linguas = pontua(casos, 'idioma');
  const vizinhos = linguas.flatMap(l => FALA[l] ?? []).filter(p => !vistos.includes(p));
  const saltos = ordem.slice(1).map((c, i) => idade(ordem[i]) - idade(c)).sort((a, b) => a - b);
  return { setores: pontua(casos, 'ramo').slice(0, 3).map((v, i) => ({ v, chance: CHANCE[i], casos: casos.filter(c => c.ramo === v).length })), paises: [...vistos, ...vizinhos.slice(0, 2)].slice(0, 5), novos: vizinhos.slice(0, 2), ritmo: saltos.length ? saltos[Math.floor(saltos.length / 2)] : null, base: casos.length };
}
export function conferirPassado(casos) {
  const ordem = [...casos].sort((a, b) => idade(b) - idade(a)); let certos = 0, vezes = 0;
  for (let i = 2; i < ordem.length; i++) { const e = estimar(ordem.slice(0, i)); vezes++; if (e.setores.some(s => s.v === ordem[i].ramo) && e.paises.includes(ordem[i].pais)) certos++; }
  return { certos, vezes };
}
export function prepararAviso(h, casos, modulo) {
  const e = estimar(casos), passado = conferirPassado(casos), fina = passado.vezes >= 3 && passado.certos * 2 >= passado.vezes;
  const setores = fina ? e.setores.map(s => RAMO[s.v] ?? s.v) : pontua(casos, 'quem').map(q => QUEM[q] ?? q);
  return { titulo: AVISO.titulo(setores.length ? setores : [tr('todos')], modulo?.id ?? h.crimes[0]), abre: AVISO.abre(casos.length), paraQuem: setores, fina, passado, nota: fina ? null : LARGO, paises: e.paises.map(p => PAIS[p] ?? p), observar: modulo?.sinais?.slice(0, 3) ?? [], fazer: modulo?.primeirosPassos?.slice(0, 3).map(p => p.texto) ?? [], ressalva: AVISO.ressalva, estimativa: e };
}
