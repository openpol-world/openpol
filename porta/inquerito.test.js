// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { Cofre, fraseServe, arrumar } from './cofre.js'; import { Inquerito, DEMO } from './inquerito.js';
import { SITUACOES, RISCOS, riscosEm, sugerir } from './situacoes.pt.js'; import { PAISES, FEITOS_A_MAO, MUNDO, chegar, juntar } from '../modulos/indice.js'; import { PALAVRAS } from './frases.pt.js'; import { FATOS, T, CARIMBO } from './textos.pt.js';
const armazem = () => { const m = new Map(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k), tudo: () => [...m].flat().join('\n') }; };
const cofre = a => new Cofre(a, { voltas: 100_000 }), FRASE = 'farol azul conta estrelas', MARCA = 'Zuleica-Segredo-77';
const relogio = (d = new Date(2026, 0, 10, 23, 50)) => { const f = () => new Date(d); f.anda = n => { d = new Date(+d + n * 86_400_000); }; return f; };
const reservado = { nome: MARCA, contato: MARCA + '@x', palavras: 'eu sou ' + MARCA };
const abrir = (r = relogio(), extra = {}) => Inquerito.abrir({ situacao: 'conta-tomada', quem: 'pessoa', reservado, ...extra }, r);

test('o que identifica nunca entra no caso nem no Diário do núcleo', async () => {
  const i = await abrir();
  i.guardarProva({ tipo: 'conversa', nota: MARCA }); i.marcarPrazo({ quem: 'banco', dias: 3 }); i.fezPasso(0);
  i.escreverPedido({ destino: 'plataforma', detalhe: MARCA }); await i.assinar(i.textoDoPedido()); await i.pausar(); await i.retomar(); i.confirmarSolucao('quem foi atacado');
  const g = await i.guardar(), nucleo = JSON.stringify([[...i.nucleo.casos.values()], i.nucleo.diario.ler()]);
  assert.ok(!nucleo.includes(MARCA)); assert.ok(!JSON.stringify({ ...g, reservado: null }).includes(MARCA)); assert.ok(i.textoDoPedido().includes(MARCA));
});
test('o caso recusa qualquer coisa fora das listas', async () => {
  await assert.rejects(abrir(relogio(), { situacao: MARCA })); await assert.rejects(abrir(relogio(), { quem: MARCA })); await assert.rejects(abrir(relogio(), { quem: 'toString' }));
  const i = await abrir(); assert.throws(() => i.guardarProva({ tipo: MARCA })); assert.throws(() => i.marcarPrazo({ quem: MARCA, dias: 2 })); assert.throws(() => i.marcarPrazo({ quem: 'banco', dias: 0.5 }));
});
test('sem a frase, o cofre não abre; com ela, abre', async () => {
  const a = armazem(), s = await cofre(a).criar(FRASE, { segredo: MARCA }); assert.ok(s);
  await assert.rejects(cofre(a).abrir('farol azul conta estrela'), /nao-abriu/); await assert.rejects(cofre(a).abrir(''), /nao-abriu/);
  assert.equal((await cofre(a).abrir('  Farol azul  conta ESTRELAS ')).conteudo.segredo, MARCA);
});
test('no aparelho não fica nada legível, nem o tipo do caso', async () => {
  const a = armazem(), i = await abrir(); await cofre(a).criar(FRASE, await i.guardar());
  for (const x of [MARCA, 'conta', 'caso', 'dia', 'OpenPOL', FRASE]) assert.ok(!a.tudo().replace('anotacoes', '').includes(`"${x}`) && !a.tudo().includes(MARCA), x);
});
test('texto cifrado alterado não abre', async () => { const a = armazem(); await cofre(a).criar(FRASE, { x: 1 }); const l = JSON.parse(a.getItem('anotacoes')); l[0].corpo = (l[0].corpo[0] === 'A' ? 'B' : 'A') + l[0].corpo.slice(1); a.setItem('anotacoes', JSON.stringify(l)); await assert.rejects(cofre(a).abrir(FRASE)); });
test('apagar apaga, e outra aba não traz de volta', async () => {
  const a = armazem(), uma = await cofre(a).criar(FRASE, { x: 1 }), outra = await cofre(a).abrir(FRASE);
  await uma.apagar(); assert.equal(a.getItem('anotacoes'), null); assert.equal(cofre(a).existe(), false); assert.equal(uma.conteudo, null);
  await assert.rejects(outra.salvar(), /apagado/); assert.equal(a.getItem('anotacoes'), null); await assert.rejects(cofre(a).abrir(FRASE)); await assert.rejects(uma.levar());
});
test('duas pessoas no mesmo aparelho: cada frase abre só o que é dela', async () => {
  const a = armazem(), c = cofre(a); await c.criar(FRASE, { de: 1 }); const b = await c.criar('chuva mansa sobre telha', { de: 2 });
  await assert.rejects(c.criar(FRASE, {}), /frase-em-uso/); await b.apagar(); assert.equal((await c.abrir(FRASE)).conteudo.de, 1);
});
test('o arquivo levado volta em outro aparelho, só com a frase', async () => {
  const s = await cofre(armazem()).criar(FRASE, { x: MARCA }), arquivo = await s.levar(), b = armazem(); assert.ok(!arquivo.includes(MARCA));
  cofre(b).trazer(arquivo); await assert.rejects(cofre(b).abrir('outra frase bem diferente')); assert.equal((await cofre(b).abrir(FRASE)).conteudo.x, MARCA);
  for (const ruim of ['', '{}', '[1]', '{"anotacoes":{"v":1}}']) assert.throws(() => cofre(b).trazer(ruim), /arquivo-estranho/); assert.throws(() => cofre(b).trazer(arquivo), /ja-esta-aqui/);
});
test('frase fraca é recusada; a sugestão tem força', async () => {
  assert.equal(arrumar('  Ещё  Ёлка у РЕКИ '), arrumar('еще елка у реки'), 'em russo, ё e е abrem a mesma gaveta');
  for (const f of ['', '123456', 'a a a a a a a a a a', 'uma senha']) assert.equal(fraseServe(f), false); await assert.rejects(cofre(armazem()).criar('curta', {}), /frase-curta/);
  assert.equal(new Set(PALAVRAS).size, PALAVRAS.length); assert.ok(5 * Math.log2(PALAVRAS.length) > 40);
});
test('o Porteiro só libera com as três chaves', async () => {
  const i = await abrir(); i.guardarProva({ tipo: 'conversa', nota: '' }); i.escreverPedido({ destino: 'banco' }); const r = await i.assinar(i.textoDoPedido());
  assert.equal(r.liberada, false); assert.deepEqual(r.chaves, { caso: true, prova: false, assinatura: true });
  const e = await Inquerito.exemplo(); assert.equal((await e.porteiro()).liberada, false); assert.equal((await e.assinar(e.textoDoPedido())).liberada, true);
});
test('assinatura vale só para o texto lido, e pausa tranca a saída', async () => {
  const e = await Inquerito.exemplo(); await assert.rejects(e.assinar('outro texto'), /texto-mudou/); await e.assinar(e.textoDoPedido());
  e.reservado.pedido.detalhe += '.'; assert.equal((await e.porteiro()).liberada, false);
  const p = await Inquerito.exemplo(); await p.assinar(p.textoDoPedido()); await p.pausar(); assert.equal((await p.porteiro()).liberada, false); assert.throws(() => p.guardarProva({ tipo: 'conversa' })); await p.retomar(); assert.equal((await p.porteiro()).liberada, true);
});
test('os dias contam pelo calendário, o prazo vence e só uma coisa depende dela', async () => {
  const r = relogio(), i = await abrir(r); i.marcarPrazo({ quem: 'operadora', dias: 2 }); assert.equal(i.caso.estado, 'espera');
  r.anda(1); let j = await Inquerito.restaurar(await i.guardar(), r); assert.equal(j.caso.dia, 2); assert.equal(j.novos, 0);
  r.anda(2); j = await Inquerito.restaurar(await j.guardar(), r); assert.equal(j.caso.dia, 4); assert.equal(j.caso.prazos[0].estado, 'perdido'); assert.equal(j.novos, 1); assert.deepEqual(j.depende(), { tipo: 'prazo', prazo: 0 });
  j.responderam(0, false); assert.equal(j.depende().tipo, 'passo'); j.situacao.primeirosPassos.forEach((_, n) => j.fezPasso(n)); assert.equal(j.depende().tipo, 'prova'); j.guardarProva({ tipo: 'foto' }); assert.equal(j.depende().tipo, 'boletim'); j.dispensarBoletim(); j.escreverPedido({ destino: 'operadora' }); assert.equal(j.depende().tipo, 'pedido'); await j.assinar(j.textoDoPedido()); assert.equal(j.depende().tipo, 'nada'); assert.equal(j.caso.estado, 'vigilia');
});
test('só quem foi atacado confirma a solução; encerrar não vira solução; dá para voltar', async () => {
  const i = await abrir(); assert.throws(() => i.confirmarSolucao('OpenPOL')); i.confirmarSolucao('quem foi atacado'); assert.equal(i.caso.estado, 'solucionado'); await i.voltouAAcontecer(); assert.equal(i.caso.estado, 'acao');
  await i.encerrar(); assert.notEqual(i.caso.estado, 'solucionado'); assert.equal(i.caso.autorizado, false); await i.retomar(); assert.equal(i.caso.autorizado, true);
});
test('o Diário atravessa a volta e mostra se foi mexido', async () => {
  const i = await abrir(), g = await i.guardar(); assert.equal((await Inquerito.restaurar(g)).diarioInteiro, true); assert.equal((await Inquerito.restaurar(g)).acessos().length, g.arquivo.diario.length);
  assert.equal((await Inquerito.restaurar({ ...g, arquivo: { ...g.arquivo, diario: g.arquivo.diario.map(l => ({ ...l, oque: 'outra coisa' })) } })).diarioInteiro, false);
});
test('perigo, crise, criança e abuso aparecem antes de tudo', () => {
  const ids = t => riscosEm(t).map(r => r.id);
  for (const [t, id] of [['Ele está na porta com uma faca', 'perigo'], ['disse que vai me matar', 'perigo'], ['não aguento mais viver', 'crise'], ['Quero morrer', 'crise'], ['mandaram fotos da minha filha', 'crianca'], ['tenho 13 anos', 'crianca'], ['fui estuprada', 'abuso']]) assert.ok(ids(t).includes(id), t);
  assert.deepEqual(ids('vou me matar'), ['crise']); assert.deepEqual(ids('clonaram meu WhatsApp e pediram pix'), []);
});
test('as palavras da pessoa levam à situação certa', () => {
  for (const [t, id] of [['Hackearam meu Instagram', 'conta-tomada'], ['fiz um PIX e era golpe', 'pagamento'], ['Tem um vídeo falso com meu rosto', 'video-falso'], ['ele ameaça publicar minhas fotos', 'chantagem'], ['Roubaram meu celular no ônibus', 'aparelho'], ['o sistema da escola parou', 'sistema-parado'], ['meu ex me persegue', 'perseguicao'], ['bom dia', null]]) assert.equal(sugerir(t), id, t);
});
test('todo contato que os passos usam existe no Brasil, com fonte lida, e nenhum texto traz o número de um país só', () => {
  for (const s of SITUACOES) for (const p of s.primeirosPassos) { assert.ok(p.acao && p.porque); if (p.contato) assert.ok(juntar('br', [p.contato].flat()).length, p.contato); }
  for (const r of ['policia', 'escuta', 'ambulancia', 'mulher', 'crianca', 'direitos', 'ajuda', 'takeitdown', 'boletim', 'boletim-estados']) assert.ok(chegar('br', r).conferido, r);
  assert.doesNotMatch(JSON.stringify([SITUACOES, RISCOS]), /\b(190|192|188|180|100)\b|SaferNet|Celular Seguro|\bMED\b/);
});
test('os textos não prometem, não culpam e não usam travessão', () => {
  const tudo = ['textos.pt.js', 'situacoes.pt.js', ...fs.readdirSync(new URL('../modulos/paises/', import.meta.url)).map(f => `../modulos/paises/${f}`)].map(f => fs.readFileSync(new URL(f, import.meta.url), 'utf8')).join('\n');
  assert.doesNotMatch(tudo, /—|é seguro|vamos recuperar|você caiu|garantimos|fique tranquil/i);
});
test('o arquivo de leitura traz tudo o que é dela', async () => { const i = await abrir(); i.guardarProva({ tipo: 'foto', nota: 'na gaveta' }); const t = i.textoParaLevar(); for (const x of [MARCA, 'na gaveta', FATOS.abriu]) assert.ok(t.includes(x)); });
test('o exemplo resolvido está fechado, e nada depende de ninguém', async () => { const e = await Inquerito.exemplo({ resolvido: true }); assert.equal(e.caso.estado, 'solucionado'); assert.equal(e.depende().tipo, 'nada'); assert.equal((await e.nucleo.diario.conferir()).inteiro, true); });
test('toda situação sabe falar em nome da pessoa', async () => { const { FALA } = await import('./situacoes.pt.js'); for (const s of SITUACOES) assert.ok(FALA[s.id], s.id); });
test('o Registro OpenPOL nasce na hora, com número e hora, e o selo muda com uma letra', async () => {
  const i = await abrir(relogio(new Date(2026, 0, 10, 9, 41))), bo = await i.bo(); assert.match(bo.numero, /^Registro nº DEMO-2026-[0-9A-F]{4}-[0-9A-F]{4}$/); assert.match(bo.registrado, /10\/01\/2026/);
  for (const x of ['REGISTRO OPENPOL', bo.numero, MARCA, 'Não é oficial e não substitui o B.O. da polícia.']) assert.ok(bo.texto.includes(x), x);
  assert.match(bo.selo, /^[0-9a-f]{64}$/); assert.equal((await i.bo()).selo, bo.selo); i.escreverBoletim({ dia: '2026-01-09', fatos: 'Perdi o acesso.' }); assert.notEqual((await i.bo()).selo, bo.selo); assert.equal((await i.bo()).numero, bo.numero);
  const j = await Inquerito.restaurar(await i.guardar()); assert.equal((await j.bo()).selo, (await i.bo()).selo); assert.match((await (await Inquerito.exemplo()).bo()).numero, /^Registro nº DEMO-\d+$/);
});
test('quem guardou antes de o registro ser nosso ganha número e não perde o da polícia', async () => {
  const g = await (await abrir()).guardar(); delete g.numeroBO; g.reservado.boletim = { dia: '', hora: '', onde: '', fatos: 'x', prejuizo: '', autor: '', numero: MARCA, feito: true };
  const j = await Inquerito.restaurar(g); assert.match(j.numeroDoBO, /^DEMO-\d{4}-/); g.numeroBO = '2026-AAAA-BBBB'; assert.equal((await Inquerito.restaurar(g)).numeroDoBO, 'DEMO-2026-AAAA-BBBB'); assert.deepEqual(j.reservado.oficial, { feito: true, numero: MARCA });
});
test('o relato para a polícia leva data, fatos e provas, sem o nosso nome, e nada dele entra no caso', async () => {
  const r = relogio(new Date(2026, 0, 10, 12)), i = await abrir(r); i.guardarProva({ tipo: 'conversa', nota: 'na pasta ' + MARCA }); i.marcarPrazo({ quem: 'banco', dias: 3 });
  i.escreverBoletim({ dia: '2026-01-09', hora: '21:15', onde: 'aplicativo de mensagens', fatos: 'Perdi o acesso. ' + MARCA, prejuizo: '300 reais', autor: 'perfil ' + MARCA });
  const t = i.textoParaPolicia(); for (const x of [MARCA, '09/01/2026', '21:15', 'aplicativo de mensagens', 'Perdi o acesso.', '300 reais', '1. Uma conversa', 'na pasta', '13/01/2026']) assert.ok(t.includes(x), x);
  assert.doesNotMatch(t, /OpenPOL|Ocorrência|Inquérito|B\.O\.|undefined|null/i); i.fezOficial(MARCA); const g = await i.guardar();
  assert.ok(!JSON.stringify([[...i.nucleo.casos.values()], i.nucleo.diario.ler()]).includes(MARCA)); assert.ok(!JSON.stringify({ ...g, reservado: null }).includes(MARCA)); assert.ok(i.textoParaLevar().replaceAll('\r\n', '\n').includes(i.textoDoBO()));
  const j = await Inquerito.restaurar(g, r); assert.equal(j.textoParaPolicia(), t); assert.equal(j.reservado.oficial.numero, MARCA);
});
test('o registro diz o que a pessoa não sabe, e vale até com o inquérito em pausa', async () => {
  const i = await abrir(relogio(), { reservado: {} }); await i.pausar(); i.escreverBoletim({}); const t = i.textoDoBO(); assert.match(t, /não sei o dia exato/); assert.match(t, /Quem relata: não informado/); assert.match(i.textoParaPolicia(), /Quem relata: \(seu nome\)/); assert.match(t, /Não sei quem fez/); assert.match(t, /Nenhuma anotada/); assert.throws(() => i.escreverBoletim({ dia: 'ontem' }));
});
test('o registro leva sempre o nosso nome, não se confunde com o B.O. da polícia, e antes de criar a Delegacia diz que não substitui o oficial; a aba continua discreta', () => {
  const ler = f => fs.readFileSync(new URL(f, import.meta.url), 'utf8'), app = ler('app.js'), textos = ler('textos.pt.js');
  assert.ok(textos.includes('Somos a polícia digital da comunidade. O Registro OpenPOL não substitui o B.O. da polícia.')); assert.match(textos, /titulo: 'Criar o Registro OpenPOL'/); assert.match(textos, /pe: 'Documento da OpenPOL.*Não é oficial e não substitui o B\.O\. da polícia\.'/); assert.equal(app.split('T.comunidade').length, 2); assert.equal(app.split('explica()').length, 3);
  for (const [k, x] of T.explica.itens.entries()) assert.match(x.join(' '), [/fica só no seu aparelho/, /não substitui o B\.O\. da polícia/, /ligue para o banco.*texto já sai pronto/][k]);
  for (const x of [textos, ler('../ponte/textos.pt.js')]) { assert.doesNotMatch(x, /\bR\.O\.|B\.O\. da OpenPOL|Boletim de Ocorrência/); for (const [bo] of x.matchAll(/B\.O\..{0,12}/g)) assert.match(bo, /^B\.O\. da polícia/); }
  for (const x of [ler('textos.en.js'), ler('../ponte/textos.en.js')]) assert.doesNotMatch(x, /OpenPOL report|Incident report/);
  assert.match(ler('index.html'), /<title>Anotações<\/title>/); assert.match(textos, /aba: 'Anotações'/); assert.doesNotMatch(textos + ler('../ponte/textos.pt.js'), /\b(na|a) Porta\b/);
});
test('pausa e encerramento atravessam a volta, cada decisão aparece uma vez, e o que foi guardado antes ainda abre', async () => {
  const i = await abrir(); i.pausar(); let j = await Inquerito.restaurar(await i.guardar()); assert.equal(j.pausado, true); assert.equal(j.caso.autorizado, false); j.retomar(); assert.equal(j.pausado, false); assert.equal(j.caso.autorizado, true);
  j.confirmarSolucao('quem foi atacado'); assert.equal(j.caso.passos.filter(p => p.texto === 'Confirmou a solução.').length, 1); j.voltouAAcontecer(); assert.match(j.caso.passos.at(-1).texto, /Voltou a acontecer/); assert.equal(j.caso.estado, 'acao');
  const { arquivo, ...g } = await (await abrir()).guardar(), velho = await Inquerito.restaurar({ ...g, v: 1, pausado: true, encerrado: false, caso: arquivo.caso, diario: arquivo.diario }); assert.equal(velho.pausado, true); assert.equal(velho.diarioInteiro, true);
});
test('a assinatura sozinha não abre a porta: fato contestado ou só com a palavra da pessoa é barrado', async () => {
  const e = await Inquerito.exemplo(); await e.assinar(e.textoDoPedido()); assert.equal((await e.porteiro()).liberada, true);
  e.caso.fatos[0].contestado = true; const r = await e.porteiro(); assert.equal(r.liberada, false); assert.equal(r.chaves.prova, false); assert.equal(r.chaves.assinatura, true);
  const i = await abrir(); i.guardarProva({ tipo: 'foto' }); assert.throws(() => i.nucleo.conferirFato(i.caso.id, 'f1', { quem: 'Quem foi atacado', como: 'eu mesma' }));
});
test('todo contato usado nas telas existe na lista única', () => {
  const app = fs.readFileSync(new URL('app.js', import.meta.url), 'utf8'), algum = id => PAISES.some(m => chegar(m.id, id));
  const usados = [...app.matchAll(/contatos\(\[('[^\]]+)\]\)/g)].flatMap(m => m[1].match(/[a-z-]+/g)); assert.ok(usados.length >= 8); for (const x of [...usados, ...RISCOS.flatMap(r => r.contatos)]) assert.ok(algum(x), x);
  for (const m of [...PAISES, MUNDO]) for (const r of RISCOS) assert.ok(juntar(m.id, r.contatos).length >= 1, `${m.id}: ${r.id}`);
});
test('a primeira tela das duas salas diz que é demonstração e traz os contatos reais, sem nenhum campo', async () => {
  const ler = x => fs.readFileSync(new URL(x, import.meta.url), 'utf8'), { T } = await import('./textos.pt.js'), { T: P } = await import('../ponte/textos.pt.js');
  assert.match(T.demo.frase, /demonstração.*ainda não atende.*ninguém daqui vai responder/); assert.match(T.demo.fora, /Ainda não temos os contatos do seu país.*emergência local/);
  for (const t of [T.inicio, P.inicio]) { for (const id of Object.keys(t.ligar)) assert.ok(chegar('br', id).numero && chegar('br', id).conferido, id); for (const [nome, ids] of t.assuntos) { assert.ok(juntar('br', ids).length, nome); for (const c of juntar('br', ids)) assert.ok(c.conferido, c.id); } }
  for (const m of PAISES) { const l = juntar(m.id, Object.keys(T.inicio.ligar)); assert.ok(l.filter(c => c.numero).length >= (FEITOS_A_MAO.some(x => x.id === m.id) ? 2 : 1), `${m.id}: poucos números na primeira tela`); assert.ok(l[0].numero, m.id); }
  for (const app of [ler('app.js'), ler('../ponte/app.js')]) { const i = app.indexOf('  inicio() {'), corpo = app.slice(i, app.indexOf('\n  },', i)); assert.match(corpo, /return \[socorroReal\((?:t|G \? \{ \.\.\.t, verdade: G\.frase \} : t)\b/); assert.doesNotMatch(corpo, /campo\(|textarea|'input'/); }
  for (const [x, frente] of [['index.html', 'delegacia'], ['../ponte/index.html', 'ponte']]) { const t = ler(x); assert.ok(t.includes(`src="../chamado/convite.js" data-frente="${frente}"`)); assert.match(t, /<main[^>]*><div class="op-bloco sc-espera">.*demonstração.*190.*<\/div><\/main>/); assert.doesNotMatch(t, /noscript/, 'o socorro aparece também quando o programa existe e não abre'); }
  { const t = ler('saida.js'); assert.match(ler('index.html'), /<script src="saida\.js"><\/script>\s*<script type="module"/); assert.doesNotMatch(t.replace(/\/\/.*/g, ''), /=>|\b(const|let|import|async|class)\b|`|\?\.|\?\?|\(\?</, 'navegador antigo precisa ler isto'); assert.match(ler('app.js'), /dataset\.pronto = ''/); }
});
test('nada promete que alguém da casa vai cuidar do caso real', async () => {
  const { T } = await import('./textos.pt.js'); assert.match(T.meu.real, /ninguém daqui vai responder/); assert.match(T.meu.nadaRealPorque, /Ninguém da OpenPOL está cuidando/); assert.deepEqual(T.abrir.verdade.map(x => /Ninguém da OpenPOL vai ler nem responder|só neste aparelho/.test(x)), [true, true]);
  const { T: P } = await import('../ponte/textos.pt.js'); assert.match(P.cobranca.mesmo, /É golpe.*nunca cobra/); assert.match(P.cobranca.mesmoTexto, /Não pague, não responda/); assert.doesNotMatch(JSON.stringify([T, P]), /alguém ao seu lado|estamos com você|vamos cuidar|vamos responder/i);
});
test('o registro da demonstração não passa por documento: imprime e baixa sempre com o carimbo no alto e no pé', async () => {
  const ler = x => fs.readFileSync(new URL(x, import.meta.url), 'utf8'), app = ler('app.js'), css = ler('porta.css'), pt = 'DEMONSTRAÇÃO. Ninguém recebeu este registro. Sem valor.'; assert.equal(CARIMBO.pt, pt); assert.match(CARIMBO.en, /^DEMO\. Nobody received/); assert.equal(DEMO, true);
  for (const i of [await abrir(), await Inquerito.exemplo()]) { const bo = await i.bo(); for (const papel of [bo.texto, FATOS.boArquivo(bo), i.textoParaLevar()]) { const l = papel.split(/\r?\n/); assert.equal(l[0], pt); assert.deepEqual(l.slice(-2), [pt, CARIMBO.en]); } }
  const i = await abrir(); assert.doesNotMatch(i.textoParaPolicia(), /DEMO|carimbo|selo|openpol/i);
  assert.equal(app.split('carimbo()').length, 3); assert.match(app, /botao\(t\.imprimir, \(\) => print\(\)\)/); assert.match(app, /botao\(t\.baixar, .*FATOS\.boArquivo\(bo\)/);
  const folha = css.slice(css.indexOf('@media print')); assert.doesNotMatch(folha, /(etiqueta|carimbo)[^{}]*\{[^}]*display: none/); assert.match(folha, /carimbo:first-child \{ display: table-header-group/); assert.match(folha, /carimbo:last-child \{ display: table-footer-group/);
  assert.equal(T.meu.semInvestigar, 'Guardado só neste aparelho. Ninguém está investigando ainda.'); assert.match(app, /DEMO && !inq\.ehExemplo && \['acao', 'espera', 'vigilia'\]/);
});

test('o nome e o contato só entram no pedido se a pessoa marcar, e mudar a escolha pede outra assinatura', async () => {
  const i = await abrir(); i.escreverPedido({ destino: 'plataforma' }); const sem = i.textoDoPedido();
  assert.ok(!sem.includes(MARCA) && !/\u0000|\(seu nome\)|\(como responder/.test(sem)); assert.match(sem, /provas/i); assert.equal(sem, sem.trimEnd());
  await i.assinar(sem); assert.ok((await i.porteiro()).chaves.assinatura); i.porNome(true); const com = i.textoDoPedido();
  assert.ok(com.includes(MARCA) && com.includes(MARCA + '@x')); assert.equal((await i.porteiro()).chaves.assinatura, false);
  i.pausar(); i.porNome(false); assert.equal(i.textoDoPedido(), sem, 'na pausa ainda dá para tirar o nome'); i.retomar();
  i.porNome(true); i.escreverPedido({ destino: 'plataforma' }); assert.equal(i.textoDoPedido(), sem, 'pedido novo começa sem o nome');
});
test('sem marcar, o nome não aparece em nenhuma das línguas', async () => {
  const S = '\u0000';
  for (const f of fs.readdirSync(new URL('.', import.meta.url)).filter(f => /^textos\.[a-z]{2}\.js$/.test(f))) {
    const { FATOS: F } = await import(`./${f}`), monta = (nome, contato) => F.pedido({ destino: { nome: 'X', pedido: 'y' }, detalhe: '', relato: 'z', aberto: new Date(), provas: [], nome, contato }).split('\n'), cheio = monta('NOME', 'CONTATO'), marcado = monta(S, S);
    assert.deepEqual(marcado.filter(l => !l.includes(S)), cheio.slice(0, -2), f); assert.deepEqual(cheio.slice(-2), ['NOME', 'CONTATO'], f);
  }
});
test('quem já tinha assinado com o nome continua com a assinatura, e o pedido do dono avisa', async () => {
  const i = await abrir(); i.escreverPedido({ destino: 'banco' }); i.porNome(true); await i.assinar(i.textoDoPedido()); const g = await i.guardar(); delete g.reservado.pedido.comNome;
  const j = await Inquerito.restaurar(g, relogio()); assert.ok(j.textoDoPedido().includes(MARCA)); assert.ok((await j.porteiro()).chaves.assinatura);
  const solto = structuredClone(g); delete solto.reservado.pedido.selo; assert.ok(!(await Inquerito.restaurar(solto, relogio())).textoDoPedido().includes(MARCA), 'sem assinatura, começa sem o nome');
  const dono = async (situacao, destino) => { const x = await abrir(relogio(), { situacao }); x.escreverPedido({ destino }); return x.pedidoDoDono; };
  for (const [s, d, sim] of [['pagamento', 'banco', true], ['aparelho', 'operadora', true], ['conta-tomada', 'plataforma', true], ['video-falso', 'plataforma', false], ['perseguicao', 'autoridade', false]]) assert.equal(await dono(s, d), sim, `${s}: ${d}`);
  for (const s of ['pt', 'en']) { const { comNome: n } = (await import(`./acionar.${s}.js`)).default; assert.ok(n.marcar && n.aviso && n.dono); }
  const app = fs.readFileSync(new URL('app.js', import.meta.url), 'utf8'); assert.ok(app.includes('marcar(N.marcar, { checked: !!p.comNome')); assert.ok(app.includes('papel.textContent = texto = isolar(inq.textoDoPedido())'), 'o que se copia é o que está na tela');
});
