// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Whoever uses the OpenPOL name to deceive. Finding a clone does not authorize attacking it: we warn the public and ask for its removal.
import { plano, esqueleto, distancia, INVISIVEIS } from '../modulos/letras.js';
import { apontar } from './limites.js';
import { REGRA, NUNCA } from './textos.pt.js';
const NOME = 'openpol', ISCAS = ['ajuda', 'suporte', 'oficial', 'recupera', 'recuperacao', 'resgate', 'pix', 'pagamento', 'brasil', 'policia', 'atendimento', 'app', 'help', 'support', 'official', 'recovery', 'refund', 'police', 'pay', 'login', 'team', 'soporte', 'oficialbr', 'contato', 'doacao', 'donate', 'token', 'coin'];
const ALVO = esqueleto(NOME), ISCA = ISCAS.map(esqueleto);
export function examinarNome(nome, { oficiais = [] } = {}) {
  const cru = String(nome ?? '').trim(), limpo = plano(cru).replace(/^h(tt|xx)ps?:\/\//, '').replace(/[[(]\.[\])]/g, '.').replace(/^(www\.|@)/, '').replace(/[/?#].*$/, '');
  if (oficiais.map(plano).includes(limpo) && !cru.match(INVISIVEIS)) return null;
  const partes = limpo.split(/[^\p{L}\p{N}$@|]+/u).filter(Boolean), regras = new Set();
  for (const p of [...partes, ...partes.slice(1).map((x, i) => partes[i] + x)]) {
    const e = esqueleto(p);
    if (e === ALVO) { regras.add(p === NOME ? 'igual' : 'disfarce'); continue; }
    if (e.startsWith(ALVO) || e.endsWith(ALVO)) { const resto = e.startsWith(ALVO) ? e.slice(ALVO.length) : e.slice(0, -ALVO.length); if (ISCA.includes(resto) || /^\d+$/.test(p.replace(NOME, ''))) { regras.add('isca'); if (!p.includes(NOME)) regras.add('disfarce'); } continue; }
    if (e.length >= 6 && distancia(e, ALVO, 1) === 1) regras.add('letra');
  }
  if (regras.has('igual') && partes.some(p => ISCAS.includes(p))) regras.add('isca');
  if (!regras.size) return null;
  const grau = regras.has('disfarce') || regras.has('isca') ? 'alto' : 'olhar';
  return apontar({ id: `site-${limpo}`, alvo: { tipo: 'site', nome: cru }, regras: [...regras].map(r => ({ regra: r, texto: REGRA[r] })), protecao: 'avisarPublico', grau });
}
const PEDE = [
  ['dinheiro', /\b(pague|pagar|pagamento|deposit\w+|transfir\w+|taxa|pix|boleto|cobramos|custa|pay|fee|deposit|pague a)\b/], ['senha', /\b(senha|codigo (de|que)|token|password|codigo sms|verification code|contrasena)\b/], ['promessa', /\b(recuper\w+|devolv\w+|reembols\w+|recover|refund)\b.{0,40}\b(dinheiro|valor|perdas?|garanti\w+|100|money|funds)\b/], ['documento', /\b(cpf|rg|foto do documento|numero do cartao|cartao de credito|selfie|card number|passport)\b/], ['primeiro', /\b(identificamos|detectamos|encontramos|verificamos|notamos|selecionad\w+|we (detected|found|noticed))\b.{0,40}\b(voce|sua conta|seu|sua|you|your)\b/]
];
export function examinarContato(texto) {
  const frases = plano(texto).split(/(?<=[.!?;])\s+|\n/); const r = new Set();
  for (const f of frases) for (const [id, er] of PEDE) { const m = f.match(er); if (m && !/\b(nunca|jamais|nao|never|not|nem)\b/.test(f.slice(Math.max(0, m.index - 40), m.index))) r.add(id); }
  return [...r].map(id => ({ regra: id, texto: NUNCA[id] }));
}
