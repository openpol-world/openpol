// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import test from 'node:test'; import assert from 'node:assert/strict';
import { Nucleo } from '../nucleo/nucleo.js';
import fs from 'node:fs'; import { gzipSync } from 'node:zlib'; import { MODULOS, PAISES, FEITOS_A_MAO, MUNDO, crime, pais, portasPara, portaDe, chegar, juntar, faltam, discavel, contatosDe, semAmbulancia } from './indice.js'; import { montar, escrito } from './lotes/juntar.mjs'; import conferidos from './paises/conferidos.js'; import { PAISES_NA_LISTA } from './quantos.js'; import { validar, situacao } from './validar.js';
import { PAPEIS } from './papeis.js'; import { palpite, onde, mudar, nomes, lugar, duvida } from './onde.js'; import DIVIDIDOS from './divididos.js';
import modeloCrime from './modelo/crime.js'; import modeloPais from './modelo/pais.js';
const HOJE = { hoje: new Date().toISOString().slice(0, 10) };
const mexe = (m, f) => { const c = structuredClone(m); f(c); return validar(c, HOJE); };

test('todo módulo da casa e os dois modelos passam no conferente', () => { for (const m of [...MODULOS, modeloCrime, modeloPais]) assert.deepEqual(validar(m, HOJE).erros, [], m.id); });
test('todo módulo encaixa no núcleo', () => { const n = new Nucleo(); MODULOS.forEach(m => n.usar(m)); assert.equal(n.modulos.size, MODULOS.length); });
test('todo crime tem ao menos uma porta conferida no Brasil', () => { for (const m of MODULOS.filter(m => m.tipo === 'crime')) assert.ok(portasPara('br', m.id)[0]?.conferido, m.id); });
test('o que ninguém leu aparece como a conferir, e nunca antes do que foi lido', () => {
  const p = portasPara('br', 'conta-tomada'), i = p.findIndex(x => !x.conferido);
  assert.ok(i > 0); assert.ok(p.slice(i).every(x => !x.conferido)); assert.equal(situacao(p[i]).texto, 'A conferir'); assert.match(situacao(p[0]).texto, /^Conferido em \d\d\/\d\d\/2026$/);
});
test('dado oficial sem fonte, sem https ou com data inventada é recusado', () => {
  const br = pais('br');
  assert.equal(mexe(br, m => { delete m.portas[0].fonte; }).vale, false);
  assert.equal(mexe(br, m => { m.portas[0].fonte = 'http://exemplo.invalid'; }).vale, false);
  assert.equal(mexe(br, m => { m.portas[0].conferido = '2026-02-31'; }).vale, false);
  assert.equal(mexe(br, m => { m.portas[0].conferido = '2027-01-01'; }).vale, false);
});
test('fonte velha pede nova leitura', () => { assert.ok(mexe(pais('br'), m => { m.portas[0].conferido = '2026-01-10'; }).avisos.some(a => /seis meses/.test(a.oque))); });
test('módulo que ataca, expõe, junta multidão ou pede senha é recusado', () => {
  for (const t of ['Peça para alguém derrubar o site dele.', 'Descubra quem é o dono da conta.', 'Façam denúncia: todos denunciem juntos, denunciem em massa.', 'Informe sua senha para começar.'])
    assert.equal(mexe(crime('conta-tomada'), m => { m.primeirosPassos[0].texto = t; }).vale, false, t);
});
test('gancho com nome de pessoa não existe', () => { assert.equal(mexe(crime('conta-tomada'), m => { m.ganchos.push({ tipo: 'nome', oque: 'A pessoa reaparece.' }); }).vale, false); });
test('abuso infantil só tem o caminho oficial, e em nenhum país se pede a imagem', () => {
  assert.equal(crime('abuso-infantil'), null); assert.ok(portasPara('br', 'abuso-infantil').every(p => p.contato === 'Ligue 100'));
  for (const m of [...PAISES, MUNDO]) { const p = chegar(m.id, 'abuso'); assert.match(p.como, /Não abra, não salve e não envie/, m.id); assert.match(p.en.como, /Do not open, save or send/, m.id); }
});
test('objeto vazio ou estranho não derruba o conferente', () => { for (const m of [null, 7, {}, { tipo: 'arma' }]) assert.equal(validar(m).vale, false); });
test('a lista de contatos é uma só: cada um tem nome curto próprio, situação e jeito de chegar', () => {
  for (const m of [...PAISES, MUNDO]) for (const lingua of ['pt', 'en']) { const l = contatosDe(m.id, lingua); assert.equal(new Set(l.map(p => p.id)).size, l.length); for (const p of l) for (const k of ['id', 'para', 'nome', 'contato', 'nota', 'fonte']) assert.ok(p[k], `${m.id} ${p.id} ${lingua}: ${k}`); }
  for (const [id, numero] of [['policia', '190'], ['ambulancia', '192'], ['escuta', '188'], ['mulher', '180'], ['crianca', '100'], ['direitos', '100']]) { const p = portaDe('br', id); assert.equal(p.numero, numero); assert.ok(p.conferido, id); }
  assert.match(portaDe('br', 'golpe').prazo, /80 dias/); assert.equal(portaDe('br', 'nao-existe'), null); assert.equal(chegar('br', 'nao-existe'), null); assert.equal(chegar('zz', 'policia'), null); assert.deepEqual(contatosDe('zz'), []); assert.deepEqual(portasPara('zz', 'crise'), []);
});
test('em todo país, quem está em perigo ou em crise tem para onde ligar ou o que abrir, lido na fonte', () => {
  for (const m of [...PAISES, MUNDO]) for (const id of ['policia', 'escuta', 'mulher', 'crianca', 'abuso', 'stopncii', 'takeitdown', 'whatsapp', 'resgate']) { const p = chegar(m.id, id); assert.ok(p?.conferido && (p.numero || p.link), `${m.id}: ${id}`); }
  for (const m of PAISES) { assert.ok(chegar(m.id, 'policia').numero, m.id); for (const p of m.portas) if (p.numero) assert.match(discavel(p.numero), /^([+*]|%23)?\d{2,15}(%23)?$/, `${m.id} ${p.id}`); }
  for (const m of FEITOS_A_MAO) assert.ok(portaDe(m.id, 'escuta').numero && chegar(m.id, 'ambulancia').numero, m.id);
});
test('o inglês acompanha o português: todo prazo e todo caminho tem os dois', () => { for (const m of [...PAISES, MUNDO]) for (const p of m.portas) { assert.equal(!!p.prazo, !!p.en.prazo, `${m.id} ${p.id}`); assert.doesNotMatch([p.en.como, p.en.prazo, p.en.quando, p.en.contato].join(' '), /[ãõçêôâ]|\b(ligue|você|não|para)\b/i, `${m.id} ${p.id}`); } });
test('o que falta em cada país é dito, e nada essencial falta no Brasil e na Espanha', () => {
  for (const id of ['br', 'es']) assert.deepEqual(faltam(id), []); assert.deepEqual(faltam('fr'), ['boletim']); assert.ok(!faltam('pt').includes('ambulancia'), 'o 112 também manda a ambulância');
  for (const m of PAISES) for (const id of faltam(m.id)) assert.equal(PAPEIS[id].falta.length, 2, id);
});
test('um número que serve para dois assuntos aparece uma vez, com os dois', () => {
  const l = juntar('pt', ['policia', 'ambulancia', 'escuta']); assert.deepEqual(l.map(c => [c.numero, c.assuntos.length]), [['112', 2], ['1411', 1]]); assert.equal(juntar('br', ['policia', 'ambulancia']).length, 2);
  assert.equal(juntar('us', ['policia'], 'en')[0].nome, 'Emergency'); assert.equal(juntar('mundo', ['policia'])[0].assuntos[0], 'Perigo agora, só na União Europeia'); assert.deepEqual(juntar('us', ['boletim', 'celular']), []);
});
test('fuso de um país só acerta o país; fuso dividido, só com a região da língua', () => {
  for (const m of PAISES) { const l = new Intl.Locale(`und-${m.id}`), z = l.getTimeZones?.() ?? l.timeZones; assert.ok(z.length); for (const f of z) { assert.equal(palpite(f, [`und-${m.id}`]), m.id, f); assert.equal(palpite(f, []), DIVIDIDOS[f] ? 'mundo' : m.id, f); assert.equal(palpite(f, ['en-ZZ']), DIVIDIDOS[f] ? 'mundo' : m.id, f); } }
  const todos = PAISES.flatMap(m => m.fusos); assert.equal(new Set(todos).size, todos.length, 'um fuso em dois países'); for (const f of ['Asia/Taipei', 'Asia/Hong_Kong', 'UTC', 'x']) assert.equal(palpite(f, ['pt-BR']), 'mundo', f);
  mudar('fr'); assert.equal(onde(), 'fr'); mudar('zz'); assert.equal(onde(), 'fr', 'país que não existe não muda nada');
  for (const [s, fim] of [['pt', 'Outro país'], ['en', 'Another country']]) { const l = nomes(s); assert.equal(l.length, PAISES.length + 1); assert.equal(l.at(-1)[1], fim); assert.ok(l.every(([id, n]) => n.length > 2 && n.toLowerCase() !== id)); }
});
test('dois contatos com o mesmo id são recusados', () => { assert.equal(mexe(pais('br'), m => { m.portas[1].id = m.portas[0].id; }).vale, false); });

test('a ambulância nunca é a polícia, nem um número de outro lugar: ou é dela, ou é o número único, ou a tela diz que falta', () => {
  for (const m of PAISES) { const p = chegar(m.id, 'ambulancia'), propria = m.portas.find(x => x.id === 'ambulancia') ?? m.portas.find(x => x.id === 'unico') ?? null; assert.equal(p, propria, m.id); assert.equal(semAmbulancia(m.id, ['policia', 'ambulancia']), !propria, m.id); assert.equal(faltam(m.id).includes('ambulancia'), !propria, m.id); if (!propria) assert.ok(!juntar(m.id, ['policia', 'ambulancia']).some(c => c.ids.includes('ambulancia')), m.id); }
  assert.equal(chegar('cn', 'ambulancia').numero, '120'); assert.equal(chegar('cn', 'policia').numero, '110'); assert.equal(chegar('pe', 'ambulancia').numero, '106'); assert.equal(semAmbulancia('mundo', ['ambulancia']), false);
  for (const id of ['pt', 'es', 'us', 'gb', 'mx', 'ar', 'in']) { assert.equal(portaDe(id, 'policia'), null, id); assert.ok(portaDe(id, 'unico'), id); }
});
test('número com * ou # chega inteiro ao aparelho', () => { assert.equal(discavel('*4141'), '*4141'); assert.equal(discavel('*123#'), '*123%23'); assert.equal(discavel('+55 (11) 4004-0000'), '+551140040000'); assert.ok(mexe(pais('br'), m => { m.portas[0].numero = '*4141'; }).vale); assert.equal(mexe(pais('br'), m => { m.portas[0].numero = 'ligue 190'; }).vale, false); });
test('o limite do número anda com ele, também quando dois assuntos viram um cartão', () => {
  assert.deepEqual(juntar('co', ['policia', 'ambulancia']).map(c => [c.numero, c.alcance]), [['123', 'Para ambulância, só conferimos em Bogotá']]); assert.match(juntar('ng', ['policia'], 'en')[0].alcance, /Not every state/); assert.equal(juntar('za', ['unico'])[0].alcance, 'Só funciona de celular');
  assert.deepEqual(juntar('ru', ['policia', 'ambulancia', 'unico']).map(c => c.numero), ['102', '103', '112']); assert.deepEqual(juntar('pt', ['policia', 'ambulancia', 'unico']).map(c => c.ids), [['policia', 'ambulancia']]); assert.deepEqual(juntar('br', ['unico']), []);
  for (const m of PAISES) for (const p of m.portas) { assert.equal(!!p.alcance, !!p.en.alcance, `${m.id} ${p.id}`); assert.doesNotMatch(p.en.alcance ?? '', /[ãõçêôâ]|\b(só|não|para)\b/i); }
});
test('da pesquisa só entra o que foi conferido por texto, e o que ninguém leu para tudo', () => {
  const porta = (id, numero, mais) => ({ id, nome: id, en: { nome: id }, numero, achado: null, situacao: 'conferido por texto', alcance: null, nota: null, fonte: 'https://exemplo.invalid/', conferido: '2026-12-24', ...mais }), pesquisa = portas => ({ paises: [{ id: 'zz', nome: 'Exemplo', idiomas: ['pt'], fusos: ['X/Y'], portas }] }), so = (...portas) => montar(pesquisa(portas), []);
  assert.deepEqual(so(porta('policia', '110'), porta('ambulancia', null, { achado: '999', situacao: 'a confirmar' })).paises[0].portas.map(p => p.id), ['policia']); assert.doesNotMatch(JSON.stringify(so(porta('policia', '110'), porta('ambulancia', '999', { situacao: 'a confirmar', achado: '999' })).paises), /999|achado/);
  assert.equal(so(porta('crianca', '116')).paises.length, 0); assert.equal(so(porta('crianca', '116')).fora.length, 1); assert.equal(so(porta('policia', '110', { alcance: 'Só na capital' })).faltaLer.length, 1); assert.equal(montar(pesquisa([porta('policia', '110')]), ['zz']).paises.length, 0);
  assert.deepEqual(so(porta('policia', '9'), porta('ambulancia', '9'), porta('unico', '9')).paises[0].portas.map(p => p.id), ['unico']); assert.deepEqual(so(porta('policia', '191'), porta('ambulancia', '1669'), porta('unico', '191')).paises[0].portas.map(p => p.id), ['policia', 'ambulancia']); assert.deepEqual(so(porta('policia', '102'), porta('unico', '112')).paises[0].portas.map(p => p.id), ['policia', 'unico']);
  assert.equal(PAISES_NA_LISTA, PAISES.length); assert.doesNotMatch(fs.readFileSync(new URL('paises/conferidos.js', import.meta.url), 'utf8'), /achado|a confirmar/); for (const m of conferidos) assert.ok(!FEITOS_A_MAO.some(x => x.id === m.id), m.id); assert.match(escrito(conferidos, 'x'), /^\/\/ Feito por/);
});
test('a página que já foi lida e hoje não abriu não tira o número; número que mudou, tira', () => {
  const porta = (id, numero, mais) => ({ id, nome: id, en: { nome: id }, numero, achado: null, situacao: 'conferido por texto', alcance: null, nota: null, fonte: 'https://exemplo.invalid/', conferido: '2026-12-23', ...mais }), pais = (...portas) => ({ paises: [{ id: 'zz', nome: 'Z', idiomas: ['en'], fusos: ['Etc/UTC'], portas }] });
  const antes = montar(pais(porta('policia', '110')), []).paises, caiu = (achado, nota) => montar(pais(porta('policia', null, { achado, nota, situacao: 'a confirmar' })), [], antes).paises;
  assert.deepEqual(caiu('110', 'fonte: não abriu (TIMEOUT)'), antes); assert.equal(caiu('111', 'fonte: não abriu (TIMEOUT)').length, 0); assert.equal(caiu('110', 'as fontes divergem').length, 0);
});
test('número com dúvida leva a dúvida ao lado, e número só da polícia não vira ambulância', () => {
  assert.match(portaDe('bi', 'policia').alcance, /não coincidem/); assert.match(portaDe('bi', 'policia').en.alcance, /do not agree/); assert.match(portaDe('ua', 'unico').alcance, /celular.*102.*103/); assert.match(portaDe('id', 'unico').alcance, /parte das cidades/); assert.match(portaDe('do', 'unico').alcance, /todo o país/);
  for (const p of PAISES.filter(m => semAmbulancia(m.id, ['ambulancia'])).map(m => m.id)) { assert.ok(portaDe(p, 'policia') && !portaDe(p, 'unico'), p); assert.equal(chegar(p, 'ambulancia'), null, p); assert.equal(semAmbulancia(p, ['policia']), false, p); } assert.ok(portaDe('cn', 'policia') && portaDe('cn', 'ambulancia'), 'a China continua');
});
test('no Windows, cada país sai certo com a sua língua, e nunca pelo fuso sozinho', () => {
  const caso = { it: ['Europe/Berlin', ['it-IT', 'it', 'en-US', 'en']], ch: ['Europe/Berlin', ['de-CH', 'de', 'en-US']], se: ['Europe/Berlin', ['sv-SE', 'sv', 'en-US']], pt: ['Europe/London', ['pt-PT', 'pt', 'en']], ao: ['Africa/Lagos', ['pt-AO', 'pt']], la: ['Asia/Bangkok', ['lo-LA', 'lo']] };
  for (const [id, [fuso, linguas]] of Object.entries(caso)) {
    const l = lugar(fuso, linguas); assert.deepEqual([l.certo, l.sigla], [true, id.toUpperCase()], id); assert.equal(palpite(fuso, linguas), pais(id) ? id : 'mundo', id);
    for (const outras of [[], ['en-US', 'en'], linguas.filter(x => !x.includes('-')), ['x', '', 'es-419']]) { const d = lugar(fuso, outras); assert.equal(d.certo, false, `${id} ${outras}`); assert.equal(palpite(fuso, outras), 'mundo', id); assert.ok(d.provaveis.length > 0, id); }
  }
});
test('na dúvida, os prováveis vêm na ordem dos dois sinais, e a língua de fora do fuso não decide', () => {
  const doFuso = DIVIDIDOS['Europe/Berlin'].toLowerCase().split(' ').filter(id => id !== 'it' && pais(id)); assert.deepEqual(lugar('Europe/Berlin', ['it', 'en-US']).provaveis, ['it', ...doFuso, 'us']); assert.equal(lugar('Africa/Lagos', ['pt-PT', 'pt']).certo, false, 'Angola com o navegador em português de Portugal');
  assert.equal(lugar('America/New_York', ['fr-CA', 'fr', 'en-US']).certo, false, 'dois países do mesmo fuso'); assert.equal(lugar('Europe/Berlin', ['en-US', 'de-DE']).certo, false, 'a primeira língua aponta para fora');
  assert.deepEqual(lugar('UTC', ['pt-BR']).provaveis, ['br']); assert.equal(lugar('America/Sao_Paulo', ['en-US']).sigla, 'BR'); assert.deepEqual(lugar('Asia/Taipei', ['zh-TW']), { certo: true, sigla: null, provaveis: [] });
  const l = nomes('pt', ['it', 'de']); assert.deepEqual(l.slice(0, 2).map(x => x[0]), ['it', 'de']); assert.equal(l.at(-1)[0], 'mundo'); assert.equal(new Set(l.map(x => x[0])).size, PAISES.length + 1);
});
test('a lista dos fusos divididos vem da tabela oficial, e nada é pedido à rede', () => {
  for (const [f, g] of Object.entries(DIVIDIDOS)) { assert.match(g, /^[A-Z]{2}( [A-Z]{2})+$/, f); for (const m of PAISES) if (m.fusos.includes(f)) assert.ok(g.split(' ').includes(m.id.toUpperCase()), `${f} ${m.id}`); }
  const s = fs.readFileSync(new URL('onde.js', import.meta.url), 'utf8'); assert.doesNotMatch(s, /fetch|geolocation|XMLHttp|sendBeacon|https?:/); assert.equal(duvida(), false, 'quem já escolheu não ouve a pergunta de novo');
});
// All countries ship with the page on purpose: loading only one would make the phone number depend on a second request, which may fail.
test('a lista inteira de telefones cabe em 30 KB na rede', () => { const kb = gzipSync(fs.readFileSync(new URL('paises/conferidos.js', import.meta.url))).length / 1024; assert.ok(kb < 30, `${kb.toFixed(1)} KB: hora de separar por país`); });
test('os três cuidados da Revisão, na lista de verdade: número único, * e #, e ambulância que nunca vira polícia', () => {
  const vida = portaDe('uy', 'escuta'); assert.equal(vida.numero, '*0767'); assert.equal(discavel(vida.numero), '*0767', 'sem o * seria outro número'); for (const p of PAISES) for (const x of p.portas) if (x.numero) assert.equal(discavel(x.numero).replace('%23', '#'), x.numero.replace(/[^\d+*#]/g, ''), `${p.id} ${x.id}`);
  assert.equal(chegar('uy', 'policia').numero, '911'); assert.equal(chegar('uy', 'ambulancia'), null); assert.equal(semAmbulancia('uy', ['ambulancia']), true); assert.ok(faltam('uy').includes('ambulancia'));
  for (const p of PAISES) { const unico = portaDe(p.id, 'unico'), amb = chegar(p.id, 'ambulancia'); if (unico) { assert.ok(!faltam(p.id).includes('policia') && !faltam(p.id).includes('ambulancia'), p.id); assert.equal(chegar(p.id, 'policia'), portaDe(p.id, 'policia') ?? unico, p.id); } assert.ok(amb === null || ['ambulancia', 'unico'].includes(amb.id), p.id); assert.equal(amb === null, semAmbulancia(p.id, ['ambulancia']), p.id); }
});
