// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import { test } from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { CASO, CINEMA, IMAGENS, REAIS, SEM_FALA, VIDEOS, comCaso, falta, ler, soCinema, tempos, trecho } from './roteiro.js'; import { mp4 } from './mp4.js'; import { CENAS, TAXA, compor, medir } from './som.js';
const aqui = import.meta.dirname, siglas = fs.readdirSync(aqui).flatMap(f => /^textos\.(.+)\.js$/.exec(f)?.[1] ?? []), textos = await Promise.all(siglas.map(async s => [s, (await import(`./textos.${s}.js`)).default]));
test('cada língua diz todas as frases, com a frase padrão, o aviso e o texto para copiar', () => {
  const chaves = o => Object.keys(o).sort(), base = textos.find(([s]) => s === 'pt')[1];
  for (const [s, T] of textos) { for (const n of ['frases', 'imagens', 'publicar', 'previas']) assert.deepEqual(chaves(T[n]), chaves(base[n]), `${s}: ${n}`); assert.ok(T.final.length === 2 && T.aviso && T.cuidado && T.exemplo && T.convite.includes('{endereco}'), s); for (const n of [...Object.keys(VIDEOS), ...Object.keys(IMAGENS)]) assert.ok(T.publicar[n], `${s}: ${n}`); }
});
test('toda legenda fica o tempo de ler sem pressa, e o vídeo tem a duração prometida', () => {
  for (const [s, T] of textos) for (const [v, { dura, ate = dura, fim }] of Object.entries(VIDEOS)) {
    const l = tempos(v, T), f = l.at(-1); assert.equal(f.cena, 'final'); assert.ok(f.dura >= fim, `${s} ${v}: o fim passou rápido`); assert.ok(f.ini + f.dura <= ate + .01, `${s} ${v}: ${(f.ini + f.dura).toFixed(1)} s. Encurte as frases`);
    for (const c of l.slice(0, -1).filter(c => !(c.cena in SEM_FALA))) assert.ok(c.dura >= ler(T.frases[c.cena], T.lingua) - .001, `${s} ${v} ${c.cena}`);
  }
});
test('todo caso real tem data, duas fontes e cabe no tempo, e nunca leva o endereço para dentro do vídeo', async () => {
  for (const f of fs.readdirSync(path.join(aqui, 'casos'))) { const c = (await import(`./casos/${f}`)).default; assert.ok(new Set(c.fontes.map(u => new URL(u).hostname)).size >= 2, `${f}: duas fontes`);
    for (const [s, x] of Object.entries(c.textos)) { assert.match(x.quando, /\d{4}/, `${f} ${s}: a data`); assert.ok(x.fonte && x.publicar && REAIS.every(n => x[n]), `${f} ${s}`); const T = textos.find(([t]) => t === s)[1], l = tempos(f.slice(0, -3), comCaso(T, c, s)), fim = l.at(-1); assert.ok(fim.ini + fim.dura <= CASO.ate, `${f} ${s}: ${(fim.ini + fim.dura).toFixed(1)} s`); } }
});
test('a versão de cinema cabe no tempo, e cada clipe que ela usa tem um pedido escrito', async () => {
  for (const f of fs.readdirSync(path.join(aqui, 'casos'))) { const c = (await import(`./casos/${f}`)).default, nome = f.slice(0, -3); if (!c.cinema) continue; const pedidos = fs.readFileSync(path.join(aqui, 'cenas', `${nome}.md`), 'utf8'); for (const x of Object.values(CINEMA.clipes).flat()) assert.match(pedidos, new RegExp(`### \`${x}\``), x);
    for (const [s, T] of textos) if (c.textos[s]) { assert.ok(c.textos[s].revela && T.realComIA && T.comIA, s); const l = tempos(`${nome}-cinema`, comCaso(T, c, s)), fim = l.at(-1); assert.ok(fim.ini + fim.dura <= CINEMA.ate, `${s}: ${(fim.ini + fim.dura).toFixed(1)} s`); } }
});
test('as línguas do vídeo de cinema seguem o guia: cabem na linha e no tempo, com os números e as fontes certos', async () => {
  for (const f of fs.readdirSync(path.join(aqui, 'linguas')).filter(f => f.endsWith('.js'))) {
    const { guia, textos: linguas } = await import(`./linguas/${f}`), caso = (await import(`./casos/${f}`)).default, base = Object.fromEntries(textos);
    for (const s of ['pt', 'en']) { const T = comCaso(base[s], caso, s); for (const k in guia) assert.equal(guia[k][s], T.frases[k] ?? T[k], `${f} ${s}: o guia ficou velho em ${k}`); }
    for (const [s, x] of Object.entries(linguas)) {
      assert.deepEqual(Object.keys(x).filter(k => k !== 'lingua').sort(), [...Object.keys(guia), 'atacou', 'final'].sort(), `${f} ${s}`); const cjk = /^(zh|ja)/.test(x.lingua);
      for (const [k, g] of Object.entries(guia)) { const n = [...x[k].replace(/[|\p{M}]/gu, '')].length; assert.ok(n <= (cjk ? g.ideogramas : g.letras) * g.linhas, `${s} ${k}: ${n} letras é demais`); assert.doesNotMatch(x[k], /[—\u0660-\u0669\u06f0-\u06f9\u0966-\u096f\u09e6-\u09ef]/, `${s} ${k}: travessão ou algarismo de outra escrita`); }
      if (falta(x).length) continue; const p = JSON.parse(fs.readFileSync(path.join(aqui, 'linguas', f.replace('.js', '.publicar.json')), 'utf8'))[s]; assert.ok(p?.publicar && p.comIA && p.cuidado && p.marcas && p.convite.includes('{endereco}'), `${s}: falta o texto de publicação`); assert.match(p.publicar, /25/); assert.match(p.publicar, /15/); assert.match(x.fatos, /25/); assert.match(x.fatos, /15/); assert.match(x.quando, /2024/); assert.match(x.fonte, /Hong Kong Free Press.*Global News/); const l = tempos(f.replace('.js', '-cinema'), soCinema(x, caso)).at(-1); assert.ok(l.ini + l.dura <= CINEMA.ate, `${s}: ${(l.ini + l.dura).toFixed(1)} s, encurte`);
    }
  }
});
test('em nenhuma língua um corte cai fora dos clipes da cena, nem por um tiquinho', async () => {
  for (const f of fs.readdirSync(path.join(aqui, 'linguas')).filter(f => f.endsWith('.js'))) { const { textos: linguas } = await import(`./linguas/${f}`), caso = (await import(`./casos/${f}`)).default, todas = [...textos.map(([s, T]) => [s, comCaso(T, caso, s)]), ...Object.entries(linguas).filter(([, x]) => !falta(x).length).map(([s, x]) => [s, soCinema(x, caso)])]; assert.ok(todas.length >= 14);
    for (const [s, T] of todas) for (const c of tempos(f.replace('.js', '-cinema'), T)) if (CINEMA.clipes[c.cena]) for (const d of [-1e-6, -1e-14, 0, c.dura / 2, c.dura, c.dura + 1e-6]) { const x = trecho(c, d); assert.ok(CINEMA.clipes[c.cena].includes(x.nome) && x.t >= 0, `${s} ${c.cena} ${d}`); } }
});
test('o som de fundo é discreto, aparece no celular, esvazia na virada e não estala nem assusta', async () => {
  const caso = (await import('./casos/2024-reuniao-falsa.js')).default, T = textos.find(([s]) => s === 'pt')[1], l = tempos('2024-reuniao-falsa-cinema', comCaso(T, caso, 'pt')), total = l.at(-1).ini + l.at(-1).dura; for (const c of l) assert.ok(CENAS[c.cena], c.cena);
  const x = compor(l, total), m = medir(x), alto = medir(x, 250); assert.ok(Math.abs(m.volume + 20) < 1, `${m.volume} LUFS`); assert.ok(m.pico < -1, `pico ${m.pico}`); assert.ok(alto.volume > -27, `sem os graves: ${alto.volume}`);
  const forca = (de, ate) => { let s = 0, a = Math.round(de * TAXA), b = Math.round(ate * TAXA); for (let i = a; i < b; i++) s += x[0][i] ** 2 + x[1][i] ** 2; return 10 * Math.log10(s / (b - a) / 2 + 1e-12); }, v = l.find(c => c.cena === 'virada');
  assert.ok(forca(v.ini + 1, v.ini + v.dura) < forca(0, v.ini) - 15, 'falta o vazio'); for (let t = 1.5; t < total - 3.5; t += .1) assert.ok(forca(t + .1, t + .2) - forca(t, t + .1) < 9, `subiu de repente em ${t.toFixed(1)} s`);
  for (const lado of x) { assert.ok(Math.abs(lado[0]) < 1e-4 && Math.abs(lado.at(-1)) < 1e-4); for (let i = 1; i < lado.length; i++) if (Math.abs(lado[i] - lado[i - 1]) > .09) assert.fail(`estalo em ${i / TAXA} s`); }
});
test('a cena espera a voz acabar', () => { const T = textos[0][1], c = tempos('video-15', T, { mandam: 9 })[0]; assert.ok(c.dura >= 9.5); });
test('nada da canção nem da artista entra no kit, e nenhum endereço é escrito à mão', () => {
  for (const f of fs.readdirSync(aqui).filter(f => /\.(js|mjs|html)$/.test(f) && !f.includes('.test.'))) { const s = fs.readFileSync(path.join(aqui, f), 'utf8'); assert.doesNotMatch(s, /patti|people have the power|youtube/i, f); assert.doesNotMatch(s, /https?:\/\/(?!127\.0\.0\.1|x')/, f); }
});
test('o MP4 aponta para o lugar certo dos quadros', () => {
  const b = mp4({ l: 2, a: 2, fps: 30, avcC: new Uint8Array([1]), quadros: [{ dados: new Uint8Array([7, 8]), chave: true }, { dados: new Uint8Array([9]), chave: false }] }), t = new Uint8Array(b.reduce((s, x) => s + x.length, 0)); let i = 0; for (const x of b) { t.set(x, i); i += x.length; }
  const v = new DataView(t.buffer), onde = Buffer.from(t).indexOf('stco'), lugar = v.getUint32(onde + 12); assert.deepEqual([...t.slice(lugar)], [7, 8, 9]); let p = 0, nomes = []; while (p < t.length) { nomes.push(Buffer.from(t.slice(p + 4, p + 8)).toString()); p += v.getUint32(p); } assert.deepEqual(nomes, ['ftyp', 'moov', 'mdat']); assert.equal(p, t.length);
  const s = mp4({ l: 2, a: 2, fps: 30, avcC: new Uint8Array([1]), quadros: [{ dados: new Uint8Array([7, 8]), chave: true }], som: { taxa: 48000, canais: 1, config: new Uint8Array([17, 136]), pacotes: [{ dados: new Uint8Array([5]) }] } }), w = Buffer.concat(s), ult = w.lastIndexOf('stco'); assert.equal(w[w.readUInt32BE(ult + 12)], 5);
});
test('as prévias das páginas novas têm as 14 línguas, sem travessão, e a Carceragem diz que é simulação', async () => {
  const { default: NAS_14 } = await import('./previas.js'), { PREVIAS } = await import('./roteiro.js'), { IDIOMAS } = await import('../idiomas/lista.js'), siglas14 = IDIOMAS.map(l => l.sigla).sort();
  for (const [n, x] of Object.entries(NAS_14)) { assert.ok(n in PREVIAS, n); assert.deepEqual(Object.keys(x).sort(), siglas14, n); for (const [s, f] of Object.entries(x)) { assert.equal(f.length, n === 'carceragem' ? 3 : 2, `${n} ${s}`); assert.ok(f.every(l => l && !/[—–]/.test(l)), `${n} ${s}`); } }
});
test('a prévia de link diz as palavras da própria página', async () => {
  const { default: P } = await import('./previas.js'), de = async (f, s) => (await import(`../${f}.${s}.js`)).default, tem = (texto, frases, onde) => { for (const f of frases) assert.ok(texto.includes(f.replaceAll('|', '')), `${onde}: "${f}" não está em "${texto}"`); };
  for (const s of Object.keys(P.casos)) { const casos = await de('casos/textos', s), carc = await de('carceragem/textos', s);
    tem(casos.lide, P.casos[s], `casos ${s}`); tem(casos.entregue.h, P.entregue[s], `entregue ${s}`); tem((await de('casos/amanha', s)).lide, P.amanha[s], `amanha ${s}`); tem((await de('carceragem/laboratorio', s)).chamadaAbre, [P.laboratorio[s][0]], `laboratorio ${s}`);
    tem(carc.descricao, [...P.carceragem[s].slice(0, 2), P.carceragem[s][2].split(' · ')[1]], `carceragem ${s}`); tem(carc.nome, [P.carceragem[s][2].split(' · ')[0]], `carceragem ${s}`); }
});
test('as imagens com frase saem inteiras nas 14 línguas, e a carta traz as palavras originais e de onde veio', async () => {
  const { FRASES, frasesDe } = await import('./frases.js'), { IDIOMAS } = await import('../idiomas/lista.js');
  for (const { sigla } of IDIOMAS) { const x = await frasesDe(sigla); for (const n of Object.keys(FRASES)) assert.ok(x[n].length === 3 && x[n].every(Boolean), `${sigla} ${n}`); const { aviso, ano } = (await import(`../agentes/textos.${sigla}.js`)).default, [diz] = x.agente[2].split(' · '); assert.ok(aviso.startsWith(diz) && diz.length < aviso.length - 2 && !/[.。।۔]$/.test(diz) && x.agente[2].endsWith(ano), `${sigla}: o cartaz precisa dizer que a história é ilustrativa: ${x.agente[2]}`); assert.match(x.vivas.join(' '), /we are still alive at scaffold 08:55\..*collusion\.wiki/, sigla); }
});
test('a prévia de para/ diz o que o alto da página e o menu dizem', async () => {
  const { previaDe } = await import('./frases.js'), { PORTAS } = await import('../chamado/portas.js');
  for (const [s, P] of Object.entries(PORTAS)) { const x = await previaDe('para', s), a = await previaDe('agentes', s); assert.ok(a.length === 3 && a.every(Boolean) && /^[“„«「].*[”“»」]$/.test(a[1]) && a[2].endsWith('2027'), `agentes ${s}: ${a}`); if (['pt', 'en'].includes(s)) assert.deepEqual(x, textos.find(([t]) => t === s)[1].previas.para); if (x) assert.equal(x[0], P.portas.flatMap(p => p.linhas).find(([h]) => h === 'para/')[1], s); }
});
