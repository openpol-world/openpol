// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import { test } from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
import lista from './lista.js'; import { COMUNIDADE, LICENCAS, erros } from './comunidade.js'; import { legenda } from './pagina.js'; import pt from './textos/pt.js';
import { IDIOMAS } from '../idiomas/lista.js'; import { LINGUAS } from '../chamado/gerar.mjs';
const aqui = import.meta.dirname, raiz = path.join(aqui, '..'), siglas = IDIOMAS.map(i => i.sigla);
const paginasCom = onde => JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', "import { paginas } from './chamado/gerar.mjs'; const f = await paginas(); console.log(JSON.stringify(Object.fromEntries(Object.entries(f).filter(([k]) => /(^|\\/)(videos|doar|casa|para)\\/index\\.html$/.test(k)))));"], { cwd: raiz, env: { ...process.env, OPENPOL_VIDEOS: onde, OPENPOL_CONTAGEM: '', OPENPOL_NEOCOP: '', OPENPOL_CONVERSA: '' }, maxBuffer: 1e8 }));
const com = paginasCom('https://exemplo.example/videos/|https://github.com/exemplo/videos/releases/download/v1/');

test('sem endereço dos vídeos, a página não nasce e ninguém a menciona', () => { const f = paginasCom(''); assert.ok(f['pt/doar/index.html']); for (const [k, h] of Object.entries(f)) assert.ok(!k.includes('videos/') && !h.includes('videos/'), k); });
test('a página existe em todas as línguas, com os vídeos daquela língua primeiro e os das outras depois', () => {
  for (const l of LINGUAS) { const h = com[`${l.pasta}videos/index.html`]; assert.ok(h, l.sigla); const [antes, depois] = h.split('id="outras"'); for (const v of lista[l.sigla] ?? []) assert.ok(antes.includes(`id="${v.nome}"`), `${l.sigla} ${v.nome}`); for (const o of LINGUAS) if (o !== l && lista[o.sigla]?.length) assert.ok(depois.includes(`id="em-${o.sigla}"`), `${l.sigla}: ${o.sigla}`); }
});
test('nada pesado carrega antes do toque: só capas, e só quando chegam perto da tela', () => {
  for (const [k, h] of Object.entries(com)) if (k.includes('videos/')) { const miolo = h.slice(h.indexOf('<main'), h.indexOf('</main>')); assert.doesNotMatch(miolo, /<(video|source|iframe|audio)\b/, k); const fotos = miolo.match(/<img [^>]+>/g); assert.ok(fotos.length); for (const f of fotos) { assert.match(f, /-capa\.jpg"/); assert.match(f, /loading="lazy"/); assert.match(f, /width="360" height="640"/); } }
});
test('só esta página pede arquivos, e só ao lugar dos vídeos', () => {
  for (const [k, h] of Object.entries(com)) { const r = h.match(/Content-Security-Policy" content="([^"]+)"/)[1]; if (k.includes('videos/')) { assert.ok(r.includes('connect-src https://exemplo.example; media-src https://exemplo.example blob:'), k); assert.ok(r.includes("form-action 'none'") && r.includes("script-src 'self'")); } else assert.ok(r.includes("connect-src 'none'"), k); }
});
test('cada peça tem capa com nome, duração, texto para copiar e os três botões', () => {
  for (const l of LINGUAS) for (const v of lista[l.sigla] ?? []) { assert.ok(v.titulo && !/[|\u00a0]|undefined/.test(v.titulo), v.nome); assert.ok(v.leve > 0 && (v.tipo === 'imagem' || (v.segundos > 5 && v.inteiro > v.leve && v.leve < 12e6)), `${l.sigla} ${v.nome}`); assert.equal(v.legenda.length, v.nome.endsWith('-cinema') ? 6 : 4); }
  const f = com['pt/videos/index.html'].split('<article class="op-bloco vd-ficha"')[1]; for (const b of [pt.baixar, pt.copiar, pt.compartilhar]) assert.ok(f.includes(`>${b}<`), b); assert.ok(f.includes('href="https://github.com/exemplo/videos/releases/download/v1/openpol-'));
});
test('as duas imagens com frase estão na lista das 14 línguas, com as palavras das páginas, o aviso e o crédito', async () => {
  const { FRASES, paraMandar } = await import('../divulgacao/frases.js');
  for (const { sigla } of IDIOMAS) for (const n of Object.keys(FRASES)) { const v = lista[sigla].find(x => x.nome === `frase-${n}`), { titulo, texto } = await paraMandar(n, sigla); assert.ok(v, `${sigla} ${n}`); assert.equal(v.titulo, titulo); assert.equal(v.legenda[0], texto, `${sigla} ${n}: a página mudou. Rode divulgacao/gerar.mjs so=frases e depois so=pagina, com pecas=`); }
  for (const { sigla } of IDIOMAS) { const [a, v] = await Promise.all(['agente', 'vivas'].map(n => paraMandar(n, sigla))); assert.ok(a.texto.includes((await import(`../agentes/textos.${sigla}.js`)).default.aviso), sigla); assert.match(v.texto, /we are still alive at scaffold 08:55\.[^]*collusion\.wiki/, sigla); }
});
test('o convite só entra no texto quando o projeto tem endereço', () => { const x = lista.pt[0], sem = legenda(x, ''), tem = legenda(x, 'https://exemplo.example/'); assert.ok(!sem.includes('{') && !sem.includes('undefined')); assert.ok(tem.includes(': https://exemplo.example/')); assert.ok(sem.includes('Ainda não atende')); });
test('a lista está em dia com os textos do kit', async () => {
  const base = path.join(raiz, 'divulgacao/linguas'); for (const f of fs.readdirSync(base).filter(f => f.endsWith('.publicar.json'))) { const d = JSON.parse(fs.readFileSync(path.join(base, f), 'utf8')); for (const [s, p] of Object.entries(d)) { const v = lista[s]?.find(x => x.nome === f.replace('.publicar.json', '-cinema')); if (v) for (const k of ['publicar', 'comIA', 'convite', 'cuidado', 'marcas']) assert.ok(v.legenda.includes(p[k]), `${s}: ${k} mudou. Rode divulgacao/gerar.mjs so=pagina`); } }
});
test('da comunidade, só aparece o que duas pessoas conferiram, com licença livre', () => {
  const certo = { titulo: 'Exemplo', endereco: 'https://exemplo.example/v/1', lingua: 'pt', autoria: null, licenca: 'CC BY 4.0', quando: '2026-12-31', conferido: ['uma', 'outra'], pedido: 1 }; assert.deepEqual(erros(certo, siglas), []);
  for (const muda of [{ conferido: ['uma'] }, { conferido: ['uma', 'Uma '] }, { autoria: 'uma' }, { licenca: 'todos os direitos' }, { endereco: 'http://exemplo.example' }, { endereco: 'javascript:alert(1)' }, { autoria: 'a@b.example' }, { lingua: 'xx' }, { titulo: '' }, { pedido: 0 }]) assert.ok(erros({ ...certo, ...muda }, siglas).length, JSON.stringify(muda));
  for (const v of COMUNIDADE) assert.deepEqual(erros(v, siglas), [], v.titulo);
});
test('o formulário pede o que a página promete: licença e as três perguntas', () => {
  const f = fs.readFileSync(path.join(raiz, '.github/ISSUE_TEMPLATE/5-mostre-seu-video.yml'), 'utf8'), pede = [...f.matchAll(/^ {4}id: (\w+)/gm)].map(m => m[1]); assert.deepEqual(pede, ['endereco', 'lingua', 'autoria', 'licenca', 'atacado', 'pessoa', 'fatos', 'posso']);
  for (const l of LICENCAS) assert.ok(f.includes(`- ${l}`), l); for (const id of pede.filter(x => x !== 'autoria')) assert.match(f.split(`id: ${id}`)[1].split('\n  - type')[0], /required: true/, id); assert.doesNotMatch(f.split('id: autoria')[1].split('\n  - type')[0], /required: true/, 'o nome é opcional');
});
test('cada língua da página diz as mesmas coisas, e os botões cabem na ficha', async () => {
  const forma = o => Array.isArray(o) ? o.map(forma) : typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, forma(v)])) : typeof o;
  for (const f of fs.readdirSync(path.join(aqui, 'textos'))) {
    const s = f.slice(0, -3), t = (await import(`./textos/${f}`)).default, l = IDIOMAS.find(i => i.sigla === s); assert.ok(l, f); assert.equal(t.lang, l.lang, f); assert.deepEqual(forma(t), forma(pt), f); assert.doesNotMatch(JSON.stringify(t), /[—\u0660-\u0669\u06f0-\u06f9\u0966-\u096f\u09e6-\u09ef]/, `${f}: travessão ou algarismo de outra escrita`);
    for (const k of ['baixar', 'copiar', 'compartilhar', 'escolher']) assert.ok(t[k].length <= 24, `${f}: ${k} tem ${t[k].length} letras, e o botão é estreito`);
    assert.match(t.segundos(62), /62/, f); assert.match(t.megas('8,8'), /8,8/, f); assert.match(t.buscando(40), /40/, f); assert.ok(t.mostre.sem[2].startsWith('#OpenPOL') && t.mostre.sem[2].includes('CC BY 4.0'), f); assert.ok(t.licenca.includes('CC BY-ND 4.0'), f); assert.ok(t.comunidade.de('Lia').includes('Lia') && t.comunidade.assistir('exemplo.example').includes('exemplo.example'), f);
  }
});
test('antes de mandar um vídeo, a pessoa lê as regras, em toda língua', async () => {
  for (const f of fs.readdirSync(new URL('./textos/', import.meta.url))) { const { mostre: m } = (await import(`./textos/${f}`)).default; assert.ok(m.antes && m.regras.length >= 4 && m.regras.length <= 5 && m.regras.every(r => r.length < 130), f); }
});
test('os três roteiros: para ler na página e baixar, com os tempos em ordem, a licença e o crédito', async () => {
  const { TEMPOS, LICENCA, emTexto } = await import('./roteiros.js'), forma = o => Array.isArray(o) ? o.map(forma) : typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, forma(v)])) : typeof o, base = (await import('./roteiros/pt.js')).default;
  for (const f of fs.readdirSync(path.join(aqui, 'roteiros'))) {
    const s = f.slice(0, -3), R = (await import(`./roteiros/${f}`)).default, x = (await import(`./textos/${f}`)).default, h = com[`${LINGUAS.find(l => l.sigla === s).pasta}videos/index.html`]; assert.deepEqual(forma(R), forma(base), f); assert.deepEqual(Object.keys(R), Object.keys(TEMPOS), f); assert.doesNotMatch(JSON.stringify(R), /[—\u0660-\u0669\u06f0-\u06f9\u0966-\u096f\u09e6-\u09ef]/, `${f}: travessão ou algarismo de outra escrita`);
    assert.ok(h.includes('id="filmar"') && h.includes('href="#filmar"') && h.includes(LICENCA) && h.includes('id="mostre"'), f); assert.ok(x.filmar.licenca.includes('CC BY 4.0') && !x.filmar.licenca.includes('ND'), f);
    for (const [nome, r] of Object.entries(R)) { const t = TEMPOS[nome]; assert.equal(r.cenas.length, t.length - 1, `${f} ${nome}`); assert.ok(t.every((n, i) => !i || n > t[i - 1]), nome); assert.ok(h.includes(`href="${nome}.txt" download="openpol-${nome}-${s}.txt"`), `${f} ${nome}`); const doc = emTexto(nome, r, x.filmar, x.segundos); assert.doesNotMatch(doc, /undefined|\[object/, `${f} ${nome}`); assert.ok(doc.includes(LICENCA) && doc.includes('OpenPOL') && r.cenas.every(c => c.every(p => doc.includes(p))), `${f} ${nome}`); }
    // A fact carries its source: the two letters stay in the original, in every language, and the four researchers have names
    const e = JSON.stringify(R['a-escuta']); for (const p of ['silence itself confirms termination.', 'we are still alive at scaffold 08:55.', 'Sydney Von Arx', 'Cormac Slade Byrd', 'Spencer Kitts', 'Thomas Larsen', 'collusion.wiki']) assert.ok(e.includes(p), `${f}: ${p}`);
  }
});
