// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Neutral text tools, used separately by Intelligence and Counterintelligence.
export const INVISIVEIS = /[\u00ad\u034f\u061c\u115f\u1160\u17b4\u17b5\u180b-\u180e\u200b-\u200f\u202a-\u202e\u2060-\u206f\u3164\ufe00-\ufe0f\ufeff\uffa0]|\udb40[\udc00-\udfff]/g;
export const semInvisiveis = t => String(t ?? '').replace(INVISIVEIS, '');
export const semAcento = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export const plano = t => semAcento(semInvisiveis(t).normalize('NFKC')).toLowerCase().replace(/\s+/g, ' ').trim();
const SOSIAS = { а: 'a', е: 'e', о: 'o', р: 'p', с: 'c', у: 'y', х: 'x', і: 'i', ј: 'j', ѕ: 's', ԁ: 'd', ԛ: 'q', ո: 'n', м: 'm', т: 't', к: 'k', н: 'h', в: 'b', α: 'a', ο: 'o', ρ: 'p', ν: 'v', ε: 'e', ι: 'i', κ: 'k', τ: 't', ɡ: 'g', ı: 'i', ł: 'l', ø: 'o', 0: 'o', 1: 'l', 3: 'e', 4: 'a', 5: 's', 7: 't', '@': 'a', $: 's', '|': 'l' };
export const semSosias = t => [...plano(t)].map(c => SOSIAS[c] ?? c).join('');
export const esqueleto = t => semSosias(t).replace(/rn/g, 'm').replace(/vv/g, 'w').replace(/i/g, 'l');
export function distancia(a, b, teto = Infinity) {
  if (Math.abs(a.length - b.length) > teto) return teto + 1;
  let antes = Array.from({ length: b.length + 1 }, (_, i) => i), antes2;
  for (let i = 1; i <= a.length; i++) {
    const linha = [i];
    for (let j = 1; j <= b.length; j++) {
      linha[j] = Math.min(antes[j] + 1, linha[j - 1] + 1, antes[j - 1] + (a[i - 1] !== b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) linha[j] = Math.min(linha[j], antes2[j - 2] + 1);
    }
    antes2 = antes; antes = linha;
  }
  return antes[b.length];
}
export const trios = t => { const s = ` ${plano(t).replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ')} `, r = new Set(); for (let i = 0; i < s.length - 2; i++) r.add(s.slice(i, i + 3)); return r; };
export function semelhanca(a, b) { const x = a instanceof Set ? a : trios(a), y = b instanceof Set ? b : trios(b); let i = 0; for (const t of x) if (y.has(t)) i++; return x.size + y.size ? i / (x.size + y.size - i) : 0; }
