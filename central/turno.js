// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The Shift: the Sentinel joins a case, the AI investigates with them and leaves a hook in the world.

import { JANELAS, limpar } from '../nucleo/cartorio.js';

// A Sentinel sees only their window in the Registry, plus who left each hook and never the country, which with the account would help guess who it is.
export function vistaCega(c) { const { pais, idioma, ...v } = JANELAS.sentinela(c); return { ...v, ganchos: v.ganchos.map((g, i) => ({ ...g, posto: c.ganchos[i].posto?.membro ?? null })) }; }
const SINAIS = [/[\w.+-]+@[\w-]+\.[\w.]+/g, /(?:https?:\/\/|www\.)\S+/gi, /(?<!\w)@[\w.]{3,}/g, /\+?\d[\d\s().-]{7,}\d/g];
export const identifica = v => SINAIS.some(r => { r.lastIndex = 0; return r.test(String(v ?? '')); });
export { limpar };

const igual = (a, b) => a.tipo === b.tipo && String(a.valor).trim().toLowerCase() === String(b.valor).trim().toLowerCase();
export const entrarDeGuarda = (nucleo, membro) => ({ casos: nucleo.turno(membro).map(vistaCega), parcela: nucleo.parcela(membro) });

export async function* trabalhar(nucleo, membro, id, roteiro) {
  const { esquecido } = nucleo.darForca(membro, id), c = nucleo.caso(id);
  yield { tipo: 'forca', esquecido: esquecido ? vistaCega(esquecido) : null };
  for (const p of roteiro) {
    if (nucleo.modo !== 'livre') throw new Error('O freio foi puxado. A IA parou no meio.');
    let saida = {};
    if (p.tipo === 'fato') { const n = c.fatos.length; nucleo.fatoNovo({ sinais: [c.ganchos[0]], texto: p.oque, origem: p.quem, confianca: p.confianca }); saida = { fato: c.fatos[n]?.id }; }
    if (p.tipo === 'hipotese') { const h = c.hipoteses.find(x => x.id === p.id); if (h) h.estado = p.estado; else c.hipoteses.push({ id: p.id, texto: p.oque, estado: p.estado, prova: [] }); }
    if (p.tipo === 'gancho') nucleo.gancho(id, { id: `g${c.ganchos.length + 1}`, ...p.gancho, desde: c.dia, posto: { membro: membro.id } });
    if (p.tipo === 'pedir') saida = { resposta: nucleo.pedir({ caso: id, tipo: p.acao, prova: p.prova, contraditorio: { resistiu: true } }) };
    if (p.tipo !== 'fato' && p.tipo !== 'pedir') nucleo.diario.anotar({ quem: p.quem, oque: p.oque, caso: id, motivo: `turno de ${membro.id}` });
    yield { ...p, ...saida };
  }
}

export function noite(nucleo, mundo) {
  for (const c of nucleo.casos.values()) if (c.estado !== 'solucionado') c.dia += 1;
  const noticias = nucleo.parado ? [] : acordar(nucleo, mundo);
  for (const c of nucleo.casos.values()) if (c.estado !== 'solucionado') for (const p of c.prazos) if (p.estado === 'vence hoje') { p.estado = 'perdido'; c.passos.push({ dia: c.dia, quem: 'Relógio', texto: `${p.quem} perdeu o prazo.` }); }
  return noticias;
}
function acordar(nucleo, mundo) {
  return mundo.flatMap(m => nucleo.fatoNovo({ sinais: [m.sinal], texto: m.texto, origem: m.origem ?? 'mundo', confianca: m.confianca ?? 'provável' }).flatMap(c => {
    const meus = c.ganchos.filter(g => g.posto && igual(g, m.sinal));
    if (meus.length && m.confirmada) nucleo.solucionar(c.id, 'quem foi atacado');
    return meus.map(g => ({ id: m.id, membro: g.posto.membro, caso: c.id, numero: c.numero, desde: g.desde, gancho: g.id, hora: m.hora, solucionado: c.estado === 'solucionado' }));
  }));
}

// Whoever leaves writes a line for whoever comes in. Short, and with nothing that identifies.
export function recado(texto) {
  const t = String(texto ?? '').trim().replace(/\s+/g, ' ');
  if (!t) return null;
  if (t.length > 160) throw new Error('O recado cabe em 160 letras.');
  if (identifica(t)) throw new Error('Tire o que identifica alguém: número, e-mail, perfil ou endereço.');
  return t;
}
