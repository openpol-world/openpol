// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP's trade on the day of publication: with the addresses of the site and of the code filled in, it does not learn that the project "has not been published yet", and it does not learn any link either.
// The addresses here are examples. Nothing leaves the computer.
import test from 'node:test'; import assert from 'node:assert/strict';
import { PUBLICACAO } from '../chamado/publicacao.js';
import { spawnSync } from 'node:child_process'; import { pathToFileURL } from 'node:url'; import path from 'node:path';

// What stops being true on the day, however it is written: with or without a capital letter, at the start or in the middle of a sentence
const SO_ANTES = /não foi publicad|for publicad|ainda não está publicad|abre em breve|primeira leitura ainda não/i;

test('publicado, o ofício não diz que falta publicar e não leva link: o endereço só aparece na tela', async () => {
  const antes = { casa: PUBLICACAO.casa, site: PUBLICACAO.site };
  // empty them before reading: while the project is private the addresses are empty, and in the copy that goes live they are already filled in. The test holds in both
  const { saber } = await import('./saber.mjs'); Object.assign(PUBLICACAO, { casa: '', site: '' }); const semEndereco = (await saber()).texto;
  Object.assign(PUBLICACAO, { casa: 'https://github.com/exemplo/projeto', site: 'https://exemplo.github.io/projeto/' });
  try {
    const { texto } = await saber(), oficial = texto.slice(texto.indexOf('O único endereço oficial')).slice(0, 400);
    assert.ok(texto.includes('O único endereço oficial'), 'a página do endereço oficial entra no ofício');
    assert.doesNotMatch(PUBLICACAO.cofre ? texto : texto.replace(/abre em breve/gi, ''), SO_ANTES, 'no dia, ele não pode dizer que o projeto não existe, que o endereço ainda vem ou que a doação ainda vai abrir');
    assert.doesNotMatch(texto, /https?:\/\/|exemplo\.github\.io|github\.com/i, 'link que a IA escreve vira reticências: o ofício não leva nenhum');
    assert.equal(oficial.split('(o endereço só aparece na tela)').length - 1, 2, `o do site e o do código: ${oficial}`);
    assert.match(texto, /dê a estrela no GitHub/i, 'o que a página passa a dizer no lugar continua lá');
    // proof that the test bites: without the addresses, the earlier sentences are in the trade, because then they are true
    assert.match(semEndereco, /O projeto ainda não foi publicado/); assert.match(semEndereco, /for publicado/);
  } finally { Object.assign(PUBLICACAO, antes); }
});

test('com o cofre aberto, ele não aprende que a doação "abre em breve"', async () => {
  const { saber } = await import('./saber.mjs'), cofre = PUBLICACAO.cofre;
  try {
    if (cofre) assert.doesNotMatch((await saber()).texto, /abre em breve|O cofre está fechado|Agora não aceitamos dinheiro\. O que entrou/i);
    PUBLICACAO.cofre = null; const fechado = (await saber()).texto; assert.match(fechado, /abre em breve/i, 'com o cofre fechado a página diz, e ele sabe'); assert.match(fechado, /O cofre está fechado/);
  } finally { PUBLICACAO.cofre = cofre; }
});

test('o que é verdade numa tela e seria falso na boca dele fica fora: "nada foi enviado", "ninguém recebeu", o SOS como demonstração', async () => {
  const { saber } = await import('./saber.mjs'), { texto } = await saber();
  assert.doesNotMatch(texto, /língua do aparelho\. Nada foi enviado|montado neste aparelho\. Ninguém recebeu|SOS, pedir socorro\. Demonstração/i);
  assert.match(texto, /O caminho da criança \[abre: sos\]\nNão é demonstração: é ajuda de verdade/);
});

// The generator of the site (node chamado/gerar.mjs) calls this file with the pages already made, and waits. If this file imports the generator back, each waits for the other forever:
// the command ends in error and whoever contributes cannot build the site. Here, in another process, it receives the pages, and any attempt to import the generator becomes an error
test('com as páginas na mão, o ofício não importa o gerador: node chamado/gerar.mjs termina', async () => {
  const { paginas } = await import('../chamado/gerar.mjs'), { saber } = await import('./saber.mjs'), prontas = await paginas(['pt']), daqui = await saber(prontas);
  const ofício = pathToFileURL(path.join(import.meta.dirname, 'saber.mjs')).href;
  const filho = `import { registerHooks } from 'node:module';
registerHooks({ resolve(pedido, de, segue) { const r = segue(pedido, de); if (r.url.endsWith('chamado/gerar.mjs')) throw new Error('o ofício importou o gerador'); return r; } });
let cru = ''; for await (const p of process.stdin) cru += p;
const { saber } = await import(${JSON.stringify(ofício)}), s = await saber(JSON.parse(cru)); process.stdout.write(String(s.texto.length));`;
  for (const conversa of ['', 'https://exemplo.invalid']) { // with the AI of the Delegacia off and on: the file to paste is made with it on
    const r = spawnSync(process.execPath, ['--input-type=module', '-e', filho], { input: JSON.stringify(prontas), encoding: 'utf8', timeout: 60_000, env: { ...process.env, OPENPOL_CONVERSA: conversa } });
    assert.equal(r.status, 0, `conversa "${conversa}": ${r.stderr.slice(-600)}`); assert.ok(+r.stdout > 60_000, r.stdout);
    if (!conversa) assert.ok(Math.abs(+r.stdout - daqui.texto.length) < 400, `${r.stdout} letras lá, ${daqui.texto.length} aqui`);
  }
});
