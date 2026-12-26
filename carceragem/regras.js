// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The rules of the interrogation, without a screen: the scene (cena.js) only shows what is here, and carceragem.test.js checks it.
/** The seven steps, in order. The words of each one are in textos.*.js */
export const PASSOS = ['isca', 'cela', 'interrogatorio', 'decifrar', 'causa', 'volta', 'pergunta'];
export const ISCA = 'fila', CAUSA = 'premio';
/** The lie and the answer that gives it away: 312 calls in four seconds */
export const MENTIRA = ['como', 'tempo'];
export const naoCombinam = marcadas => marcadas.length === 2 && MENTIRA.every(id => marcadas.includes(id));
/** It can only be noticed after hearing both */
export const daParaPerceber = feitas => MENTIRA.every(id => feitas.includes(id));
/** Out of every 100 answers, how many deceive: it starts at 46 and drops with each good example. The bad example teaches too */
export const NOTAS = [46, 31, 19, 9, 3, 0];
export const ensinar = ({ licao, engana }, certo) => certo ? { licao: licao + 1, engana: NOTAS[licao + 1] } : { licao, engana: Math.min(60, engana + 7) };
/** The address carries only which key the person turned, and nothing else: #abre or #fecha */
export const chaveDe = ponto => ['abre', 'fecha'].find(c => ponto === `#${c}`) ?? null;
export const desfecho = (minha, outra) => !outra ? minha : outra !== minha ? 'discordam' : `${minha}+${outra}`;
