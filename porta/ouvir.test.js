// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Our ear: it closes by itself on silence, only sends when someone spoke, and lets go of the microphone on every path.
import test from 'node:test'; import assert from 'node:assert/strict'; import { daPagina, perceber, porCima, soEco, vigia, transcrever, nossoOuvido, podeGravar, SILENCIO, LIMITE, SEM_FALA } from './ouvir.js'; import { criarVoz } from '../atendente/voz.js';
const dorme = ms => new Promise(ok => setTimeout(ok, ms));
/** Walks 80 ms at a time through the stretches [seconds, level(i)] and returns what was noticed and when */
const anda = trechos => { const p = perceber(); let ms = 0, i = 0, e = 'espera'; for (const [s, n] of trechos) for (let k = 0; k < s * 12.5; k++) { ms += 80; e = p(typeof n === 'function' ? n(i++) : n, ms); if (!['espera', 'falando'].includes(e)) return [e, ms]; } return [e, ms]; };
const fala = i => [.5, .4, .3, .06, .45, .35, .02, .3][i % 8], quieto = i => .01 + (i % 3) * .005, ruido = i => .1 + (i % 4) * .01, naRua = i => ruido(i) + fala(i);
test('fecha depois do silêncio, e a pausa curta entre duas frases não corta', () => {
  const [e, ms] = anda([[1, quieto], [3, fala], [5, quieto]]); assert.equal(e, 'acabou'); assert.ok(ms >= 4000 + SILENCIO - 250 && ms <= 4000 + SILENCIO + 200, `fechou em ${ms}`);
  const [d, outro] = anda([[2, fala], [.4, quieto], [2, fala], [5, quieto]]); assert.equal(d, 'acabou'); assert.ok(outro > 4400, 'cortou no meio');
  assert.equal(anda([[.5, quieto], [.24, .4], [3, quieto]])[0], 'acabou', 'um "não" curto não foi ouvido');
});
test('sem fala não há o que mandar; num lugar barulhento a voz ainda aparece; e há um limite', () => {
  assert.deepEqual(anda([[20, quieto]]), ['nada', SEM_FALA]); assert.equal(anda([[20, ruido]])[0], 'nada', 'o ruído do lugar passou por voz'); assert.equal(anda([[1, quieto], [.08, .9], [20, quieto]])[0], 'nada', 'um estalo passou por voz');
  const [e, ms] = anda([[2, ruido], [3, naRua], [6, ruido]]); assert.equal(e, 'acabou'); assert.ok(ms < 7000, `barulho: fechou em ${ms}`); assert.deepEqual(anda([[90, fala]]), ['acabou', Math.ceil(LIMITE / 80) * 80]); assert.equal(anda([[5, 0]])[0], 'surdo');
});
/** A fake recorder: diz() speaks and goes silent */
function aparelho({ resposta, nega } = {}) {
  const a = { foram: [], abertos: 0, soltos: 0, estados: [] };
  a.grava = async ({ aoNivel, bits }) => { if (nega) throw new Error('não'); a.bits = bits; a.abertos++; let s = 0; const solta = () => { a.abertos--; a.soltos++; }; a.passa = (seg, n) => { for (let k = 0; k < seg * 12.5; k++) { s += .08; aoNivel(typeof n === 'function' ? n(k) : n, s); } }; return { async parar() { solta(); return { blob: new Blob(['som'], { type: 'audio/webm' }) }; }, cancelar: solta }; };
  a.buscar = async (url, o) => { a.foram.push([url, o]); return resposta ? resposta(o) : { ok: true, json: async () => ({ texto: ' Se me atacarem, quem vem me ajudar? ' }) }; }; a.diz = () => { a.passa(.5, quieto); a.passa(2, fala); a.passa(2, quieto); };
  a.Ouvido = nossoOuvido({ endereco: 'https://x.test', sala: 'neocop', lingua: 'pt', grava: a.grava, buscar: a.buscar, aoEnviar: () => a.estados.push('enviando') }); return a;
}
const voz = (a, d) => criarVoz({ lingua: 'pt', porCima: false, global: { SpeechRecognition: a.Ouvido }, aoOuvir: t => d.push(['ouviu', t]), aoFalhar: c => d.push(['falha', c]), aoEstado: e => d.push(['estado', e]) });
test('dentro de atendente/voz.js: grava, manda uma vez, entrega o texto com a interrogação e solta o microfone', async () => {
  const a = aparelho(), d = [], v = voz(a, d); await v.comecar(); await dorme(5); assert.equal(a.abertos, 1); assert.equal(a.foram.length, 0, 'mandou antes de alguém falar'); a.diz(); await dorme(20);
  assert.deepEqual(d.filter(x => x[0] === 'ouviu'), [['ouviu', 'Se me atacarem, quem vem me ajudar?']]); assert.equal(a.abertos, 0, 'o microfone ficou aberto'); assert.equal(a.foram.length, 1); assert.deepEqual(a.estados, ['enviando']);
  const [url, o] = a.foram[0]; assert.equal(url, 'https://x.test/ouvir?lingua=pt&sala=neocop&n=1'); assert.equal(o.headers['content-type'], 'audio/webm'); assert.equal(o.credentials, 'omit'); assert.equal(o.referrerPolicy, 'origin'); v.parar();
});
test('respirou e continuou: as duas partes chegam juntas; calou-se: a sobra não sai do aparelho', async () => {
  const textos = ['Quero contar', 'que perdi dinheiro.'], espera = []; const a = aparelho({ resposta: () => new Promise(ok => espera.push(() => ok({ ok: true, json: async () => ({ texto: textos.shift() }) }))) }), d = [], v = voz(a, d);
  await v.comecar(); await dorme(5); a.diz(); await dorme(5); assert.equal(a.foram.length, 1); assert.equal(a.abertos, 1, 'o microfone não seguiu aberto'); a.passa(.2, quieto); a.passa(1.5, fala); espera.shift()(); await dorme(10); assert.ok(!d.some(x => x[0] === 'ouviu'), 'entregou pela metade');
  a.passa(1, quieto); await dorme(10); assert.equal(a.foram.length, 2); espera.shift()(); await dorme(20); assert.deepEqual(d.filter(x => x[0] === 'ouviu'), [['ouviu', 'Quero contar que perdi dinheiro.']]); assert.equal(a.abertos, 0); v.parar();
  let n = 0; const b = aparelho({ resposta: () => { if (n++) throw new TypeError('caiu'); return new Promise(ok => { solta = () => ok({ ok: true, json: async () => ({ texto: 'Quero contar' }) }); }); } }), e = [], w = voz(b, e); let solta; await w.comecar(); await dorme(5); b.diz(); await dorme(5); b.passa(.2, quieto); b.passa(1, fala); b.passa(1, quieto); solta(); await dorme(20);
  assert.deepEqual(e.filter(x => x[0] === 'ouviu'), [['ouviu', 'Quero contar']], 'a segunda parte falhou e levou a primeira'); assert.equal(b.abertos, 0); w.parar();
  const c = aparelho({ resposta: () => new Promise(() => {}) }), f = [], z = voz(c, f); await z.comecar(); await dorme(5); c.diz(); await dorme(5); c.passa(.2, quieto); c.passa(1, fala); z.parar(); await dorme(5); assert.equal(c.abertos, 0, 'desligou, e o microfone ficou aberto'); assert.equal(c.foram.length, 1);
});
test('ninguém falou: nada sai do aparelho. Desligou no meio: o que foi dito não sai nem volta', async () => {
  const a = aparelho(), d = [], v = voz(a, d); await v.comecar(); await dorme(5); a.passa(13, quieto); await dorme(5); assert.equal(a.foram.length, 0); assert.equal(a.abertos, 0); v.parar();
  const b = aparelho(), e = [], w = voz(b, e); await w.comecar(); await dorme(5); b.passa(1, fala); w.parar(); b.passa(3, quieto); await dorme(20); assert.equal(b.foram.length, 0); assert.equal(b.abertos, 0); assert.ok(!e.some(x => x[0] === 'ouviu'));
  let solta; const c = aparelho({ resposta: () => new Promise(ok => { solta = () => ok({ ok: true, json: async () => ({ texto: 'tarde' }) }); }) }), f = [], z = voz(c, f); await z.comecar(); await dorme(5); c.diz(); await dorme(5); z.parar(); assert.equal(c.foram[0][1].signal.aborted, true); solta(); await dorme(5); assert.ok(!f.some(x => x[0] === 'ouviu'), 'a resposta atrasada entrou');
});
test('a rota falhou, demorou ou o microfone foi negado: cada um avisa, e nada fica aberto', async () => {
  for (const resposta of [() => ({ ok: false, json: async () => ({ erro: 'teto' }) }), () => { throw new TypeError('sem rede'); }, () => ({ ok: true, json: async () => ({}) })]) { const a = aparelho({ resposta }), d = [], v = voz(a, d); await v.comecar(); await dorme(5); a.diz(); await dorme(20); assert.deepEqual(d.at(-1), ['falha', 'rede']); assert.equal(a.abertos, 0); }
  const n = aparelho({ nega: true }), d = [], v = voz(n, d); await v.comecar(); await dorme(5); assert.deepEqual(d.at(-1), ['falha', 'microfone']);
  await assert.rejects(transcrever(new Blob(['x']), { endereco: '', sala: 'neocop', lingua: 'pt', prazo: 20, buscar: (u, { signal }) => new Promise((_, ruim) => signal.addEventListener('abort', () => ruim(signal.reason))) })); assert.equal(podeGravar({}), false);
  const s = aparelho(), f = [], w = voz(s, f); await w.comecar(); await dorme(5); s.passa(4, 0); await dorme(5); assert.deepEqual(f.at(-1), ['falha', 'rede']); assert.equal(s.foram.length, 0); assert.equal(s.abertos, 0);
});
test('a página pergunta ao servidor se ele ouve, e conta as falas que manda', async () => {
  const g = { navigator: { mediaDevices: { getUserMedia() {} } }, MediaRecorder: class {}, AudioContext: class {} }, foram = [], monta = (ouve, h = g) => daPagina({ endereco: 'https://x.test', sala: 'conversa', lingua: 'pt', g: h, aberta: async o => { foram.push(o.sala); return ouve; }, buscar: async u => { foram.push(u); return { ok: true, json: async () => ({ texto: 'oi', lingua: 'pt' }) }; } });
  assert.equal(await monta(false).tem(), false); assert.equal(await monta(true, {}).tem(), false, 'aparelho que não grava'); foram.length = 0; const p = monta(true); assert.equal(await p.tem(), true); await p.texto(new Blob(['x'])); await p.texto(new Blob(['x'])); assert.deepEqual(foram, ['ouvir', 'https://x.test/ouvir?lingua=pt&sala=conversa&n=1', 'https://x.test/ouvir?lingua=pt&sala=conversa&n=2']);
});
// ---------- speaking over the AI ----------
const niveis = (nota, l, passo = 50) => { let ms = 0; for (const n of l) { if (nota(n, ms)) return ms; ms += passo; } return null; }, som = (n, vezes) => Array(vezes).fill(n);
test('falar por cima: 300 milésimos de voz calam a IA; batida, tosse curta e a sobra da voz dela, não', () => {
  const fundo = som(.02, 20), quando = niveis(porCima(), [...fundo, ...som(.3, 20)]); assert.ok(quando >= 1250 && quando <= 1400, `calou em ${quando - 1000}`);
  assert.equal(niveis(porCima(), [...fundo, ...som(.6, 2), ...som(.02, 30)]), null, 'batida'); assert.equal(niveis(porCima(), [...fundo, ...som(.6, 4), ...som(.02, 30)]), null, 'tosse curta');
  assert.equal(niveis(porCima(), [...fundo, .3, .3, .3, .02, .3, .3, .3, .3]) !== null, true, 'um instante baixo entre duas sílabas não atrapalha');
  assert.equal(niveis(porCima(), [...som(.12, 20), ...som(.15, 40)]), null, 'a sobra da voz dela no microfone'); assert.ok(niveis(porCima(), [...som(.12, 20), ...som(.4, 20)]), 'a voz da pessoa acima da sobra');
});
test('eco: o que a IA acabou de dizer não a interrompe; a fala da pessoa, sim, mesmo com palavras dela', () => {
  const dito = 'Eu sou o Neo, a inteligência da OpenPOL. Pergunte o que quiser: por que estamos aqui e como isso funciona.';
  for (const t of ['a inteligência da OpenPOL', 'Pergunte o que quiser.', '', '...']) assert.equal(soEco(t, dito), true, t); for (const t of ['Espera.', 'Para!', 'Como eu entro nisso?', 'Quiser o quê?', 'Ele vai me matar.']) assert.equal(soEco(t, dito), false, t);
  assert.equal(soEco('私たちはここに', '私たちはここにいます'), true); assert.equal(soEco('ちょっと待って', '私たちはここにいます'), false);
});
test('o ouvido enquanto a IA fala: nada sai até a pessoa falar; barulho, eco e queda da rota fazem a IA retomar', async () => {
  const roda = async (l, resposta, dito = 'Eu sou o Neo.') => {
    const v = { foi: [], sons: 0, segurou: 0, soltou: 0 }; let nivel; const o = vigia({ endereco: 'https://x.test', sala: 'neocop', lingua: 'pt', dito: () => dito, buscar: async () => { v.sons++; if (resposta === null) throw new Error('fora'); return Response.json({ texto: resposta }); },
      abre: async x => { nivel = x.aoNivel; return { segurar() { v.segurou++; }, parar: async () => ({ blob: new Blob(['x']) }), cancelar() { v.soltou++; } }; }, aoVoz: () => v.foi.push('voz'), aoEnviar: () => v.foi.push('enviou'), aoTexto: t => v.foi.push(t), aoFalso: () => v.foi.push('falso') });
    await null; await null; let ms = 0; for (const n of l) { nivel(n, ms); ms += 50; } await new Promise(ok => setTimeout(ok, 10)); return Object.assign(v, { o, nivel });
  }, fala = [...som(.02, 20), ...som(.3, 16), ...som(.02, 40)];
  const quieto = await roda(som(.02, 400), 'x'); assert.deepEqual([quieto.foi, quieto.sons], [[], 0]); const sim = await roda(fala, 'Espera, e eu?'); assert.deepEqual(sim.foi, ['voz', 'enviou', 'Espera, e eu?']); assert.equal(sim.segurou, 1); assert.equal(sim.sons, 1);
  for (const r of ['', 'Eu sou o Neo.', null]) assert.deepEqual((await roda(fala, r)).foi, ['voz', 'enviou', 'falso'], String(r));
  const p = await roda([...som(.02, 20), ...som(.3, 16)], 'x'); assert.equal(p.o.falando, true); p.o.parar(); p.nivel(.02, 9000); assert.deepEqual(p.foi, ['voz']); assert.equal(p.soltou, 1); assert.equal(p.sons, 0, 'fechado, nada sai');
});
test('a fala que chegou por cima entra no próximo ouvido sem abrir o microfone, e uma vez só', async () => {
  let abriu = 0; const p = daPagina({ endereco: 'https://x.test', sala: 'conversa', lingua: 'pt', g: {}, grava: async () => { abriu++; return { cancelar() {} }; } }), R = p.global().SpeechRecognition, foi = [];
  p.lembrar('Espera'); const r = new R(); r.onresult = e => foi.push(e.results[0][0].transcript); r.onend = () => foi.push('fim'); await r.start(); assert.deepEqual([foi, abriu], [['Espera', 'fim'], 0]); const s = new R(); await s.start(); assert.equal(abriu, 1); s.abort();
});
