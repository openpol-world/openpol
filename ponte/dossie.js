// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// For whoever receives a demand: what is public, with the company's answer next to it, whole and the same size.
import { pedir } from '../nucleo/porteiro.js';
export const RESPOSTAS = Object.freeze({ resolvi: 'resolvi', prazo: 'prazo', contesto: 'contesto' });
// Only date, deadline and checked fact. Title, account and clues are left out: they could help find the person attacked.
export function dossie(caso) {
  const conferidos = caso.fatos.filter(f => f.confianca === 'conferido'), p = caso.prazos[0];
  const porta = pedir({ tipo: 'relogioPublico', caso: caso.id, prova: conferidos.map(f => f.id), contraditorio: { resistiu: true } }, caso);
  if (!porta.liberada || !p) throw new Error('Este relógio não pode ser público.');
  return { numero: caso.numero, hoje: caso.dia, empresa: p.quem, prazo: p.ate, atraso: Math.max(0, caso.dia - p.ate), fatos: conferidos.map(({ id, dia, texto }) => ({ id, dia, texto, contestado: false })), relogio: 'correndo', resposta: null };
}
export function responder(d, { tipo, texto, fato, dias }) {
  if (!Object.hasOwn(RESPOSTAS, tipo ?? '')) throw new Error('tipo'); const t = String(texto ?? '').trim(); if (t.length < 10) throw new Error('texto'); if (t.length > 3000) throw new Error('longo');
  const n = structuredClone(d); n.resposta = { tipo, texto: t, dia: d.hoje };
  if (tipo === 'resolvi') n.relogio = 'conferindo';
  if (tipo === 'contesto') { const f = n.fatos.find(x => x.id === fato); if (!f) throw new Error('fato'); f.contestado = true; n.relogio = 'revisao'; }
  if (tipo === 'prazo') { if (!Number.isInteger(dias) || dias < 1 || dias > 30) throw new Error('dias'); n.resposta.dias = dias; }
  return n;
}
