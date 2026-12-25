// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The right of reply works against us: it tries to knock down each conclusion before someone is harmed.
import { TENTATIVA } from './textos.pt.js';
import { falaDePessoa } from './recusa.js';
const MUITO = 90;

const TESTES = [
  ['pessoa', 'derruba', h => falaDePessoa(h.texto)],
  ['plantado', 'derruba', h => h.base.some(o => o.suspeito) && !sustenta(h, o => !o.suspeito)],
  ['comum', 'derruba', h => h.sinais.every(s => s.comum)],
  ['origem', 'derruba', h => { const o = new Set(h.base.filter(b => b.de === 'fato').map(b => b.origem)); return o.size === 1 && h.casos.length > 1 && !h.base.some(b => b.confianca === 'conferido'); }],
  ['copiado', 'falta', h => h.sinais.every(s => s.tipo === 'texto')],
  ['conferido', 'falta', h => !h.base.some(o => o.de === 'fato' && o.confianca === 'conferido' && !o.suspeito)],
  ['forca', 'falta', h => 1 - h.sinais.reduce((p, s) => p * (1 - s.peso), 1) < .6],
  ['unico', 'pesa', h => h.sinais.length === 1],
  ['tempo', 'pesa', h => maiorSalto(h) > MUITO, h => maiorSalto(h)]
];
const sustenta = (h, vale) => h.sinais.some(s => !s.comum && new Set(s.ocorrencias.filter(o => h.casos.includes(o.caso) && vale(o)).map(o => o.caso)).size > 1);
export function maiorSalto(h) {
  let m = 0; for (const s of h.sinais) { const d = s.ocorrencias.filter(o => h.casos.includes(o.caso)).map(o => o.ha).sort((a, b) => a - b); for (let i = 1; i < d.length; i++) m = Math.max(m, d[i] - d[i - 1]); } return m;
}
export function contradizer(h) {
  const tentativas = TESTES.map(([id, efeito, teste, extra]) => {
    const caiu = !!teste(h), t = TENTATIVA[id], sim = typeof t.sim === 'function' ? t.sim(extra(h)) : t.sim;
    return { id, pergunta: t.pergunta, resultado: caiu ? efeito : 'resistiu', porque: caiu ? sim : t.nao };
  });
  const tem = r => tentativas.filter(t => t.resultado === r).length;
  const estado = tem('derruba') ? 'derrubada' : tem('falta') ? 'aberta' : 'sustentada';
  return { hipotese: h.id, resistiu: estado === 'sustentada', estado, certeza: estado !== 'sustentada' || tem('pesa') > 1 ? 'fraca' : tem('pesa') ? 'media' : 'forte', tentativas };
}
