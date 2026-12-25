// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The Council's example world: made-up people, votes and values, the same on each opening.
import { GENTE, pessoa } from '../central/gente.js';
import { DOS_ANCIOES } from './cadeiras.js';
export const SENTINELAS = GENTE.filter(p => p.sentinela);
const sorte = t => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); return ((h ^ h >>> 15) >>> 0) / 2 ** 32; };
const ordem = [...SENTINELAS].sort((a, b) => sorte(`lado${a.id}`) - sorte(`lado${b.id}`)).map(p => p.id), PRESSA = ordem.slice(0, 36), CAUTELA = ordem.slice(36);
const vota = (id, sa, sb) => new Map([[PRESSA, sa], [CAUTELA, sb]].flatMap(([l, n]) => [...l].sort((a, b) => sorte(id + a) - sorte(id + b)).map((m, i) => [m, i < n ? 'sim' : 'não'])));
export const HISTORICO = [['h1', 32, 4], ['h2', 5, 18], ['h3', 30, 5], ['h4', 33, 20], ['h5', 6, 19], ['h6', 31, 3], ['h7', 4, 17], ['h8', 29, 4], ['h9', 34, 19], ['h10', 5, 18]].map(([id, a, b]) => ({ id, votos: vota(id, a, b) }));
export const VOTOS = { p1: vota('p1', 31, 9), p2: vota('p2', 30, 16) };
const c = (id, como) => ({ pessoa: pessoa(id), como });
export const CADEIRAS_HOJE = [c('S-1088', 'eleita'), c('S-0871', 'eleita'), c('S-1522', 'eleita'), c('S-0282', 'eleita'), c('S-1119', 'eleita'), c('S-0747', 'sorteada'), c('S-0964', 'sorteada'), c('S-0561', 'sorteada'), c('S-1584', 'sorteada'), c('S-1708', 'sorteada'), DOS_ANCIOES];
export const ANTERIORES = ['S-0022', 'S-0031', 'S-0040', 'S-0049', 'S-0058', 'S-0499', 'S-0592', 'S-0313', 'S-1367', 'S-0096'];
export const CONTAS = { ano: 240000, chaves: ['chave-1', 'chave-2', 'chave-3'], entradas: [{ quem: 'Pessoas, de pouco em pouco (exemplo)', valor: 18400, dia: 2, muitas: true }, { quem: 'Organização de exemplo', valor: 60000, dia: 5 }, { quem: 'Cooperativa de exemplo', valor: 12000, dia: 9 }],
  saidas: [{ para: 'Máquinas onde a IA trabalha', valor: 21300, dia: 6 }, { para: 'Guarda das cópias do Diário', valor: 3800, dia: 7 }, { para: 'Revisão de segurança feita por gente de fora', valor: 9000, dia: 12 }] };
