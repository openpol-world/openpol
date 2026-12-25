// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// What the AI for one case costs. The donation page uses this calculation, and anyone can redo it: node chamado/contas.js
// Public price of a model anyone can download (Kimi K3.1 Pro), in dollars per million pieces of text. Read on 2026-12-23
export const PRECO = Object.freeze({ entrada: 2, repetida: .2, saida: 10 });
// ASSUMPTION: nothing here has been measured yet. When there is a real test, these numbers change first.
export const SUPOSICAO = Object.freeze({
  abrir: { entrada: 400e3, repetida: 1.6e6, saida: 60e3 },
  acordar: { entrada: 60e3, repetida: 200e3, saida: 9e3 },
  reler: { entrada: 150e3, repetida: 0, saida: 10e3 },
  descontoEmLote: .4, novosPorMes: 10e3, abertos: 100e3, fatosPorDia: 50e3, fatosQueAcordam: .05, versoesPorAno: 4
});
// What a common donation is worth: the average donation to Wikipedia, from the 2024 and 2025 report of the foundation that runs it
export const DOACAO_MEDIA = 10.15;
/** Has the vault had no outgoing payment yet? Taken from the accounts: at the first negative line, even unconfirmed, the sentence must disappear. */
export const semSaida = livro => !livro.linhas.some(l => l.valor < 0);
const custo = u => (u.entrada * PRECO.entrada + u.repetida * PRECO.repetida + u.saida * PRECO.saida) / 1e6;
export function conta(s = SUPOSICAO) {
  const abrir = s.novosPorMes * custo(s.abrir), vigiar = s.fatosPorDia * s.fatosQueAcordam * custo(s.acordar) * 30, reler = s.abertos * custo(s.reler) * (1 - s.descontoEmLote) * s.versoesPorAno / 12, mes = abrir + vigiar + reler;
  return { abrir, vigiar, reler, mes, porCaso: mes / s.novosPorMes };
}
// The five steps of our AI. Prices per GPU and per hour, in dollars, read on 2026-12-24. The sources are in recursos.pt.js
export const PLACA = Object.freeze({ ajuste: 11, H200: 5.14, B200: 8.81, sobraB200: 5.29 });
// ASSUMPTION: 16 GPUs for the large model. Storing 2.8 trillion numbers at 4 bits is 1.4 TB, and we double it to work.
// Training from scratch repeats Covenant-72B: 110 thousand steps, 30 per round, 21 minutes per round, on average 16.9 groups of 8 GPUs.
export const TREINO = Object.freeze({ grande: 16, pequena: { placas: 8, horas: 10 }, zero: { passos: 110e3, porRodada: 30, minutos: 21, grupos: 16.9, porGrupo: 8 } });
const cerca = v => Number(v.toPrecision(2));
export function degraus() {
  const { grande, pequena, zero } = TREINO, horas = zero.passos / zero.porRodada * zero.minutos / 60, placas = zero.grupos * zero.porGrupo;
  return { horas, placas, valores: [[cerca(conta().porCaso)], [cerca(pequena.placas * pequena.horas * PLACA.ajuste)], [cerca(grande * 24 * PLACA.ajuste)], [PLACA.H200, PLACA.B200].map(p => cerca(grande * 730 * p)), [PLACA.sobraB200, PLACA.B200].map(p => cerca(placas * horas * p))] };
}
if (typeof process !== 'undefined' && process.argv?.[1]?.replace(/\\/g, '/').endsWith('chamado/contas.js')) console.log(Object.fromEntries(Object.entries(conta()).map(([k, v]) => [k, `US$ ${v.toFixed(k === 'porCaso' ? 3 : 0)}`])));
