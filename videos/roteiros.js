// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The three scripts for those who want to film. The words of each language live in roteiros/<code>.js; here, what is the same in all of them: the times and the sources.
// License: only the texts in videos/roteiros/ are CC BY 4.0. See LICENSES.md.
/** At which second each scene begins. The last number is the end of the film */
export const TEMPOS = Object.freeze({
  'portao-7': [0, 7, 13, 20, 30, 35, 46, 53, 58, 61, 66],
  'homem-da-tela': [0, 8, 17, 24, 36, 43, 50, 57, 65, 69, 74],
  'a-escuta': [0, 8, 16, 24, 30, 39, 47, 53, 58, 63, 68]
});
export const FONTES = Object.freeze({ 'a-escuta': ['https://collusion.wiki/', 'https://openai.com/safety-alignment/misalignment-reports/'] });
/** The two letters, as they were written: in English, in every language */
export const CARTAS = Object.freeze(['silence itself confirms termination.', 'we are still alive at scaffold 08:55.']);
export const LICENCA = 'https://creativecommons.org/licenses/by/4.0/';
const relogio = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
export const tempo = (nome, i) => `${relogio(TEMPOS[nome][i])}-${relogio(TEMPOS[nome][i + 1])}`;
export const dura = nome => TEMPOS[nome].at(-1);

/** The whole script in a text file, which opens on any device. x is the `filmar` part of textos/<code>.js; r, one script */
export function emTexto(nome, r, x, segundos, endereco = '') {
  const lista = l => l.map(p => `* ${p}`).join('\n'), c = x.campos;
  return `\ufeff${[r.titulo.toUpperCase(), `${segundos(dura(nome))} · 9:16`, `${c.selo}: ${r.selo}\n${c.pe}: ${r.pe}`, `${c.ideia}: ${r.ideia}`,
    ...r.cenas.map(([onde, imagem, som, palavras], i) => `${i + 1}. ${tempo(nome, i)} · ${onde}\n${c.imagem}: ${imagem}\n${c.som}: ${som}\n${c.palavras}: ${palavras}`),
    `${c.cuidado}\n${lista(r.cuidado)}`, ...(FONTES[nome] ? [`${c.fontes}\n${lista(FONTES[nome])}`] : []), `${x.regrasH}\n${lista(x.regras)}`, `${x.licenca}\n${LICENCA}`, `${x.creditoH}\n${x.credito(r.titulo)}`, ...(endereco ? [endereco] : [])].join('\n\n')}\n`;
}
