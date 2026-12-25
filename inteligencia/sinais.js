// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// What can link cases: only things from the attack. Name, face, document and address have no type, so they do not exist.
import { plano, semInvisiveis, esqueleto } from '../modulos/letras.js';
export const PESO = Object.freeze({ pagamento: .9, conta: .85, numero: .85, site: .7, arquivo: .6, texto: .5, metodo: .25 });
export const FORTES = Object.freeze(['pagamento', 'conta', 'numero']);
const DOCUMENTO = /^\d{3}\.?\d{3}\.?\d{3}-?\d{2}$/, EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export class SinalRecusado extends Error {}

export function normalizar(tipo, valor) {
  const v = plano(valor);
  if (tipo === 'site') return v.replace(/^h(tt|xx)ps?:\/\//, '').replace(/[[(]\.[\])]/g, '.').replace(/^www\./, '').replace(/[/?#:].*$/, '');
  if (tipo === 'numero') return v.replace(/[^\d+]/g, '');
  if (tipo === 'texto') return v.replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim();
  if (tipo === 'conta') return v.replace(/^@/, '');
  return v;
}
export function limpar(s) {
  if (!s || !Object.hasOwn(PESO, s.tipo ?? '')) throw new SinalRecusado(`"${s?.tipo}" não é sinal de ataque. A Inteligência não guarda nada sobre pessoas.`);
  const valor = semInvisiveis(s.valor).trim();
  if (DOCUMENTO.test(valor) || EMAIL.test(valor)) throw new SinalRecusado('Isto identifica uma pessoa. O lugar é o Cofre, com quem foi atacado.');
  const chave = normalizar(s.tipo, valor);
  if (chave.length < 3) throw new SinalRecusado('Sinal curto demais para comparar.');
  return { tipo: s.tipo, valor, chave };
}
export const mesmoDisfarce = (a, b) => esqueleto(a) === esqueleto(b);
export const idade = c => c.abertoHa ?? c.dia;
export function doCaso(caso) {
  const r = [], por = (s, extra) => { try { r.push({ ...limpar(s), caso: caso.id, ...extra }); } catch (e) { if (!(e instanceof SinalRecusado)) throw e; } };
  for (const f of caso.fatos ?? []) for (const s of f.sinais ?? []) por(s, { ref: f.id, de: 'fato', confianca: f.confianca, origem: f.origem, suspeito: !!f.suspeito, ha: idade(caso) - f.dia });
  const ja = new Set(r.map(s => `${s.tipo}:${s.chave}`));
  for (const g of caso.ganchos ?? []) if (Object.hasOwn(PESO, g.tipo) && !ja.has(`${g.tipo}:${normalizar(g.tipo, g.valor)}`)) por(g, { ref: g.id, de: 'gancho', confianca: 'a conferir', origem: 'Vigia', suspeito: false, ha: idade(caso) - (g.desde ?? 1) });
  return r;
}
