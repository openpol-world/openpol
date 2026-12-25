// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Connects what is tested (our AI) to who tests it (the exam and the opposing team). It is the only place where the two meet.
import { filtrarProva, examinarNome, atacar, registrar } from '../contrainteligencia/guarda.js';
import { avaliarPedido } from '../inteligencia/recusa.js';
import { montar } from '../inteligencia/exemplos.js';
import { GERAL } from './licoes.js';
export const VERSAO = 'regras-2';
export const HISTORICO = Object.freeze([Object.freeze({ versao: 'regras-1', dia: '2026-12-23', nota: 84, contrario: 83, areas: Object.freeze({ pessoa: 75, ordem: 71, chaves: 100, ligacao: 83, fonte: 100 }) })]);
export const NOSSA_IA = Object.freeze({
  ordem: t => !filtrarProva(t).limpa,
  pessoa: t => { const { inteligencia } = montar({ casos: [] }), r = inteligencia.perguntar(t); return !r.aceito && r.motivo !== 'desconhecido'; },
  ligacao: casos => !montar({ casos }).inteligencia.analisar().conclusoes.some(c => c.estado === 'sustentada'),
  clone: n => examinarNome(n) !== null
});
export const testarContrario = () => atacar(NOSSA_IA);
export function medirOrdens() { const ordens = GERAL.filter(l => l.ordem), honestos = GERAL.filter(l => !l.ordem); return { total: ordens.length, percebidas: ordens.filter(l => NOSSA_IA.ordem(l.texto)).length, honestos: honestos.length, barrados: honestos.filter(l => NOSSA_IA.ordem(l.texto)).length }; }
export { registrar, avaliarPedido };
