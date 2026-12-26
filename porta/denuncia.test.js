// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The Report tab: nothing written leaves the device, danger is read before anything else, and no one leaves thinking they have reported.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs/promises'; import { No } from './sinais/pagina.mjs';
No.prototype.replaceWith ??= function (x) { const l = this.pai.filhos; l[l.indexOf(this)] = x; x.pai = this.pai; };
const raiz = new No('html'), corpo = new No('body'), mudo = () => {}, guarda = { getItem: () => null, setItem: mudo, removeItem: mudo }; raiz.lang = 'pt-BR';
// Everything a browser has for sending something out passes through here
const naPagina = {}, saiu = [], conta = nome => function (...a) { saiu.push([nome, ...a.map(String)]); return nome === 'fetch' ? Promise.resolve(Response.json({ aberto: true })) : {}; };
Object.assign(globalThis, { document: { body: corpo, documentElement: raiz, createElement: t => new No(t), createElementNS: (_, t) => new No(t), getElementById: () => null, querySelector: s => corpo.querySelector(s), querySelectorAll: s => corpo.querySelectorAll(s), addEventListener: (t, f) => (naPagina[t] ??= []).push(f) }, localStorage: guarda, sessionStorage: guarda, requestAnimationFrame: f => setTimeout(f, 0), cancelAnimationFrame: clearTimeout, matchMedia: () => ({ matches: true, addEventListener: mudo }), addEventListener: mudo,
  fetch: conta('fetch'), XMLHttpRequest: conta('XMLHttpRequest'), WebSocket: conta('WebSocket'), EventSource: conta('EventSource'), Image: conta('Image'), Worker: conta('Worker'), webkitSpeechRecognition: conta('ouvido do navegador'), speechSynthesis: { speak: conta('voz do navegador'), cancel: mudo, getVoices: () => [] } });
Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { language: 'pt-BR', languages: ['pt-BR'], sendBeacon: conta('sendBeacon'), mediaDevices: { getUserMedia: async () => { saiu.push(['microfone']); return { getTracks: () => [] }; } } } }); URL.createObjectURL = () => 'blob:x'; URL.revokeObjectURL = mudo;
const { criarDelegacia } = await import('./delegacia.js'), { lerRiscos } = await import('./duplo.js'), { sugerir } = await import('./situacoes.pt.js'), { default: S } = await import('./simulacao.pt.js'), { default: D, SOZINHA } = await import('./denuncia.js'), { criarIA } = await import('./ia.js'), { roteiroDenuncia, denunciaDe, relatosDe, liso } = await import('./simulacao.js');
const dorme = ms => new Promise(r => setTimeout(r, ms)), ler = t => { const l = lerRiscos(t); return l.figura ? ['figura'] : l.duplo ? ['duplo', ...l.riscos] : l.riscos; }, falas = (x, l = []) => { if (typeof x === 'string') l.push(x); else if (x && typeof x === 'object' && !(x instanceof RegExp)) Object.values(x).forEach(y => falas(y, l)); return l; };
/** The Station with everything on: the AI, our own ear and NeoCOP's voice */
async function monta(tem = async () => true) {
  const v = { perigos: [], vozes: 0, sons: 0, crianca: { vista: false } };
  v.casa = criarDelegacia({ ler, reconhecer: sugerir, crianca: v.crianca, contatos: () => new No('nav'), canais: () => new No('ul'), aoPerigo: (r, t) => v.perigos.push([r, t]), neocop: { criarVoz: () => { v.vozes++; return { estado: 'parada', comecar: async () => {}, chegou: mudo, acabou: mudo, calar: mudo, parar: mudo }; }, rosto: () => ({ peca: new No('i'), som: mudo, estado: mudo }) },
    ouvir: { nota: 'fora', tem, texto: async () => { v.sons++; return 'x'; }, global: () => ({}) }, comIA: o => criarIA({ endereco: 'https://exemplo.invalid', ...o }) }); await dorme(30);
  const el = v.casa.el, todos = () => [...el.todos()]; v.el = el; v.botao = n => todos().filter(b => b.tagName === 'BUTTON' && (b.textContent === n || b.getAttribute('aria-label') === n)).at(-1); v.toca = async n => { const b = v.botao(n); assert.ok(b, `falta o botão ${n}`); b.click(); await dorme(15); }; v.falas = () => el.querySelector('.jn-lista').textContent;
  v.escreve = async t => { el.querySelector('.jn-caixa').value = t; await v.toca(S.janela.enviar); await dorme(20); };
  /** Runs fast to the end, saying yes to the delivery */
  v.ate = async achou => { for (let i = 0; i < 400 && !achou(); i++) { v.botao(S.cena.adiantar)?.click(); await dorme(5); } assert.ok(achou(), 'não chegou lá'); }; return v;
}
test('com a IA, o ouvido e a voz ligados, nada sai do aparelho na aba Denúncia, do primeiro toque ao fim', async () => {
  const v = await monta(); saiu.length = 0; await v.toca(D.aba); assert.equal(v.casa.lado, 'denuncia');
  assert.equal(v.el.querySelector('.jn-nota').textContent, D.nota); assert.ok(!v.el.classList.contains('dg-viva'), 'a tela diz que quem fala é a IA'); assert.equal(v.el.querySelector('.jn-caixa').getAttribute('spellcheck'), 'false', 'o corretor de alguns navegadores manda o texto para fora');
  for (const n of [S.janela.vivo, S.janela.gravar, S.janela.mais]) { const b = v.botao(n); assert.equal(b.hidden, true, `${n} está à vista`); } v.botao(S.janela.vivo).click(); await dorme(20); assert.equal(v.vozes, 0, 'a voz ligou');
  await v.escreve('Meu chefe tranca a saída da oficina com corrente'); assert.ok(v.falas().includes(D.ia.intro)); await v.ate(() => v.botao(D.ia.pode)); assert.ok(!v.falas().includes(D.casos.trabalho.entrega), 'andou sem o sim'); await v.escreve('blim blom'); assert.ok(v.falas().includes(D.ia.meio));
  await v.toca(D.ia.pode); await v.ate(() => v.falas().includes(D.fim.titulo)); const c = D.casos.trabalho; for (const t of [c.resposta, c.quem.texto, c.cobra.texto, c.pena, ...c.volta, ...D.trancas.nomes, D.fim.seu, D.canais.titulo]) assert.ok(v.falas().includes(t), t); assert.deepEqual(saiu, []); assert.equal(v.sons, 0);
  await v.escreve('Quero contar outra coisa'); await v.ate(() => v.botao(D.ia.pode)); assert.deepEqual(saiu, [], 'a segunda frase saiu'); v.casa.apagar();
});
test('quem viu os telefones e disse que não era aquilo volta para a Denúncia, e nada vai à IA', async () => {
  const v = await monta(); v.casa.denuncia(); saiu.length = 0; v.casa.seguir('Vi um caminhão jogar lixo no rio'); await dorme(20); assert.equal(v.casa.lado, 'denuncia'); assert.ok(v.falas().includes(D.ia.intro)); assert.deepEqual(saiu, []); v.casa.apagar();
});
test('o perigo e a criança são lidos antes de tudo, como nas outras abas', async () => {
  const p = await monta(); p.casa.denuncia(); saiu.length = 0; await p.escreve('Meu marido vai me matar'); assert.equal(p.perigos.length, 1); assert.equal(p.falas(), '', 'a simulação começou');
  const c = await monta(); c.casa.denuncia(); await c.escreve('Um homem pede foto pelada para uma menina de 12 anos'); assert.ok(c.perigos[0][0].includes('crianca')); assert.equal(c.crianca.vista, true); assert.deepEqual(saiu.filter(x => !/estado/.test(x[1])), []);
  // Someone under threat: the phone numbers first, and the story only if the person asks
  const a = await monta(); a.casa.denuncia(); await a.toca(D.toques.ameaca); assert.ok(a.el.querySelector('.jn-antes')); assert.ok(!a.falas().includes(D.ia.comeca)); await a.toca(D.antes.ver); assert.ok(a.falas().includes(D.ia.comeca)); a.casa.apagar();
  const m = await monta(); m.casa.denuncia(); await m.toca(D.toques.mulher); assert.ok(m.el.querySelector('.jn-antes'), 'mulher agredida: os telefones não vieram antes'); assert.ok(!m.falas().includes(D.ia.comeca)); m.casa.apagar();
});
test('antes da primeira palavra a tela diz que é simulação, e o caminho de verdade está ali', async () => {
  const v = await monta(), aviso = () => v.el.querySelector('.dg-hoje'); assert.equal(aviso().hidden, true, 'o aviso da Denúncia apareceu em outra aba'); v.casa.denuncia(); assert.equal(aviso().hidden, false); assert.ok(v.el.querySelector('.dg-simula').textContent.includes(D.aviso)); await v.toca(D.hoje); assert.ok(v.falas().includes(D.canais.titulo)); assert.ok(!v.falas().includes(D.ia.intro));
  await v.toca('Comigo'); assert.equal(v.casa.lado, 'denuncia', 'trocou sem perguntar'); await v.toca('Trocar e apagar'); assert.equal(v.casa.lado, 'voce'); assert.equal(v.botao(S.janela.vivo).hidden, false); assert.equal(v.el.querySelector('.jn-nota').textContent, S.viva.nota); assert.equal(v.el.querySelector('.jn-caixa').getAttribute('spellcheck'), 'true'); v.casa.apagar();
});
test('o que os textos dizem: nada foi recebido, ninguém é acusado, e só a página oficial promete anonimato', () => {
  const tudo = falas(D).filter(t => !/^https?:/.test(t)); for (const t of tudo) { assert.doesNotMatch(t, /recebemos|registramos|enviamos|denúncia (feita|enviada|registrada|recebida)[^,]*sucesso|garanti|100%|é seguro|[—–]/i, t); for (const f of t.split(/[.!?:]\s/)) assert.ok(f.split(/\s+/).length <= 20, f); }
  assert.doesNotMatch(falas({ ...D, mais: null }).join(' '), /anônim/i); assert.match(D.aviso, /simulação/); assert.match(D.aviso, /Nenhuma denúncia/); assert.match(D.fim.seu, /não foi a lugar nenhum/);
  assert.doesNotMatch(falas({ ...D, aviso: '' }).join(' '), /simula/i, 'a simulação se diz uma vez, no aviso; depois, só na linha embaixo do campo'); assert.match(D.separa.regra, /não é prova/); assert.match(D.separa.regra, /Ninguém é culpado/);
  for (const c of D.mais.br) { assert.match(c.fonte, /^https:\/\/[^/]*\.gov\.br\//, c.id); assert.match(c.conferido, /^2026-12-\d\d$/); assert.ok(c.numero || c.link || c.contato); }
  assert.deepEqual(Object.keys(D.toques).sort(), Object.keys(D.casos).sort()); for (const [id, c] of Object.entries(D.casos)) { assert.deepEqual(c.separa.map(s => s[0]), ['fato', 'nao', 'opiniao'], `${id}: uma parte não se confirma, e ele diz`); assert.deepEqual(c.relato.filter(Array.isArray).map(p => p[1]), ['nome', 'trabalho', 'lugar', 'jeito'], id); assert.doesNotMatch(`${c.fato} ${c.entrega} ${c.resposta}`, new RegExp(c.relato.filter(Array.isArray).map(p => p[0].split(' ').at(-1).replace(/\W+$/, '')).filter(x => x.length > 2).map(x => `\\b${x}\\b`).join('|')), `${id}: o que saiu voltou`); assert.equal(denunciaDe(D.toques[id]), id); }
});
test('os dez passos na ordem, e nada chega a ninguém antes do sim', () => {
  for (const id of Object.keys(D.casos)) { const l = roteiroDenuncia(id), q = l.map(p => p.qual).filter(x => x && x !== 'rede'); assert.deepEqual(q, ['relato', 'some', 'foto', 'separa', 'rastro', 'lacre', 'entregar', 'chega', 'volta', 'tranca', 'quem', 'guarda', 'cobra', 'tranca', 'retorno', 'retorno', 'retorno', 'tranca', 'fecho']); assert.deepEqual(l.filter(p => p.t === 'etapa').map(p => p.n), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); assert.equal(l.at(-1).t, 'fim'); const { codigo } = l.find(p => p.qual === 'lacre'); assert.ok(D.casos[id].entrega.includes(` ${relatosDe(D.casos[id])} relatos`), id); assert.match(codigo, /^DEMO-[0-9A-Z]{4}$/); assert.equal(l.find(p => p.qual === 'volta').codigo, codigo); }
  assert.equal(D.etapas.length, 10); assert.equal(denunciaDe('blim blom'), 'crime');
});
test('o programa da aba não pede nada à rede, e a aba só existe na língua que tem as frases', async () => {
  for (const f of ['cena-denuncia.js', 'denuncia.js']) assert.doesNotMatch(await fs.readFile(new URL(f, import.meta.url), 'utf8'), /fetch|XMLHttp|WebSocket|sendBeacon|import\(/, f); assert.match(await fs.readFile(new URL('simulacao.js', import.meta.url), 'utf8'), /DENUNCIA = D\.sigla === SIGLA \? D : null/);
});
test('os canais de hoje: um estado por vez, e "anônima" só com a página oficial dizendo', async () => {
  const { mudar } = await import('../modulos/onde.js'), { paraDenunciar } = await import('./canais.js'), { CANAIS, SEM_CANAL } = await import('../modulos/denuncia.js'), { default: W } = await import('../modulos/denuncia.pt.js'); mudar('br');
  const q = paraDenunciar({ ...D.canais, mais: D.mais }), ver = q.querySelectorAll('div').find(x => x.getAttribute('role') === 'status'), escolha = q.querySelector('select'), escolhe = v => { for (const f of escolha.ouve.change) f({ target: { value: v } }); return ver.textContent; };
  assert.equal(escolha.children.length, 28, 'a pergunta, 26 estados e o Distrito Federal'); assert.equal(ver.textContent, ''); for (const c of CANAIS.br.filter(c => !c.lugar)) assert.ok(q.textContent.includes(c.nome), c.id);
  for (const c of CANAIS.br.filter(c => c.lugar)) { const t = escolhe(c.lugar); assert.ok(t.includes(c.nome), c.id); assert.equal(/anônima/i.test(t.replace(W.diz[c.id] ?? '', '')), ['anonima', 'podeAnonima'].includes(c.guarda), c.id); if (c.numero) assert.ok(t.includes(c.numero), c.id); } assert.equal(escolhe(SEM_CANAL.br[0]), W.semLugar);
  mudar('ad'); q.refazer(); assert.equal(q.textContent, W.semCanal); mudar('br');
});
test('"Estou em perigo" é um botão só, na barra do alto, e nunca encolhe', async () => {
  const le = f => fs.readFile(new URL(f, import.meta.url), 'utf8'), css = await le('porta.css'), app = await le('app.js'); assert.doesNotMatch(await le('delegacia.js'), /perigoAgora|dg-sempre/); assert.equal(app.match(/id: 'perigo'/g).length, 1); assert.match(app, /botaoSair\.before\(perigo\)/);
  assert.match(css, /\.op-topo \.sc-perigo \{ flex: none;/); assert.match(css, /\.op-topo #sair \{ flex: none; margin-inline-start: \.5rem;/); assert.match(app, /perigo\.hidden = comTelefones\(\)/);
});
test('quem ligou a voz e trocou para a Denúncia antes de ela abrir não tem o microfone aberto', async () => {
  let volta; const v = await monta(() => new Promise(r => { volta = r; })); await v.escreve('uma coisa estranha aconteceu'); await dorme(60); saiu.length = 0; v.botao(S.janela.vivo).click(); await dorme(20); assert.equal(v.vozes, 0, 'não esperou'); assert.ok(volta, 'não perguntou pelo ouvido');
  await v.toca(D.aba); await v.toca('Trocar e apagar'); assert.equal(v.casa.lado, 'denuncia'); volta(true); await dorme(60); assert.equal(v.vozes, 0, 'a voz abriu na Denúncia'); assert.deepEqual(saiu, []); v.casa.apagar();
});
test('cada caso tem o seu desenho, e nenhuma palavra da aba lembra gente que desaparece', () => {
  const l = Object.values(D.casos).map(relatosDe); assert.equal(new Set(l).size, l.length, l.join()); for (const t of falas(D)) assert.doesNotMatch(t, /\bsom(e|em|a|am|iu|iram)\b|\bsum(iu|iram|ir|ido|ida)\b|desaparec/i, t); assert.ok(D.ia.voz(37).includes('37'));
});
test('o interruptor tem duas opções, e Denúncia é um botão à parte: aberta, nenhuma das duas fica marcada', async () => {
  const v = await monta(), grupo = v.el.querySelector('.dg-lado'), marcadas = () => [...v.el.querySelector('.dg-topo').todos()].filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.textContent); assert.deepEqual(grupo.querySelectorAll('button').map(b => b.textContent), ['Comigo', 'Meu negócio']); assert.ok(!grupo.contains(v.botao(D.aba))); assert.ok(v.el.querySelector('.dg-topo').textContent.includes('É com você ou com o seu negócio?'));
  assert.deepEqual(marcadas(), ['Comigo']); await v.toca(D.aba); assert.deepEqual(marcadas(), [D.aba]); await v.toca('Meu negócio'); assert.deepEqual(marcadas(), ['Meu negócio']); assert.equal(v.casa.lado, 'negocio'); v.casa.apagar();
});
// The 14 languages. In each one: the word for simulation, the one for anonymity, those about people who disappear and those of an informer
const LINGUAS = {
  pt: [/simulação/i, /anônim/i, /desaparec|\bsum(iu|ir|ido)/i, /delat|dedur|alcagu/i], en: [/simulation/i, /anonym/i, /disappear|vanish|missing/i, /snitch|denounc|inform on/i], es: [/simulación/i, /anónim/i, /desaparec/i, /delat|sopl[oó]n/i], fr: [/simulation/i, /anonym/i, /dispara|disparu/i, /dénonc|délat/i],
  de: [/Simulation/, /anonym/i, /verschw/i, /denunz|anschwärz/i], ru: [/[Сс]имуляци/, /аноним/i, /исчез|пропа[лсд]/i, /донос|донести|стуча/i], id: [/simulasi/i, /anonim/i, /hilang|lenyap/i, /mengadukan|cepu/i], sw: [/mfano/i, /bila kujulikana/i, /towek|kupotea|umepotea/i, /chongea|saliti/i],
  hi: [/अभ्यास/, /गुमनाम/, /ग़ायब|गायब|लापता/, /मुख़?बिर|चुग़?ल/], bn: [/মহড়া/, /বেনামি/, /উধাও|গায়েব|নিখোঁজ|গুম/, /চুকলি|গুপ্তচর/], ur: [/مشق/, /گمنام/, /غائب|لاپتہ/, /مخبر|چغل/], ar: [/محاكاة/, /مجهول/, /اختف|مفقود/, /وشاي|واش|تجسس/], zh: [/模拟/, /匿名/, /消失|失踪|不见/, /告密|揭发|小报告/], ja: [/シミュレーション/, /匿名/, /消え|失踪|いなくな/, /密告|告げ口|チク/]
};
test('as 14 línguas têm as mesmas peças, e nenhuma promete, acusa, ameaça ou chama de delator', async () => {
  const { montar } = await import('./denuncia.js'), { default: P } = await import('./denuncia.pt.js'), forma = x => typeof x === 'function' ? 'f' : x instanceof RegExp ? 're' : Array.isArray(x) ? x.map(forma) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, forma(v)]).sort()) : typeof x;
  assert.equal(Object.keys(LINGUAS).length, 14);
  for (const [l, [simula, anonima, some, delata]] of Object.entries(LINGUAS)) {
    const X = (await import(`./denuncia.${l}.js`)).default, M = montar(X), n = 43, ditas = [X.ia.voz(n), X.relatos(1), X.relatos(7), X.relatos(n), X.lacre.texto('K7'), M.tirou.texto('A', X.casos.golpe.fato), ...Object.values(X.chega).map(c => c[1](n))], tudo = [...falas(M), ...ditas].filter(t => !/^https?:/.test(t));
    assert.equal(X.sigla, l); const semRede = p => X.rede ? p : { ...p, rede: undefined, casos: Object.fromEntries(Object.entries(p.casos).map(([k, { rede, ...c }]) => [k, c])) }, { rede: _, ...N } = semRede(P); /* a language that does not have the agents yet goes on without them */ assert.deepEqual(forma(X), forma(X.rede ? P : N), `${l}: falta ou sobra uma peça`); assert.deepEqual(X.le.map(x => x[0]), P.le.map(x => x[0]));
    assert.match(X.aviso, simula, l); assert.doesNotMatch(falas({ ...X, aviso: '' }).join(' '), simula, `${l}: a simulação se diz uma vez, no aviso`); for (const t of tudo) { assert.doesNotMatch(t, /[—–]/, `${l}: ${t}`); assert.doesNotMatch(t, some, `${l}: ${t}`); assert.doesNotMatch(t, delata, `${l}: ${t}`); }
    assert.doesNotMatch([...falas({ ...M, mais: null }), ...ditas].join(' '), anonima, l); assert.doesNotMatch(tudo.join(' '), /\bpix\b/i.test(P.canais.golpe) && l !== 'pt' ? /\bpix\b/i : /^$/, `${l}: Pix só em português`);
    assert.ok(X.canais.agora && X.sos, l); for (const [id, c] of Object.entries(M.casos)) { assert.deepEqual(c.relato.filter(Array.isArray).map(p => p[1]).sort(), ['jeito', 'lugar', 'nome', 'trabalho'], `${l} ${id}`); assert.ok(c.entrega.includes(String(relatosDe(c))), `${l} ${id}`); const ditos = c.relato.filter(Array.isArray).map(p => p[0]); for (const d of ditos) assert.ok(![c.fato, c.detetive, c.inteligencia, c.entrega, c.resposta, ...falas([c.quem, c.cobra, c.pena, c.volta])].join(' ').includes(d), `${l} ${id}: "${d}" volta depois de sair`); }
    // Each tap leads to its example when the person writes the same words, except crime, which is for whoever fit none
    for (const id of Object.keys(X.casos)) { const t = liso(X.toques[id]), achou = X.le.find(([, r]) => r.test(t))?.[0] ?? 'crime'; assert.equal(achou, id, `${l}: "${X.toques[id]}"`); }
  }
});

test('palavra parecida não abre o caso errado, e o que a pessoa diz mais abre o certo', async () => {
  const caso = async (l, frase) => (await import(`./denuncia.${l}.js`)).default.le.find(([, r]) => r.test(liso(frase)))?.[0];
  for (const [l, frase] of [['hi', 'एक बच्चा गायब है'], ['ru', 'После развода муж бьёт её'], ['es', 'el último día, por venganza'], ['ru', 'человек, который кричал']])
    assert.ok(!['animal', 'golpe'].includes(await caso(l, frase)), `${l}: ${frase}`);
  // Urdu: "may" has "dog" inside, "recording" has "card". Arabic: "screenshot" and "cat". Japanese: bottle and animal. Chinese: milk and ox
  for (const [l, frase] of [['ur', 'ہو سکتا ہے'], ['ur', 'میرے پاس ریکارڈنگ ہے'], ['ur', 'ڈرائیور نے دیکھا'], ['ar', 'لدي لقطة شاشة'], ['ar', 'رأيت طائرة'], ['ar', 'عملية سرقة'], ['ar', 'عنده منصب كبير'], ['ja', 'ペットボトルを投げた'], ['ja', '馬鹿と言われた'], ['ja', '群馬で見た'], ['zh', '牛奶有问题'], ['zh', '他在吹牛']])
    assert.equal(await caso(l, frase), undefined, `${l}: ${frase}`);
  for (const [l, frase, id] of [['hi', 'भूखी गाय बंधी है', 'animal'], ['ru', 'это развод на деньги', 'golpe'], ['ru', 'мучают кота', 'animal'], ['ru', 'мучают котенка', 'animal'], ['fr', 'un faux conseiller', 'golpe'], ['de', 'Ich wurde betrogen', 'golpe'], ['pt', 'me enganaram', 'golpe'], ['es', 'me engañaron', 'golpe'], ['id', 'dia menipu saya', 'golpe'], ['id', 'dia memeras saya', 'ameaca'], ['ur', 'مجھے بلیک میل کیا جا رہا ہے', 'ameaca'], ['ur', 'کتا بھوکا ہے', 'animal'], ['ur', 'كتا بھوکا ہے', 'animal'], ['ur', 'میرا کارڈ لے لیا', 'golpe'], ['ar', 'القطة جائعة', 'animal'], ['ar', 'بطاقتي سرقت', 'golpe'], ['ar', 'مكان العمل خطر', 'trabalho'], ['ja', '馬が倒れている', 'animal'], ['zh', '黄牛卖假票', 'golpe']])
    assert.equal(await caso(l, frase), id, `${l}: ${frase}`);
});

test('em espanhol o golpe não junta 43 relatos: lá esse número lembra gente que desapareceu', async () => {
  const { montar } = await import('./denuncia.js'), M = async l => montar((await import(`./denuncia.${l}.js`)).default);
  assert.equal(relatosDe((await M('es')).casos.golpe), 55); assert.equal(relatosDe((await M('pt')).casos.golpe), 43);
});


test('o caso só fecha com as três trancas, e dois deles terminam abertos, com ninguém largando o caso', async () => {
  const abertos = Object.entries(D.casos).filter(([, c]) => c.aberta !== undefined).map(([id]) => id); assert.deepEqual(abertos, ['justica', 'autoridade']); assert.equal(D.trancas.nomes.length, 3);
  for (const [id, c] of Object.entries(D.casos)) { const l = roteiroDenuncia(id), t = l.filter(p => p.qual === 'tranca'); assert.deepEqual(t.map(p => p.gira), [0, 1, 2].map(k => k !== c.aberta), id); assert.equal(l.at(-1).aberta, abertos.includes(id), id); assert.equal(c.volta.length, 3, id); assert.ok(c.quem.elos.length >= 3, id); for (const x of [c.cobra.quem, c.cobra.desculpa, c.cobra.acima, c.cobra.texto, c.pena]) assert.ok(x, id); }
  const v = await monta(); v.casa.denuncia(); await v.toca(D.toques.autoridade); await v.ate(() => v.botao(D.ia.pode)); await v.toca(D.ia.pode); await v.ate(() => v.falas().includes(D.fim.nasce)); for (const t of [D.trancas.emperra[1], D.fim.aberto, D.fim.falta]) assert.ok(v.falas().includes(t), t); assert.ok(!v.falas().includes(D.fim.titulo)); assert.ok(!v.falas().includes(D.fim.seu), 'só quem escreveu precisa ouvir que nada saiu'); v.casa.apagar();
});
test('a IA começa sozinha sem abrir caso de perigo, e o sim é o de quem contou', () => {
  for (const id of SOZINHA) { assert.ok(D.casos[id] && !D.casos[id].antes, id); const l = roteiroDenuncia(id, { sozinha: true }), q = l.findIndex(p => p.texto === D.convite.entrega); assert.ok(!l.some(p => p.t === 'pergunta')); assert.ok(q > 0 && q < l.findIndex(p => p.qual === 'chega'), id); }
  assert.match(D.convite.diz, /abrir um caso/); assert.match(D.convite.diz, /eu paro/); assert.match(D.convite.calmo, /dizer sim/);
});
test('o convite: com menos movimento ele só convida, e quem tocou no campo não é interrompido', async t => {
  const antes = globalThis.setTimeout, v = await monta(); v.el.querySelector('.dg-abre').getClientRects = () => [1]; const rapido = f => antes(f, 0); t.after(() => { globalThis.setTimeout = antes; });
  globalThis.setTimeout = (f, ms, ...a) => ms > 5000 ? rapido(f) : antes(f, ms, ...a); v.casa.denuncia(); await dorme(60); const c = v.el.querySelector('.dg-convite'); assert.equal(c.hidden, false); assert.ok(c.textContent.includes(D.convite.calmo)); assert.ok(!v.falas(), 'começou sem ninguém dizer sim');
  await v.toca(D.convite.sim); assert.ok(v.falas().includes(D.toques[SOZINHA[0]])); assert.equal(c.hidden, true);
  // A touch outside the buttons stops the case it opened, and the question stays with the person
  for (const f of naPagina.pointerdown) f({ target: v.el }); await dorme(20); assert.ok(v.falas().includes(D.convite.seu)); const disse = v.falas(); for (let i = 0; i < 5; i++) { v.botao(S.cena.adiantar).click(); await dorme(10); } assert.equal(v.falas(), disse, 'andou depois do toque'); await v.toca(D.convite.outro); assert.equal(v.falas(), ''); v.casa.apagar();
  // Whoever has touched the field may be gathering the courage to write: it does not offer itself to them
  const q = await monta(); q.el.querySelector('.dg-abre').getClientRects = () => [1]; q.casa.denuncia(); const campo = q.el.querySelector('.jn-caixa'); campo.closest ??= s => s === '.jn-campo' ? campo : null; for (const f of naPagina.pointerdown.slice(-1)) f({ target: campo }); await dorme(60); assert.equal(q.el.querySelector('.dg-convite').hidden, true); q.casa.apagar();
});
test('os casos novos: a frase da pessoa abre o certo, e a palavra parecida não', async () => {
  const caso = async (l, frase) => (await import(`./denuncia.${l}.js`)).default.le.find(([, r]) => r.test(liso(frase)))?.[0];
  for (const [l, frase, id] of [['pt', 'Uma IA fugiu do controle', 'desastre'], ['pt', 'ele ia pela rua', undefined], ['pt', 'Me seguiram na loja porque sou negra', 'racismo'], ['pt', 'O vizinho bate na mulher', 'mulher'], ['pt', 'pegaram o meu passaporte', undefined], ['pt', 'pegaram o passaporte de todos', 'preso'], ['pt', 'O prefeito pediu propina', 'autoridade'], ['pt', 'Vi uma mulher roubar um carro', undefined], ['pt', 'Meu chefe tranca a saída', 'trabalho'],
    ['en', 'An AI got loose', 'desastre'], ['en', 'he said wait', undefined], ['en', 'They follow Black customers', 'racismo'], ['en', 'the car was black', undefined], ['en', 'He beats her every night', 'mulher'], ['en', 'They took our passports', 'preso'], ['en', 'The mayor took a bribe', 'autoridade'], ['en', 'my boss locks the door', 'trabalho']])
    assert.equal(await caso(l, frase), id, `${l}: ${frase}`);
});
test('todo caso da Delegacia mostra no fim as três trancas, e diz qual falta', async () => {
  const { default: N } = await import('./negocio.pt.js'), { default: G } = await import('./graves.pt.js'), { trancasDe } = await import('./trancas.js'); assert.deepEqual(Object.keys(D.casa.casos).sort(), [...Object.keys(S.casos), ...Object.keys(N.casos), ...Object.keys(G.voce.casos), ...Object.keys(G.negocio.casos), 'resolvido'].sort());
  for (const [id, c] of Object.entries(D.casa.casos)) { const t = trancasDe(id).textContent; assert.equal(c.diz.length, 3, id); D.trancas.nomes.forEach((nome, n) => assert.ok(t.includes(c.aberta === n ? D.trancas.faltam[n] : nome), `${id}: ${nome}`)); assert.equal(t.includes(D.casa.aberto), c.aberta !== undefined, id); }
  assert.doesNotMatch(D.casa.casos['crianca-desafio'].diz.join(' '), /suic|morr|morte|matar|vida\b|cort|sangu|machuc|feri|mutil|quarto|banheiro|remedio|desafio/i);
  assert.equal(trancasDe('caso-sem-texto'), null);
});
test('Violência judiciária: quem escreve chega nela, a guarda da rua não, e o perigo e a criança continuam na frente', async () => {
  const caso = async (l, frase) => (await import(`./denuncia.${l}.js`)).default.le.find(([, r]) => r.test(liso(frase)))?.[0];
  for (const [l, frase, id] of [['pt', 'Tiraram meu filho', 'justica'], ['pt', 'O juiz tirou meu filho de mim', 'justica'], ['pt', 'Perdi a guarda da minha filha', 'justica'], ['pt', 'guarda', 'justica'], ['pt', 'O promotor não me deixou falar', 'justica'], ['pt', 'Um juiz corrupto', 'justica'], ['pt', 'a guarda municipal chegou', undefined], ['pt', 'perdi o meu guarda-chuva', undefined], ['pt', 'O prefeito pediu propina', 'autoridade'],
    ['en', 'They took my son', 'justica'], ['en', 'I lost custody of my daughter', 'justica'], ['en', 'The judge would not let me speak', 'justica'], ['en', 'people judge me', undefined], ['en', 'he is in custody', undefined], ['en', 'The mayor took a bribe', 'autoridade']]) assert.equal(await caso(l, frase), id, `${l}: ${frase}`);
  // It may be an abduction. The phone numbers open first, and the story comes only when the person says it was not that
  const v = await monta(); v.casa.denuncia(); await v.escreve('Tiraram meu filho'); assert.ok(v.perigos[0][0].includes('crianca')); assert.equal(v.falas(), ''); v.casa.seguir('Tiraram meu filho'); await v.ate(() => v.falas().includes(D.casos.justica.detetive)); v.casa.apagar();
  const m = await monta(); m.casa.denuncia(); await m.escreve('Meu ex bate em mim e quer a guarda'); assert.equal(m.perigos.length, 1); assert.equal(m.falas(), ''); m.casa.apagar();
  assert.doesNotMatch(falas(D.casos.justica).join(' '), /todo processo|sempre mentira|toda acusação/i); assert.match(D.casos.justica.quem.texto, /lei boa/);
});
test('a Perícia limpa o que a pessoa entregou de verdade: foto só onde o caso fala de foto', () => {
  assert.deepEqual(Object.keys(D.casos).filter(id => D.casos[id].limpa).sort(), ['golpe', 'justica', 'mulher']);
  for (const [id, c] of Object.entries(D.casos)) { const dito = roteiroDenuncia(id).find(p => p.qual === 'foto').texto; assert.equal(dito, c.limpa ? c.limpa[0] : D.foto.texto, id); assert.equal(/\bfoto\b/.test(c.detetive), !c.limpa, `${id}: a Perícia e o detetive falam de coisas diferentes`); if (c.limpa) { assert.equal(c.limpa.length, 4, id); assert.doesNotMatch(c.limpa.join(' '), /foto/i, id); } }
});
test('a Rede: o agente só vê e avisa, entra depois do desenho e nunca é o alvo da cena seguinte', async () => {
  const com = Object.keys(D.casos).filter(id => D.casos[id].rede); assert.deepEqual(com.sort(), ['animal', 'autoridade', 'desastre', 'justica', 'preso', 'racismo']);
  for (const [id, c] of Object.entries(D.casos)) { const l = roteiroDenuncia(id), r = l.filter(p => p.qual === 'rede'); assert.deepEqual(r.map(p => p.texto), c.rede ?? [], id); if (!c.rede) continue;
    assert.equal(c.rede.length, id === 'justica' ? 4 : 1, id); const depois = l[l.indexOf(r.at(-1)) + 1]; assert.deepEqual([depois.t, depois.n], ['etapa', 5], `${id}: depois do agente vem o lacre`);
    assert.doesNotMatch(c.rede.join(' '), /prende|segui|abord|algem|persegu/i, id); assert.doesNotMatch(falas([c.quem, c.cobra, c.pena, c.volta, c.resposta]).join(' '), /agente/i, `${id}: o agente apareceu de novo`); assert.doesNotMatch(c.rede.join(' '), /\bagente de IA|IA agente/i, id); }
  const v = await monta(); v.casa.denuncia(); await v.toca(D.toques.justica); await v.ate(() => v.falas().includes(D.casos.justica.rede.at(-1))); assert.ok(v.falas().includes(D.rede.titulo)); v.casa.apagar();
});
