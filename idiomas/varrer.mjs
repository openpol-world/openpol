// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// What is still left to translate in a language: node idiomas/varrer.mjs es
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { modulos, faltaNa, SALAS } from '../chamado/gerar.mjs'; import { IDIOMAS } from './lista.js';
const casa = path.join(import.meta.dirname, '..'), PT = /[ãõçáéíóúâêôà]|\b(de|da|do|dos|das|não|para|com|que|uma|um|os|as|em|por|sem|só|pela|pelo|é|ou|se|no|na)\b/i;
const TECNICO = /^[\s.#/\\]|^https?:|^\w+(\.[\w-]+)+$|[<>{}=]{1}.*[<>;=]|^[a-z-]+(\s[a-z-]+)?$|\(\?|\\[bwsd]|^data-|\.js$/;
export function frasesDe(texto) {
  const s = texto.replace(/^\s*\/\/.*$/gm, '').replace(/\/\*[^]*?\*\//g, ''), l = new Set();
  for (const [x] of s.matchAll(/'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`/g)) {
    let c = x.slice(1, -1).replace(/\\n/g, '\n').replace(/\\(['"`\\])/g, '$1'); if (x[0] === '`') c = c.replace(/\$\{[^{}]*\}/g, '{}');
    if (c.includes('${') || TECNICO.test(c.replaceAll('{}', '')) && !/[ãõçáéíóúâêô]/i.test(c) || !/[a-zà-ú]{2}/i.test(c.replaceAll('{}', ''))) continue;
    if (/\s/.test(c.trim()) ? PT.test(c) : /[ãõçáéíóúâêô]/i.test(c)) l.add(c);
  }
  return [...l];
}
const contato = m => m === 'modulos/papeis.js' || m.startsWith('modulos/paises/');
export async function todas() {
  const vistos = new Set(['chamado/convite.js']); for (const sala of SALAS) for (const [, f] of fs.readFileSync(path.join(casa, sala, 'index.html'), 'utf8').matchAll(/<script type="module" src="([^"]+)"/g)) for (const m of await modulos(path.posix.join(sala, f))) vistos.add(m);
  const r = {}; for (const m of [...vistos].filter(m => !/\.\w\w\.js$/.test(m) && !m.startsWith('idiomas/') && m !== 'forja/licoes.js').sort()) { const l = frasesDe(fs.readFileSync(path.join(casa, m), 'utf8')); if (l.length) r[m] = l; } return r;
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const l = IDIOMAS.find(x => x.sigla === process.argv[2]); if (!l || l.sigla === 'pt') { console.error(`Diga a língua: ${IDIOMAS.map(x => x.sigla).filter(x => x !== 'pt').join(' ')}`); process.exit(1); }
  const frasesEm = async sigla => { const f = path.join(casa, `idiomas/frases.${sigla}.js`); return fs.existsSync(f) ? (await import(pathToFileURL(f).href)).FRASES : {}; };
  const faltam = faltaNa(l), ja = await frasesEm(l.sigla), ingles = await frasesEm('en'), sem = l => l.filter(x => !Object.hasOwn(ja, x)), codigo = Object.entries(await todas()); let n = 0;
  const mostra = (titulo, frases) => { n += frases.length; if (frases.length) console.log(`\n// ${titulo}\n${frases.map(x => `  ${JSON.stringify(x)}: '',${ingles[x] && l.sigla !== 'en' ? ` // ${ingles[x]}` : ''}`).join('\n')}`); };
  console.log(faltam.length ? `Arquivos que faltam:\n  ${faltam.join('\n  ')}` : 'Nenhum arquivo falta.');
  if (l.sigla !== 'en') mostra('idiomas/frases', sem(Object.keys(ingles)));
  for (const [m, frases] of codigo) if (contato(m) !== (l.sigla === 'en')) mostra(m, sem(frases));
  console.log(`\n${n} frases do código sem tradução em ${l.nome}.`);
}
