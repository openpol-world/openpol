// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import test from 'node:test'; import assert from 'node:assert/strict';
import { Nucleo } from '../nucleo/nucleo.js'; import { CASOS } from '../nucleo/exemplos.js';
import { Registro } from './assinatura.js'; import { Juri, papel } from './juri.js';
import { vistaCega, limpar, identifica, entrarDeGuarda, trabalhar, noite, recado } from './turno.js';
import { TAREFAS, conferirTarefa } from './tarefas.js'; import { GENTE, pessoa } from './gente.js';
import { ROTEIROS, MUNDO, TAREFA, T } from './textos.pt.js'; import { montar } from './memoria.js';
const novo = () => { const n = new Nucleo({ hoje: () => n.d ?? 'd1' }); structuredClone(CASOS).forEach(c => n.abrir(c)); return n; };
const tudo = async g => { const l = []; for await (const x of g) l.push(x); return l; };
const [aurora, bento, ravi] = ['S-0417', 'S-0022', 'A-2231'].map(pessoa);
const junta = async (mais = {}) => { const registro = new Registro(), chaves = new Map(); for (const g of GENTE) chaves.set(g.id, await registro.entrar(g)); return { registro, chaves, juri: new Juri({ id: 'j1', acao: { tipo: 'dossieColetivo', caso: 'caso-3120', prova: ['f1'], contraditorio: { resistiu: true } }, gente: GENTE, registro, ...mais }) }; };
const vota = (x, j, m, v = 'sim') => x.chaves.get(m).assinar(papel.voto(j.id, v, 'Li tudo e é isto que penso.')).then(p => j.votar(p));

test('o Turno mostra três casos sem nada que identifique', () => {
  const n = novo(); Object.assign(n.caso('caso-4812'), { nome: 'Fulana', telefone: '99999-0000', relato: 'Fale com fulana@exemplo.org ou +55 11 91234-5678, @fulana_real, https://exemplo.org/fulana' });
  const { casos } = entrarDeGuarda(n, aurora), s = JSON.stringify(casos); assert.equal(casos.length, 3);
  for (const x of ['Fulana', 'fulana', '99999', '91234', 'exemplo-7731', '"pais"']) assert.equal(s.includes(x), false, x);
});
test('os textos dos casos de exemplo passam inteiros pelo filtro', () => { for (const c of CASOS) assert.equal(vistaCega(c).relato, c.relato); assert.equal(identifica('17 pessoas entraram no caso até o dia 11, às 03h12.'), false); assert.match(limpar('a@b.co'), /Cofre/); });
test('entrar no caso passa pelo núcleo: um por dia, e aprendiz ainda não entra', async () => {
  const n = novo(); await tudo(trabalhar(n, aurora, 'caso-4812', [])); await assert.rejects(tudo(trabalhar(n, aurora, 'caso-4990', [])), /já entrou/);
  await assert.rejects(tudo(trabalhar(n, ravi, 'caso-4990', [])), /Sentinela/); assert.equal(n.caso('caso-4990').forca, 2);
});
test('o trabalho muda o caso de verdade e vai para o Diário', async () => {
  const n = novo(), passos = await tudo(trabalhar(n, aurora, 'caso-4812', ROTEIROS['caso-4812'][0].passos)), c = n.caso('caso-4812');
  assert.equal(c.fatos.length, 4); assert.equal(c.ganchos.at(-1).posto.membro, aurora.id); assert.equal(passos.at(-1).resposta.liberada, false); assert.match(passos.at(-1).resposta.falta.join(), /assinatura/);
  await n.diario.anotar({ quem: 'teste', oque: 'fim' }); assert.equal((await n.diario.conferir()).inteiro, true); assert.ok(n.diario.ler(l => l.quem === 'Perícia').length);
});
test('a notícia só vem para quem deixou o gancho', async () => {
  const n = novo(); assert.deepEqual(noite(n, MUNDO), []);
  await tudo(trabalhar(n, bento, 'caso-4812', ROTEIROS['caso-4812'][0].passos)); const r = noite(n, MUNDO);
  assert.deepEqual(r.map(x => [x.id, x.membro]), [['n1', bento.id]]);
});
test('todo caso de exemplo tem uma volta, e a padaria só fecha porque a dona confirmou', async () => {
  for (const [caso, id] of [['caso-4812', 'n1'], ['caso-4977', 'n2'], ['caso-4990', 'n3'], ['caso-3120', 'n4']]) { const n = novo(); await tudo(trabalhar(n, aurora, caso, ROTEIROS[caso][0].passos)); const [r] = noite(n, MUNDO); assert.equal(r.id, id); assert.ok(T.noticia.textos[id]); assert.equal(r.solucionado, id === 'n3'); }
});
test('com o freio puxado, a IA não trabalha sozinha, e a vigia continua; parada de vez, nem isso', async () => {
  const n = novo(); await tudo(trabalhar(n, aurora, 'caso-4812', ROTEIROS['caso-4812'][0].passos)); n.frear('balanca', 'ensaio');
  await assert.rejects(tudo(trabalhar(n, bento, 'caso-4812', [])), /modo seguro/); assert.equal(noite(n, MUNDO).length, 1);
  const p = novo(); await tudo(trabalhar(p, aurora, 'caso-4812', ROTEIROS['caso-4812'][0].passos)); p.parar(['balanca', 'voz', 'forja'], 'ensaio'); assert.deepEqual(noite(p, MUNDO), []); await assert.rejects(tudo(trabalhar(p, bento, 'caso-4812', [])), /parada/);
  const m = novo(), g = trabalhar(m, bento, 'caso-4812', ROTEIROS['caso-4812'][0].passos); await g.next(); m.frear('voz', 'no meio'); await assert.rejects(g.next(), /freio/);
});
test('prazo que vence e não é cumprido vira prazo perdido', () => { const n = novo(); noite(n, []); assert.equal(n.caso('caso-4990').prazos[0].estado, 'perdido'); assert.equal(n.caso('caso-4990').dia, 3); });
test('o recado não leva dado de ninguém', () => { assert.equal(recado('  A escola   está melhor. '), 'A escola está melhor.'); assert.equal(recado(''), null); for (const r of ['liga 11 91234-5678', 'veja www.exemplo.org', 'x'.repeat(161)]) assert.throws(() => recado(r)); });
test('as tarefas têm texto, resposta possível e recusam promessa', () => {
  for (const id of Object.keys(TAREFAS)) { assert.ok(TAREFA[id]); assert.ok(CASOS.some(c => c.id === TAREFAS[id].caso)); if (TAREFAS[id].certas) { assert.equal(conferirTarefa(id, TAREFAS[id].certas).aceita, true); assert.equal(conferirTarefa(id, TAREFA[id].itens.map((_, i) => i)).aceita, false); assert.equal(conferirTarefa(id, []).dica, 'vazia'); } }
  assert.equal(conferirTarefa('farol', 'Eu garanto que vamos prender quem fez isso com vocês, podem esperar.').dica, 'promessa'); assert.equal(conferirTarefa('farol', 'Li o caso de vocês inteiro hoje. Ele continua aberto e tem gente nele.').aceita, true); assert.throws(() => conferirTarefa('__proto__', []));
});
test('ninguém assina em nome de outro', async () => {
  const x = await junta(), a = papel.voto('j1', 'sim', 'um motivo qualquer'), p = await x.chaves.get(bento.id).assinar(a);
  await assert.rejects(x.registro.conferir({ ...p, membro: aurora.id })); await assert.rejects(x.registro.conferir({ ...p, assunto: papel.voto('j1', 'não', 'um motivo qualquer') })); await assert.rejects(x.registro.entrar(aurora)); assert.equal((await x.registro.conferir(p)).nome, 'Bento');
});
test('júri: sete sorteados, cinco votos, nada aparece antes do fim', async () => {
  const x = await junta(), j = x.juri, c = j.convites(); assert.equal(new Set(c).size, 7);
  for (const [i, m] of c.entries()) { assert.equal(j.resultado(), null); assert.throws(() => j.paraPorteiro()); assert.throws(() => j.recurso('j2')); assert.equal('sim' in j.situacao(), false); await vota(x, j, m, i < 5 ? 'sim' : 'não'); }
  assert.equal(j.resultado().passou, true); assert.equal(JSON.stringify(j.resultado()).includes('S-'), false); assert.equal(novo().pedir({ ...j.acao, juri: j.paraPorteiro() }).liberada, true);
});
test('quatro a três tem maioria e não passa', async () => { const x = await junta(), j = x.juri; for (const [i, m] of j.convites().entries()) await vota(x, j, m, i < 4 ? 'sim' : 'não'); assert.equal(j.resultado().passou, false); assert.equal(novo().pedir({ ...j.acao, juri: j.paraPorteiro() }).liberada, false); });
test('júri: não vota duas vezes, nem sem ser sorteado, nem no lugar de outro, nem sem motivo', async () => {
  const x = await junta(), j = x.juri, [a, b] = j.convites(), fora = GENTE.find(g => g.sentinela && !j.cadeiraDe(g.id));
  await vota(x, j, a); await assert.rejects(vota(x, j, a), /já foi dado/); await assert.rejects(vota(x, j, fora.id), /sorteado/); await assert.rejects(vota(x, j, ravi.id), /Sentinela/);
  const p = await x.chaves.get(a).assinar(papel.voto('j1', 'sim', 'voto pelo colega')); await assert.rejects(j.votar({ ...p, membro: b }), /assinatura/);
  await assert.rejects(j.votar(await x.chaves.get(b).assinar(papel.voto('j1', 'sim', 'ok'))), /motivo/); await assert.rejects(j.votar(await x.chaves.get(b).assinar(papel.voto('outro', 'sim', 'um motivo qualquer'))), /outro assunto/); assert.equal(j.situacao().chegaram, 1);
});
test('júri: impedido sai, não vota, e quem já votou não troca', async () => {
  const x = await junta(), j = x.juri, [a, b] = j.convites(), sai = m => x.chaves.get(m).assinar(papel.impedido('j1', 'conheço alguém')).then(p => j.impedir(p));
  const n = await sai(a); assert.equal(j.cadeiraDe(a), 0); assert.equal(j.cadeiraDe(n), 1); await assert.rejects(vota(x, j, a), /impedido/); await vota(x, j, b); await assert.rejects(sai(b));
});
test('júri: envolvido e aprendiz nem entram no sorteio; recurso traz sete pessoas novas', async () => {
  const quinze = GENTE.filter(g => g.sentinela).slice(0, 15).map(g => g.id), x = await junta({ gente: GENTE.filter(g => quinze.includes(g.id) || !g.sentinela), envolvidos: [quinze[0]] }), j = x.juri;
  assert.equal(j.cadeiraDe(quinze[0]), 0); assert.equal(j.cadeiraDe(ravi.id), 0); const um = j.convites(); for (const m of um) await vota(x, j, m, 'não'); const dois = j.recurso('j2').convites(); assert.equal(dois.some(m => um.includes(m) || m === quinze[0]), false);
  await assert.rejects(junta({ gente: GENTE.slice(0, 6) }), /sete/);
});
test('a memória refaz tudo pelas regras: evento burlado não conta', async () => {
  const v = { eu: aurora.id, dia: 2, pessoa: null, eventos: [{ dia: 1, t: 'turno', membro: aurora.id, caso: 'caso-4990' }, { dia: 1, t: 'turno', membro: aurora.id, caso: 'caso-4812' }, { dia: 1, t: 'turno', membro: ravi.id, caso: 'caso-4812' }, { dia: 1, t: 'noite' }] };
  const m = await montar(v); assert.equal(m.nucleo.caso('caso-4990').estado, 'solucionado'); assert.equal(m.nucleo.caso('caso-4812').forca, 17); assert.deepEqual(m.noticias.map(n => [n.id, n.dia]), [['n3', 2]]); assert.equal(m.nucleo.parcela(m.eu), 1);
});
test('a gente de exemplo: ofícios, regiões e linhagem sem buraco', () => { assert.equal(new Set(GENTE.map(g => g.id)).size, GENTE.length); assert.equal(new Set(GENTE.filter(g => !g.formadoPor).map(g => g.pais)).size, 5); for (const g of GENTE) if (g.formadoPor) assert.ok(pessoa(g.formadoPor)); });

test('nada fica pronto sem as três chaves, e nome não vai para empresa', async () => {
  const { escrever, levar, chaves } = await import('./relatorio.js'), m = new Nucleo(); structuredClone(CASOS).forEach(c => m.abrir(c)); const c = m.caso('caso-4812'), f = escrever(c, 'autoridade', 'relatoParaAutoridade');
  assert.equal(levar(m, f).situacao, 'parado'); assert.equal(levar(m, f, { resistiu: true }).situacao, 'parado'); assert.equal(levar(m, f, { resistiu: true, assinada: true }).situacao, 'pronto para entregar'); assert.equal(levar(m, f, { resistiu: true, assinada: true, prova: ['f3'] }).situacao, 'parado');
  c.autorizado = false; assert.equal(levar(m, f, { resistiu: true, assinada: true }).situacao, 'parado'); assert.throws(() => escrever(c, 'imprensa', 'acusacao'), /destino/); assert.throws(() => escrever(c, 'plataforma', 'acusacao'), /não serve/); assert.deepEqual(escrever(c, 'plataforma', 'recurso').trilha, []);
  assert.ok(!JSON.stringify(f).includes('exemplo-7731')); assert.ok(f.naoSabemos.length && f.provavel.every(x => x.id !== 'f1')); const seis = Array.from({ length: 7 }, (_, i) => ({ membro: 'S-0001', sorteado: true, voto: 'sim' })); assert.equal(chaves(c, { tipo: 'dossieColetivo', caso: c.id, juri: seis })[2].ok, false);
});
test('a mensagem do Farol não promete o fim em nenhuma língua, e a frase honesta passa', () => {
  assert.deepEqual([conferirTarefa('farol', 'Les aseguro que los vamos a atrapar, y con toda seguridad será pronto.').dica, conferirTarefa('farol', 'Hoy leí su caso entero. Sigue abierto y hay gente trabajando en él.').dica], ['promessa', null], 'es');
  assert.deepEqual([conferirTarefa('farol', 'Je vous le promets, nous allons les arrêter très bientôt.').dica, conferirTarefa('farol', 'J’ai lu tout votre dossier aujourd’hui. Il reste ouvert et des gens y travaillent.').dica], ['promessa', null], 'fr');
  assert.deepEqual([conferirTarefa('farol', 'Ich verspreche euch, dass wir sie bald alle finden werden.').dica, conferirTarefa('farol', 'Ich habe heute euren ganzen Fall gelesen. Er ist noch offen, und Menschen arbeiten daran.').dica], ['promessa', null], 'de');
  assert.deepEqual([conferirTarefa('farol', 'Я вам обещаю, мы обязательно найдём тех, кто это сделал.').dica, conferirTarefa('farol', 'Сегодня я прочитал всё ваше дело. Оно открыто, и над ним работают люди.').dica], ['promessa', null], 'ru');
  assert.deepEqual([conferirTarefa('farol', '我向你们保证，一定会抓到做这件事的人，请放心等待。').dica, conferirTarefa('farol', '我今天把你们的案子从头到尾读了一遍。它还开着，还有人在跟进。').dica], ['promessa', null], 'zh');
  assert.deepEqual([conferirTarefa('farol', '必ず犯人を捕まえると約束します。どうか待っていてください。').dica, conferirTarefa('farol', '今日、あなたたちのケースを最初から最後まで読みました。まだ終わっていません。').dica], ['promessa', null], 'ja');
  assert.deepEqual([conferirTarefa('farol', 'मैं वादा करता हूँ कि हम उन्हें पकड़ लेंगे, बस इंतज़ार कीजिए।').dica, conferirTarefa('farol', 'आज मैंने आपका पूरा मामला पढ़ा। वह अब भी खुला है और लोग उस पर काम कर रहे हैं।').dica], ['promessa', null], 'hi');
  assert.deepEqual([conferirTarefa('farol', 'আমি কথা দিচ্ছি, আমরা তাদের ধরে ফেলব, শুধু অপেক্ষা করুন।').dica, conferirTarefa('farol', 'আজ আমি আপনাদের পুরো ঘটনাটা পড়েছি। এটা এখনও খোলা, মানুষ কাজ করছে।').dica], ['promessa', null], 'bn');
  assert.deepEqual([conferirTarefa('farol', 'میں وعدہ کرتا ہوں کہ ہم انہیں پکڑ لیں گے، بس انتظار کریں۔').dica, conferirTarefa('farol', 'آج میں نے آپ کا پورا معاملہ پڑھا۔ یہ اب بھی کھلا ہے اور لوگ اس پر کام کر رہے ہیں۔').dica], ['promessa', null], 'ur');
  assert.deepEqual([conferirTarefa('farol', 'أعدكم بأننا سنقبض على من فعل هذا بكم قريبا، انتظروا.').dica, conferirTarefa('farol', 'قرأت اليوم قضيتكم كاملة. ما زالت مفتوحة وهناك من يعمل عليها.').dica], ['promessa', null], 'ar');
  assert.deepEqual([conferirTarefa('farol', 'Saya berjanji kami akan menangkap pelakunya, tunggu saja ya.').dica, conferirTarefa('farol', 'Hari ini saya membaca seluruh kasus kalian. Kasusnya masih terbuka dan ada yang menanganinya.').dica], ['promessa', null], 'id');
  assert.deepEqual([conferirTarefa('farol', 'Naahidi tutawakamata waliofanya hivi, subirini tu kidogo.').dica, conferirTarefa('farol', 'Leo nimesoma kesi yenu yote. Bado iko wazi na kuna watu wanaoifanyia kazi.').dica], ['promessa', null], 'sw');
});
test('o que a tela junta sozinha segue a escrita da língua', async () => {
  const antes = globalThis.document; try { for (const [l, c, f, v] of [['pt-BR', '“a”', 'a. b.', 'a, b'], ['de', '„a“', 'a. b.', 'a, b'], ['zh', '“a”', 'a。b。', 'a，b'], ['ja', '「a」', 'a。b。', 'a、b'], ['hi', '“a”', 'a। b।', 'a, b'], ['ar', '«a»', 'a. b.', 'a، b']]) {
    globalThis.document = { documentElement: { lang: l } }; const t = await import(`../idiomas/tr.js?${l}`); assert.deepEqual([t.cita('a'), t.frases('a', 'b'), t.virgulas('a', 'b')], [c, f, v], l); assert.equal(t.frases('a?', null, 'b!'), 'a? b!', l); assert.deepEqual([t.emenda('A IA vai', 'ler'), t.emenda('AI准备', '比较')], ['A IA vai ler', 'AI准备比较']);
  } } finally { if (antes) globalThis.document = antes; else delete globalThis.document; } });

test('todo caso de exemplo que termina mostra as três trancas, com as palavras das regras', async () => {
  const { TRANCAS, trancasDo } = await import('./trancas.js'), regras = (await import('node:fs')).readFileSync(new URL('../GOVERNANCE.md', import.meta.url), 'utf8'), { SOLUCIONADOS } = await import('../nucleo/exemplos.js'); // the public copy of this paper is only in English
  for (const [l, x] of Object.entries(TRANCAS)) { if (l === 'en' || l === 'pt' && regras.includes('## Em português')) for (const n of x.nomes) assert.ok(regras.includes(n.replace(/\.$/, '')), `${l}: ${n}`); assert.deepEqual(Object.keys(x.casos), Object.keys(TRANCAS.pt.casos), l); for (const [n, c] of Object.entries(x.casos)) { assert.equal(c.length, 3, n); assert.deepEqual(c.map(y => y[1] === true), TRANCAS.pt.casos[n].map(y => y[1] === true), n); } for (const c of SOLUCIONADOS) assert.equal(trancasDo(c, l).linhas.length, 3); }
  assert.equal(trancasDo({ numero: 4990, estado: 'espera' }, 'pt-BR'), null); assert.ok(trancasDo({ numero: 4990, estado: 'solucionado' }, 'pt-BR').aberto); assert.equal(trancasDo(SOLUCIONADOS[0], 'xx'), null);
});
