// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The new Station: the script of each case, how the simulation moves and what it must not lose.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs/promises';
import S from './simulacao.pt.js'; import N from './negocio.pt.js'; import G from './graves.pt.js'; import { graveDe, roteiro, roteiroNegocio, liso, casoDoNegocio, emPerigo, respostaDe, andar, leitura, EQUIPES } from './simulacao.js'; import { resumir, relogio } from './gravar.js';
import { SITUACOES } from './situacoes.pt.js'; import { lerRiscos } from './duplo.js';

const ler = f => fs.readFile(new URL(f, import.meta.url), 'utf8'), falas = (x, l = []) => { if (typeof x === 'string') l.push(x); else if (x && typeof x === 'object' && !(x instanceof RegExp)) Object.values(x).forEach(y => falas(y, l)); return l; };
const VOCE = { ...S.casos, ...G.voce.casos }, NEGOCIO = { ...N.casos, ...G.negocio.casos };
test('todo caso vai do relato ao resolvido, com as seis equipes, e nada sai antes do sim', () => {
  for (const id of Object.keys(VOCE)) {
    const l = roteiro(id), c = VOCE[id], onde = t => l.findIndex(t); assert.equal(l.at(-1).t, 'fim', id); assert.deepEqual(l.filter(p => p.t === 'equipe').map(p => p.qual).sort(), [...EQUIPES].sort(), id);
    assert.ok(onde(p => p.qual === 'mandar') < onde(p => p.t === 'pedido'), `${id}: um pedido saiu sem o sim da pessoa`); assert.equal(l.at(-4).qual, 'acabou', `${id}: só a pessoa diz que acabou`);
    for (const [para, pede, responde] of c.pedidos) { assert.ok(S.destinos[para], para); assert.ok(pede && responde); assert.equal(l.filter(p => p.t === 'pedido' && p.para === para).length, 1); assert.ok(onde(p => p.t === 'pedido' && p.para === para) < onde(p => p.t === 'resposta' && p.para === para)); }
    let antes = 0; for (const p of l.filter(p => p.t === 'quando')) { const agora = p.dia * 1440 + +p.hora.slice(0, 2) * 60 + +p.hora.slice(3); assert.ok(agora >= antes, `${id}: o relógio andou para trás em ${p.dia}, ${p.hora}`); antes = agora; }
    assert.deepEqual(l.filter(p => p.t === 'etapa').map(p => p.n), [1, 2, 3, 4, 5, 6], id); assert.equal(l.at(-1).dia, c.dia); assert.ok(l.filter(p => p.t === 'gente').length === 1);
  }
});
test('o negócio: cai, é emprestado só depois do sim, atende de novo e tudo volta para a casa dele', () => {
  for (const id of Object.keys(NEGOCIO)) {
    const l = roteiroNegocio(id), c = NEGOCIO[id], onde = t => l.findIndex(t), quais = t => l.filter(p => p.t === t).map(p => p.qual), pecas = c.pecas.map(([q]) => q); assert.equal(pecas.length, 4, `${id}: a cena tem quatro lugares`); for (const q of pecas) assert.ok(N.pecas[q], q); assert.equal(new Set(pecas).size, 4);
    assert.deepEqual(l.find(p => p.t === 'caem').pecas, pecas); assert.deepEqual(quais('empresta'), pecas, `${id}: tudo o que caiu é emprestado`); assert.deepEqual(quais('volta'), pecas, `${id}: tudo o que foi emprestado volta`);
    assert.ok(onde(p => p.qual === 'emprestar') < onde(p => p.t === 'limpo') && onde(p => p.t === 'limpo') < onde(p => p.t === 'empresta'), `${id}: primeiro o sim, depois o aviso de que começa limpo`); assert.ok(onde(p => p.qual === 'devolver') < onde(p => p.t === 'volta')); assert.ok(onde(p => p.t === 'volta') < onde(p => p.t === 'recolhe'));
    assert.deepEqual(l.filter(p => p.t === 'equipe').map(p => p.qual).sort(), [...EQUIPES].sort(), id); for (const [para] of c.pedidos) assert.ok(S.destinos[para], para); assert.ok(c.pedidos.length === 2);
    let antes = 0; for (const p of l.filter(p => p.t === 'quando')) { const agora = p.dia * 1440 + +p.hora.slice(0, 2) * 60 + +p.hora.slice(3); assert.ok(agora >= antes, `${id}: o relógio andou para trás`); antes = agora; }
    const [h, m] = c.volta.split(':').map(Number); assert.equal(h * 60 + m - 550, c.minutos, `${id}: os minutos do fim são os do relógio`); assert.equal(l.at(-1).t, 'fim'); assert.deepEqual(l.filter(p => p.t === 'etapa').map(p => p.n), [1, 2, 3, 4, 5, 6], id);
  }
  assert.equal(N.etapas.length, S.cena.etapas.length); assert.deepEqual(Object.keys(N.toques).sort(), Object.keys(N.casos).filter(i => i !== 'geral').sort()); for (const [id] of N.le) assert.ok(N.casos[id], id);
  for (const id of Object.keys(N.toques)) for (const frase of [N.casos[id].exemplo, N.toques[id]]) assert.equal(casoDoNegocio(frase), id, `escrever "${frase}" leva ao mesmo caso`);
  assert.equal(casoDoNegocio('Os pedidos da minha loja sumiram'), 'loja'); assert.equal(casoDoNegocio('Não sei o que houve'), 'geral');
  assert.equal(liso('AÇÃO já, über'), 'acao ja, uber'); for (const t of ['दुकान बंद', 'русский й ё', 'ガレージ', 'দোকান বন্ধ', 'متجرٌ']) assert.equal(liso(t.normalize('NFD')), t.normalize('NFC'));
  assert.match(N.limpo.texto, /Nada das máquinas atacadas/); assert.match(N.dados.titulo, /seus/); assert.doesNotMatch(falas(N).join(' '), /nunca recebe arquivo/);
});
test('diligência e ronda: o caso ensina, a ronda avisa, e ninguém vai atrás do suspeito', () => {
  for (const [casos, faz] of [[VOCE, roteiro], [NEGOCIO, roteiroNegocio]]) for (const [id, c] of Object.entries(casos)) {
    const l = faz(id), onde = t => l.findIndex(p => p.t === t); assert.equal(l.filter(p => p.t === 'ronda').length, 1, `${id}: a ronda fecha o caso`); assert.ok(c.ronda && onde('ronda') === l.length - 2); assert.equal(l.some(p => p.t === 'diligencia'), !!c.diligencia);
    assert.ok(l.findIndex(p => p.qual === 'mandar') < onde('pedido'), `${id}: um pedido saiu sem o sim`); if (c.diligencia) assert.ok(onde('pedido') < onde('diligencia'), `${id}: a diligência leva um pedido que já tem o sim`);
    for (const f of [c.diligencia, c.ronda, c.detetive, c.inteligencia].filter(Boolean)) assert.doesNotMatch(f, /suspeito|criminoso|golpista|foi até|visitou|conversou|seguiu|invadi|entrou n|fingi|baixou|comprou|\bgrupo\b|quem está por trás/i, `${id}: ${f}`);
  }
  for (const C of [S, N]) assert.ok(Object.values(C.casos).some(c => c.diligencia) && Object.values(C.casos).some(c => !c.diligencia), 'a diligência aparece só quando o caso pede');
});
test('a pergunta do perigo: só um não claro segue adiante, e a dúvida nunca vira não', () => {
  for (const f of ['sim', 'Sim!', 's', 'SIM', 'estou', 'Estou.', 'tô', 'tô sim', 'eu estou', 'acho que sim', 'não sei, acho que sim', 'sim, não sei o que fazer', 'claro', 'socorro', 'me ajuda', 'Não, estou em perigo', 'estou com medo', 'siiim', '190', '🆘', 'polícia', 'ele me trancou', 'estou presa', 'ele voltou', 'não, mas ele está vindo', 'quebraram a porta', S.ia.perigo]) assert.equal(emPerigo(f), 'perigo', f);
  for (const f of ['não', 'Não.', 'nao', 'n', 'não, obrigada', 'não estou', 'não estou em perigo agora', S.ia.semPerigo]) assert.equal(emPerigo(f), 'nao', f);
  for (const f of ['não sei', 'talvez', 'ainda não', 'agora não', 'não...', 'não quero contar', 'não posso falar', 'não consigo sair', 'mais ou menos', 'o quê?', '...', '']) assert.equal(emPerigo(f), null, `"${f}" ficou sem dúvida`);
});
test('as outras perguntas: o sim dito vale pelo botão, e "continua" nunca fecha o caso', () => {
  for (const f of ['acabou', 'sim', 'sim, acabou']) assert.equal(respostaDe(f, ['sim', 'nao']), 'sim', f); for (const f of ['ainda não', 'não']) assert.equal(respostaDe(f, ['sim', 'nao']), 'nao', f);
  for (const f of ['continua', 'continua acontecendo', 'sim, continua', 'continuem']) assert.equal(respostaDe(f, ['sim', 'nao']), null, f);
  for (const f of ['continua', 'pode continuar', 'sim']) assert.equal(respostaDe(f, ['continuar']), 'continuar', f); assert.equal(respostaDe('pode continuar', ['pode', 'ler', 'nao']), 'pode'); assert.equal(respostaDe('agora não', ['pode', 'ler', 'nao']), 'nao');
});
test('"Acabou?": seguir em frente, em qualquer língua, não fecha o caso', async () => {
  for (const f of ['vamos', 'sim, vamos', 'seguimos', 'дальше', 'los', 'twende']) assert.notEqual(respostaDe(f, ['sim', 'nao'], true), 'sim', f); assert.equal(respostaDe('sim, acabou', ['sim', 'nao'], true), 'sim');
});
test('todo toque tem o seu caso; perseguição não tem simulação, porque leva ao contato', () => {
  assert.deepEqual(Object.keys(S.toques).filter(i => i !== 'sistema-parado').sort(), Object.keys(S.casos).sort()); assert.deepEqual(SITUACOES.map(s => s.id).filter(i => i !== 'perseguicao').sort(), Object.keys(S.toques).sort());
});
test('a simulação anda, pausa, continua, adianta e para na hora', async () => {
  const vistos = [], passos = [{ t: 'ia', texto: 'a' }, { t: 'ia', texto: 'b' }, { t: 'ia', texto: 'c' }]; assert.equal(await andar({ passos, ritmo: 0, aoPasso: p => { vistos.push(p.texto); } }).pronto, true); assert.deepEqual(vistos, ['a', 'b', 'c']);
  const l = []; const s = andar({ passos, aoPasso: p => { l.push(p.texto); } }); await new Promise(r => setTimeout(r, 5)); s.pausar(); await new Promise(r => setTimeout(r, 30)); assert.deepEqual(l, ['a'], 'pausada não anda'); s.adiantar(); await new Promise(r => setTimeout(r, 10)); assert.deepEqual(l, ['a']);
  s.continuar(); await new Promise(r => setTimeout(r, 10)); assert.deepEqual(l, ['a', 'b']); s.adiantar(); await new Promise(r => setTimeout(r, 10)); assert.deepEqual(l, ['a', 'b', 'c']); s.parar(); assert.equal(await s.pronto, false);
  const t = andar({ passos, aoPasso: () => {} }); t.pausar(); t.parar(); assert.equal(await t.pronto, false, 'parar solta até quem estava em pausa'); assert.ok(leitura('') >= 1100 && leitura('x'.repeat(999)) <= 6500);
});
test('as frases: curtas, sem travessão, sem promessa e sem culpa', () => {
  for (const f of [...falas(S), ...falas(N), ...falas(G)]) { assert.doesNotMatch(f, /[—–]/, f); assert.doesNotMatch(f, /\b(é seguro|vamos recuperar|garant\w+|com certeza|você devia|por que você)\b/i, f); for (const p of f.split(/[.!?:] /)) assert.ok(p.split(/\s+/).length <= 20, `frase comprida: ${p}`); }
  assert.equal(S.selo, 'Simulação'); assert.equal(S.real, 'É de verdade e é agora'); assert.equal(S.guia.frase, 'Ainda não estamos prontos para atender. Enquanto isso, é isto que podemos fazer por você.');
  for (const [id, c] of [...Object.entries(VOCE), ...Object.entries(NEGOCIO)]) assert.ok(!/whats|insta|face|google|itau|bradesco/i.test(JSON.stringify(c)), `${id}: marca de verdade num caso inventado`);
});
test('o que a página diz é o que ela faz: nada sai do aparelho', async () => {
  const pagina = await ler('index.html'), codigo = (await Promise.all(['janela.js', 'delegacia.js', 'gravar.js', 'cena.js', 'cena-negocio.js', 'simulacao.js'].map(ler))).join('\n');
  assert.match(pagina, /connect-src 'none'/); assert.match(pagina, /form-action 'none'/); assert.doesNotMatch(codigo, /\bfetch\(|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage|indexedDB/);
  // The live voice only goes through the browser's company after the yes, and the line under the field changes with it
  assert.match(S.janela.aoVivo.fora, /passa pela empresa/); assert.match(S.janela.aoVivo.nota, /passa pela empresa/); const casa = await ler('delegacia.js'); assert.match(casa, /async function vivo\(liga, licenca = false, trocou = false\)/); assert.equal(casa.match(/vivo\(true, true\)/g).length, 1, 'a licença só vem do sim'); assert.match(casa, /jan\.nota\(nosso \? ouvir\.nota : licenca && S\.janela\.aoVivo\.nota\)/);
});
test('o exemplo tocado pula a leitura de perigo, mas o que a pessoa escreve nunca', async () => {
  const casa = (await ler('delegacia.js')).replace(/\/\*[\s\S]*?\*\/|(?<!:)\/\/.*/g, ''), recebeu = casa.slice(casa.indexOf('async function recebeu'), casa.indexOf('const parece =')); assert.equal((recebeu.match(/\bler\(texto\)/g) ?? []).length, 1, 'a leitura de perigo saiu do código'); assert.ok(recebeu.indexOf('ler(texto)') < recebeu.indexOf('jan.pessoa('), 'o perigo é lido antes de tudo'); assert.equal((casa.match(/\bler\(texto\)/g) ?? []).length, 1);
  for (const c of [...Object.values(VOCE), ...Object.values(NEGOCIO)].filter(c => !c.antes)) assert.deepEqual(lerRiscos(c.exemplo).riscos, [], `${c.exemplo} parece perigo: se alguém escrever isto, vai ao contato, e o exemplo não mostraria a mesma coisa`);
});
test('a onda do áudio e o relógio', () => { assert.equal(resumir([]).length, 36); assert.equal(resumir(Array(500).fill(.5)).length, 36); assert.equal(Math.max(...resumir([0, .9, 0])), .9); assert.equal(relogio(0), '0:00'); assert.equal(relogio(75.4), '1:15'); });

test('casos graves: cada um tem a virada, a ajuda vem depois de uma resposta, e a frase escrita leva ao mesmo caso', () => {
  for (const [lado, faz] of [['voce', roteiro], ['negocio', roteiroNegocio]]) {
    const { toques, casos, le } = G[lado]; assert.deepEqual(Object.keys(toques).sort(), Object.keys(casos).sort()); for (const [id] of le) assert.ok(casos[id], id); for (const id of Object.keys(casos)) assert.ok(!(lado === 'voce' ? S : N).casos[id], `${id}: dois casos com o mesmo nome`);
    for (const [id, c] of Object.entries(casos)) {
      const l = faz(id), v = l.findIndex(p => p.t === 'virada'); assert.equal(l.filter(p => p.t === 'virada').length, 1, id); assert.equal(l[v - 1].t, 'resposta', id); assert.equal(l[v].texto, c.virada); assert.ok(v < l.findIndex(p => ['acabou', 'devolver'].includes(p.qual)), id);
      if (!c.antes) for (const f of [c.exemplo, toques[id]]) assert.equal(graveDe(f, lado), id, f);
    }
  }
  for (const c of [...Object.values(S.casos), ...Object.values(N.casos)]) assert.equal(graveDe(c.exemplo), null, c.exemplo);
});
test('casos graves: onde o perigo pode ser real, os telefones vêm antes da história', async () => {
  assert.deepEqual(Object.entries(G.voce.casos).filter(([, c]) => c.antes).map(([id, c]) => [id, c.antes]).sort(), [['celular-espiao', 'mulher'], ['crianca-desafio', 'crianca'], ['endereco-exposto', 'perigo'], ['imagem-intima', 'intima'], ['mulher-odio', 'mulher']]);
  const casa = await ler('delegacia.js'), abrir = casa.slice(casa.indexOf('function abrir('), casa.indexOf('/** O negócio parou')); assert.ok(abrir.indexOf('contatos(antes)') < abrir.indexOf(': comecar(id, null'), 'os telefones entram antes de a história começar'); assert.match(abrir, /perigo: true/, 'resposta sem um não claro leva aos telefones');
  assert.doesNotMatch(casa, /comecar\((id|g), GRAVES/); assert.match(await ler('app.js'), /crianca: \{ policia, escuta, crianca, ambulancia \}/);
});
test('o caso da criança: nenhum nome, método, lugar ou cena, e ninguém sozinho', () => {
  const c = G.voce.casos['crianca-desafio'], tudo = falas(c).join(' '); assert.doesNotMatch(tudo, /suic|morr|morte|matar|vida\b|cort|sangu|machuc|feri|mutil|quarto|banheiro|remedio|discord|telegram|desafio/i); assert.match(tudo, /[Gg]ente treinada/); assert.match(c.entende, /não fez nada de errado/); assert.match(c.entende, /sem castigo/); assert.match(c.pericia, /Nenhuma imagem/); assert.match(c.fim, /segue com/);
});

test('o encaixe do NeoCOP: um lugar só, e o que se diz em voz alta passa pela mesma leitura de perigo', async () => {
  const casa = await ler('delegacia.js'), vivo = casa.slice(casa.indexOf('async function vivo'), casa.indexOf('\n  return {')); assert.match(vivo, /\(neocop\?\.criarVoz \?\? criarVoz\)/); assert.match(vivo, /aoOuvir: t => \{[^}]*\{[^}]*\} recebeu\(\{ texto: t/, 'a voz entra por recebeu, que lê o perigo antes de tudo');
  const { ENDERECO } = await import('../atendente/endereco.js'), { NEOCOP, vestirNeocop } = await import('./neocop.js'); if (!ENDERECO) assert.equal(NEOCOP, null, 'ele só aparece com a IA ligada'); assert.equal(await vestirNeocop(''), null);
  const folhas = [], n = await vestirNeocop('https://exemplo.invalid', { createElement: () => ({}), head: { append: f => folhas.push(f.href) } }); assert.ok(typeof n.rosto === 'function' && typeof n.criarVoz === 'function'); assert.match(folhas[0], /design\/pecas\/neocop\.css$/); assert.match(await ler('index.html'), /img-src 'self'/, 'a imagem do rosto é do nosso site');
});

test('Privacidade: os telefones e o caminho da criança não enviam nada, e só a IA, depois do sim, fala com um servidor', async () => {
  const deCasa = (await fs.readdir(new URL('.', import.meta.url))).filter(f => /\.js$/.test(f) && !/\.(test|[a-z]{2})\.js$/.test(f)); assert.ok(deCasa.includes('caminho.js') && deCasa.includes('cartoes.js') && deCasa.includes('ia.js'));
  const falam = []; for (const f of deCasa) if (/\bfetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|new Image\b/.test(await ler(f))) falam.push(f); assert.deepEqual(falam, ['ia.js', 'ouvir.js']); assert.match(await ler('app.js'), /ENDERECO && CHAVES\.OUVIDO === true \?/, 'o ouvido só existe com a chave ligada');
  for (const f of ['caminho.js', 'roteiro.js', 'cartoes.js', 'acionar.js']) assert.doesNotMatch(await ler(f), /ia\.js|atendente\/conversa/, f); assert.doesNotMatch(await ler('index.html'), /data-conta|contar\.js/, 'a Delegacia não entra na contagem');
});
test('quem somos fica no pé da primeira tela, uma frase só nas 14 línguas, e nunca na tela dos telefones', async () => {
  const app = await ler('app.js'), css = await ler('delegacia.css'), agora = app.slice(app.indexOf('  agora() {'), app.indexOf('\n  },', app.indexOf('  agora() {'))); assert.ok(agora.length > 300); assert.doesNotMatch(agora, /comunidade|quemSomos/, 'quem está em perigo liga para a polícia, e não para nós');
  assert.match(css, /\.jn:has\(\.jn-pessoa, \.jn-canais\) \.jn-quem > span \{ display: none; \}/); assert.match(app, /quemSomos: \[h\('span', T\.comunidade[^\]]*\]\/\)\[0\]\), ' ', selo\]/, 'a etiqueta da IA fica na linha embaixo do campo, também durante a conversa'); const corte = new RegExp(app.match(/T\.comunidade\.match\(\/(.+?)\/\)\[0\]/)[1]);
  for (const l of ['pt', 'en', 'es', 'fr', 'de', 'ru', 'zh', 'ja', 'hi', 'bn', 'ur', 'ar', 'id', 'sw']) { const { T } = await import(`./textos.${l}.js`), [frase] = T.comunidade.match(corte); assert.ok(frase.length < 60 && frase.length < T.comunidade.length && !frase.includes('OpenPOL'), `${l}: ${frase}`); const { T: P } = await import(`../ponte/textos.${l}.js`); assert.ok(P.inicio.apoio, `${l}: o apoio do Gabinete`); }
});
