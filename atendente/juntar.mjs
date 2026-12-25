// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Joins the server into one file to paste into the Cloudflare dashboard: node atendente/juntar.mjs CAMINHO/worker.js
import fs from 'node:fs'; import path from 'node:path';
import { DADOS } from './listas.js'; import { INSTRUCOES } from './instrucoes.js'; import { NEOCOP } from './neocop.js'; import { SABER, NUMEROS } from './saber.js'; import { FALAS } from './falas.js';

const MARCA = '// OpenPOL, o servidor da conversa em um arquivo só. Feito por atendente/juntar.mjs: não edite, faça de novo.';
export function juntar(saber = { texto: SABER, numeros: NUMEROS }) {
  const le = f => fs.readFileSync(new URL(f, import.meta.url), 'utf8').replace(/\r\n/g, '\n').replace(/^import .*\n/gm, '').replace(/^export (?!default)/gm, '');
  const j = (x, n) => JSON.stringify(x, null, n);
  return [MARCA, `const DADOS = ${j(DADOS, 1)};`, `const INSTRUCOES = ${j(INSTRUCOES)};`, `const NEOCOP = ${j(NEOCOP, 1)};`, `const FALAS = ${j(FALAS, 1)};`, `const SABER = ${j(saber.texto)};`, `const NUMEROS = ${j(saber.numeros)};`, ...['pecas.js', 'tela.js', 'atender.js', 'servidor.js'].map(le)].join('\n\n');
}
export function foraDoProjeto(destino) {
  const raiz = path.resolve(import.meta.dirname, '..'), alvo = path.resolve(destino), dentro = path.relative(raiz, alvo);
  if (!dentro.startsWith('..') && !path.isAbsolute(dentro)) throw new Error('Escolha um caminho fora do projeto.'); return alvo;
}
export function escrever(destino, saber) {
  if (!destino) throw new Error('Diga onde escrever: node atendente/juntar.mjs CAMINHO/worker.js');
  const alvo = foraDoProjeto(destino);
  if (fs.existsSync(alvo) && !fs.readFileSync(alvo, 'utf8').startsWith(MARCA)) throw new Error('Já existe outro arquivo nesse caminho.');
  fs.writeFileSync(alvo, juntar(saber)); return alvo;
}
if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) try {
  if (process.argv[2]) foraDoProjeto(process.argv[2]); const saber = process.argv[2] ? await (await import('./saber.mjs')).refazer() : undefined;
  console.log(`Pronto: ${escrever(process.argv[2], saber)}, com ${saber.texto.length} letras do site`);
} catch (e) { console.error(e.message); process.exitCode = 1; }
