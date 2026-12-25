// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The example stays only on this device: it saves the events in order and rebuilds everything through the Core.
// the screen never saves a result, only the history that leads to it.
import { Nucleo } from '../nucleo/nucleo.js';
import { CASOS, SOLUCIONADOS } from '../nucleo/exemplos.js';
import { Cartorio } from '../nucleo/cartorio.js';
import { trabalhar, noite } from './turno.js';
import { pessoa as doExemplo } from './gente.js';
import { ROTEIROS, MUNDO } from './textos.pt.js';
const ONDE = 'openpol.ordem.exemplo', NOVO = () => ({ eu: 'S-0417', dia: 1, eventos: [], pessoa: null });
let solto = null;
export function ler() { try { const v = JSON.parse(localStorage.getItem(ONDE)); if (v && Array.isArray(v.eventos)) return { ...NOVO(), ...v }; } catch { } return solto ?? NOVO(); }
export function guardar(v) { solto = v; try { localStorage.setItem(ONDE, JSON.stringify(v)); } catch { } return v; }
export function apagar() { solto = null; try { localStorage.removeItem(ONDE); } catch { } }
export const anotar = evento => { const v = ler(); v.eventos.push({ dia: v.dia, ...evento }); return guardar(v); };
export const passarNoite = () => { const v = ler(); v.eventos.push({ dia: v.dia, t: 'noite' }); v.dia += 1; return guardar(v); };
export function quem(id, v = ler()) { const p = v.pessoa; return p?.id && p.id === id ? { id: p.id, nome: p.nome, oficio: p.oficio, sentinela: p.sentinela === true, formadoPor: p.mestre ?? null, regiao: null, organizacao: null } : doExemplo(id); }
export const roteiroDe = (caso, vezes) => ROTEIROS[caso]?.[vezes] ?? ROTEIROS.releitura;
export async function montar(v = ler()) {
  let dia = 1; const nucleo = new Nucleo({ hoje: () => `dia-${dia}` }), noticias = [], jaFoi = new Set(), vezes = {}, tarefas = [], recados = [], cartorio = new Cartorio(nucleo);
  structuredClone([...CASOS, ...SOLUCIONADOS]).forEach(c => nucleo.abrir(c));
  for (const e of v.eventos) {
    dia = e.dia;
    try {
      if (e.t === 'turno') { const r = roteiroDe(e.caso, vezes[e.caso] ?? 0); vezes[e.caso] = (vezes[e.caso] ?? 0) + 1; for await (const _ of trabalhar(nucleo, quem(e.membro, v), e.caso, r.passos)); }
      if (e.t === 'noite') { const n = noite(nucleo, MUNDO.filter(m => !jaFoi.has(m.id))); n.forEach(x => { jaFoi.add(x.id); noticias.push({ ...x, dia: e.dia + 1 }); }); }
      if (e.t === 'tarefa') { tarefas.push(e); nucleo.diario.anotar({ quem: e.membro, oque: 'entregou a missão', caso: e.caso }); }
      if (e.t === 'recado') recados.push(e);
      if (e.t === 'viu') cartorio.ver(e.caso, 'sentinela', { quem: e.membro, motivo: 'leu o caso no Turno' });
      if (e.t === 'freio') { const p = quem(e.membro, v); if (p?.sentinela && p.oficio === e.oficio) nucleo.frear(e.oficio, e.motivo); }
      if (e.t === 'parar') nucleo.parar(e.oficios, e.motivo);
      if (e.t === 'religar') nucleo.religar(e.oficios);
    } catch { }
  }
  dia = v.dia; const eu = quem(v.eu, v) ?? doExemplo('S-0417');
  return { nucleo, cartorio, eu, dia: v.dia, noticias, vezes, tarefas, recados, eventos: v.eventos };
}
