// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// node --test porta/agir.test.js : the rules of both pieces, without opening a browser.
import { test } from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { passosDe, perto, contatosDe, OQUE, AUTOR } from './roteiro.js';
import { PLANO, SITUACOES, destinos, cuidado, entender, aproveitar, faltam, perguntasDe, comecaLigado } from './pedidos.js';
import { PLATAFORMAS, PARTICIPAM, TAKE_IT_DOWN, paginaDe } from './plataformas.js';
import Cpt from './caminho.pt.js'; import Cen from './caminho.en.js'; import Apt from './acionar.pt.js'; import Aen from './acionar.en.js';
const LINGUAS = { pt: [Cpt, Apt], en: [Cen, Aen] }, forma = x => typeof x === 'function' ? 'f' : Array.isArray(x) ? x.map(forma) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, forma(v)])) : typeof x;
const frases = x => typeof x === 'string' ? [x] : Array.isArray(x) ? x.flatMap(frases) : x && typeof x === 'object' ? Object.values(x).flatMap(frases) : [];
const todos = function* () { for (const quem of ['eu', 'ajudo']) for (const oque of OQUE) for (const autor of AUTOR) for (const contou of [true, false]) yield { quem, oque, autor, contou }; };
const caso = { quem: 'eu', imagem: true, onde: 'Instagram', usuario: '@exemplo', quando: '20 de dezembro', pediu: 'dinheiro', pagou: 'não', valor: '', hoje: '24/12/2026' };

test('a demonstração vem depois dos pedidos que já funcionam', () => { const s = fs.readFileSync(new URL('acionar.js', import.meta.url), 'utf8'); assert.ok(s.indexOf("'div.ag-pedidos'") > 0 && s.indexOf("'div.ag-pedidos'") < s.indexOf('S.casa.chamada')); assert.equal(s.split('casa)').length, 2, 'uma porta só para a demonstração'); });
test('as duas línguas têm a mesma forma', () => { assert.deepEqual(forma(Cen), forma(Cpt)); assert.deepEqual(forma(Aen), forma(Apt)); });
test('todo passo de todo caminho tem texto nas duas línguas, e todo texto é usado', () => {
  const usados = { eu: new Set(), ajudo: new Set() };
  for (const r of todos()) for (const p of passosDe(r)) { usados[r.quem].add(p); if (p === 'perguntas') continue; for (const [C] of Object.values(LINGUAS)) assert.ok(C.passos[r.quem][p]?.titulo, `${r.quem} ${p}`); }
  for (const q of ['eu', 'ajudo']) assert.deepEqual(Object.keys(Cpt.passos[q]).filter(p => !usados[q].has(p)), []);
});
test('todo caminho começa sem culpa, passa por gente e chega ao fim', () => { for (const r of todos()) { const p = passosDe(r); assert.match(p[0], /^(culpa|ouvir)/); assert.match(p.at(-1), /^fim/); assert.ok(p.some(x => contatosDe(x, r.quem).includes('crianca')), JSON.stringify(r)); assert.equal(new Set(p).size, p.length); } });
test('com perigo de casa, nada manda à família, nem pede provas, nem manda denunciar ou bloquear', () => {
  for (const r of todos()) if (perto(r) || r.autor === 'casa') { const p = passosDe(r); for (const x of ['adulto', 'adultoFim', 'provas', 'plataforma', 'perguntas', 'policia', 'pare']) assert.ok(!p.includes(x), `${x} em ${JSON.stringify(r)}`); }
  for (const [C] of Object.values(LINGUAS)) for (const k of ['culpaPerto', 'perigo', 'silencio', 'linha', 'fimPerto']) assert.doesNotMatch(frases(C.passos.eu[k]).join(' '), /famíl|\bmãe\b|\bpai\b|family|\bmum\b|parents/i);
  assert.ok(passosDe({ quem: 'eu', oque: 'outra', autor: 'casa' }).includes('adultoFora')); assert.ok(passosDe({ quem: 'eu', oque: 'corpo', autor: 'naosei' }).includes('adultoFora'));
});
test('quem ainda não contou a um adulto recebe o convite outra vez no fim', () => { const r = { quem: 'eu', oque: 'imagem', autor: 'longe' }; assert.ok(passosDe({ ...r, contou: false }).includes('adultoFim')); assert.ok(!passosDe({ ...r, contou: true }).includes('adultoFim')); });
test('as provas vêm antes da denúncia e do bloqueio', () => { const p = passosDe({ quem: 'eu', oque: 'ameaca', autor: 'longe' }); assert.ok(p.indexOf('provas') < p.indexOf('plataforma') && p.indexOf('naoapague') < p.indexOf('plataforma')); assert.ok(!p.includes('codigo')); });
test('a regra do print está escrita para os dois, e o código avisa quem não tem a imagem', () => { for (const q of ['eu', 'ajudo']) { assert.match(Cpt.passos[q].provas.titulo, /tudo, menos a imagem íntima/); assert.match(Cen.passos[q].provas.titulo, /everything except the intimate image/); assert.match(Cpt.passos[q].provas.regra, /^Só a imagem íntima fica de fora/); } assert.match(Cpt.codigo.limites.join(' '), /não peça a ninguém para mandar/); });
test('imagem de quem agride é prova; a íntima nunca se copia, mesmo quando mostra quem agride', () => {
  for (const [C, A] of Object.values(LINGUAS)) { for (const q of ['eu', 'ajudo']) { const P = C.passos[q]; assert.equal(Object.keys(P.provas.lista).join(), 'conversa,perfil,pessoa,audio,numero,pagamento,lugar,bilhete'); assert.ok(!('intima' in P.provas.lista)); for (const t of [P.provas, P.silencio]) assert.match(frases(t).join(' '), /não copie|copy/i); for (const t of [P.provas, P.silencio]) assert.match(frases(t).join(' '), /não apague|don’t delete/i); }
    const t = C.relato.policia({ ...caso, provas: 'áudio', intima: true, ondeIntima: 'no celular' }); assert.match(t, /: áudio\./); assert.match(t, /: no celular\./); assert.doesNotMatch(C.relato.policia({ ...caso, imagem: false, provas: 'áudio' }), /íntima|intimate/); assert.equal(A.casa.provas.length, 3); assert.match(A.casa.provas[2], /nunca|never/); }
});
test('nenhuma tela tem lugar para arquivo ou imagem', () => { for (const f of ['caminho.js', 'acionar.js', 'toque.js']) assert.doesNotMatch(fs.readFileSync(new URL(`./${f}`, import.meta.url), 'utf8'), /type: 'file'|contenteditable|FileReader|fetch\(|sendBeacon|XMLHttp|localStorage|sessionStorage|\bpaste\b/); });
test('o relato sai certo com tudo e com nada', () => {
  for (const [C] of Object.values(LINGUAS)) for (const quem of ['eu', 'ajudo']) for (const imagem of [true, false]) for (const c of [caso, { hoje: '24/12/2026' }]) for (const k of ['policia', 'plataforma']) { const t = C.relato[k]({ ...c, quem, imagem }); assert.doesNotMatch(t, /undefined|null|false|\.\.|\n\n\n/, t); assert.equal(/imagem íntima|intimate image|imagem\./i.test(t), imagem, t); }
  assert.match(Cpt.relato.policia({ ...caso }), /Usuário ou número de quem ameaça: @exemplo\./);
});
test('nenhuma frase tem travessão, promessa, culpa ou obra já feita por nós', () => { for (const [l, par] of Object.entries(LINGUAS)) for (const f of frases(par)) { assert.doesNotMatch(f, /[—–]/, f); assert.doesNotMatch(f, /é seguro|vamos recuperar|já (acionamos|enviamos|avisamos)|garantimos|it is safe|we (sent|will recover|contacted)|guarantee|you should have|devia ter/i, `${l}: ${f}`); } });

test('entende valor, dia, aplicativo, perfil e link, e só aproveita o que a situação pergunta', () => {
  const hoje = new Date('2026-12-24T12:00:00Z'), e = t => entender(t, undefined, hoje);
  assert.deepEqual(e('Ontem paguei R$ 1.300,50 por Pix em um golpe no Instagram para @loja.falsa.'), { valor: 'R$ 1.300,50', meio: 'pix', plataforma: 'instagram', quando: '2026-12-23', perfil: '@loja.falsa' });
  assert.deepEqual(e('today I paid 300 dollars by card'), { valor: '300 dollars', meio: 'cartao', quando: '2026-12-24' });
  assert.deepEqual(e('meu e-mail é eu@casa.example, vi em https://site.example/a.'), { endereco: 'https://site.example/a' });
  assert.deepEqual(e(''), {}); assert.equal(e('perdi 2 horas').valor, undefined);
  assert.deepEqual(aproveitar('chantagem', e('ele quer R$ 500 e me chama no whats')), { plataforma: 'whatsapp' }); assert.deepEqual(aproveitar('perseguicao', e('ele viu meu insta ontem')), { quando: '2026-12-23' });
});
test('cada situação tem destino, perguntas e textos sem buraco', () => {
  assert.deepEqual(Object.keys(Apt.situacoes), SITUACOES);
  for (const s of SITUACOES) { for (const k of perguntasDe(s)) assert.ok(Apt.perguntas[k] && Apt.campos[k], k);
    for (const [, A] of Object.values(LINGUAS)) for (const c of [{ situacao: s, hoje: 'x' }, { situacao: s, hoje: 'x', valor: 'R$ 300', meioNome: 'Pix', med: true, quando: '23/12', recebeu: 'Fulana', plataformaNome: 'X', perfil: '@a', conta: 'eu', numero: '1', endereco: 'https://a.example', lugar: 'rua', nome: 'Exemplo', palavras: 'oi' }]) for (const d of destinos(c)) { const t = A.textos[d](c); assert.doesNotMatch(t, /undefined|null|false|\n\n\n/, `${s} ${d}: ${t}`); assert.ok(t.length < 1500); } }
});
test('as palavras da pessoa e o dado do banco só vão para quem precisa', () => { const c = { situacao: 'chantagem', palavras: 'SEGREDO', valor: 'R$ 9', recebeu: 'CONTA', hoje: 'x' }; for (const [, A] of Object.values(LINGUAS)) { assert.match(A.textos.policia(c), /SEGREDO/); for (const d of ['banco', 'plataforma', 'operadora']) assert.doesNotMatch(A.textos[d](c), /SEGREDO/); assert.doesNotMatch(A.textos.plataforma(c), /CONTA/); } });
test('quem pagou à chantagem tem o banco na frente', () => { assert.deepEqual(destinos({ situacao: 'chantagem', valor: 'R$ 9' }), ['banco', 'plataforma', 'policia']); assert.deepEqual(destinos({ situacao: 'chantagem' }), ['plataforma', 'policia']); });
test('com perigo por perto, nada começa ligado; e a pergunta existe onde precisa', () => { assert.ok(cuidado({ situacao: 'perseguicao' }) && !comecaLigado({ situacao: 'perseguicao' })); assert.ok(!comecaLigado({ situacao: 'chantagem', perto: 'sim' }) && comecaLigado({ situacao: 'chantagem', perto: 'nao' })); assert.equal(faltam({ situacao: 'video-falso' })[0], 'perto'); assert.deepEqual(faltam({ situacao: 'outro', perto: 'nao' }, ['quando', 'lugar', 'nome']), []); });
test('as páginas são oficiais, em https e com o dia da leitura', () => { const donos = /^(help\.instagram\.com|faq\.whatsapp\.com|support\.tiktok\.com|about\.meta\.com|www\.facebook\.com|help\.snapchat\.com|telegram\.org|discord\.com|help\.x\.com|support\.google\.com|takeitdown\.ncmec\.org)$/; for (const p of PLATAFORMAS) for (const uso of [undefined, 'menor', 'conta', 'ameaca']) { const g = paginaDe(p.id, uso); if (g) { const u = new URL(g.link); assert.equal(u.protocol, 'https:'); assert.match(u.hostname, donos); assert.ok(g.conferido === null || /^2026-12-\d\d$/.test(g.conferido)); } } for (const u of [...Object.values(TAKE_IT_DOWN), PARTICIPAM.fonte]) assert.match(new URL(u).hostname, donos); assert.equal(paginaDe('facebook', undefined), null); });
test('cada língua que chega diz a sua sigla: é por ela que a tela sabe se precisa do aviso', async () => { for (const f of fs.readdirSync(new URL('.', import.meta.url)).filter(f => /^(caminho|acionar)\.[a-z]{2}\.js$/.test(f))) { const t = (await import(`./${f}`)).default; assert.equal(t.sigla, f.split('.')[1], f); assert.ok(t.abrir, f); } });
test('imagem íntima quer dizer foto e vídeo: um vídeo gravado por quem agride não parece prova para copiar', () => {
  for (const [C, A] of Object.values(LINGUAS)) { for (const q of ['eu', 'ajudo']) { const P = C.passos[q]; for (const x of [P.provas.regra, P.silencio.mais[0], C.perguntas.provas.opcoes.intima, A.casa.provas[2]]) assert.match(x, /(foto|photo).*(vídeo|video)/, x); assert.match(P.provas.lista.pessoa, /não íntimo|not intimate/); } }
});
test('a opção marcada entra no meio da frase sem estragar o alemão, as siglas e os nomes', async () => { const { noMeio } = await import('./toque.js'); assert.equal(noMeio('Ein Treffen', 'de'), 'Ein Treffen'); assert.equal(noMeio('Print do WhatsApp', 'pt'), 'print do WhatsApp'); assert.equal(noMeio('SMS da operadora', 'pt'), 'SMS da operadora'); assert.equal(noMeio('Деньги', 'ru'), 'деньги'); assert.equal(noMeio('お金', 'ja'), 'お金'); });
test('onde fica o botão de denunciar sai do arquivo da língua', () => { for (const [C] of Object.values(LINGUAS)) { for (const p of PLATAFORMAS) if (p.caminho) assert.ok(C.aplicativo[p.caminho], p.id); assert.deepEqual(Object.keys(C.aplicativo).sort(), [...new Set(PLATAFORMAS.map(p => p.caminho).filter(Boolean))].sort()); } });
test('o Take It Down abre na língua da pessoa, ou o botão avisa que é em inglês', () => { assert.equal(TAKE_IT_DOWN.es, 'https://takeitdown.ncmec.org/es/'); assert.equal(TAKE_IT_DOWN.zh, 'https://takeitdown.ncmec.org/zh-hans/'); assert.ok(!TAKE_IT_DOWN.ru && !TAKE_IT_DOWN.sw); assert.match(fs.readFileSync(new URL('./caminho.js', import.meta.url), 'utf8'), /TAKE_IT_DOWN\[SIGLA\] \? C\.codigo\.abrir : .*tr\('em inglês'\)/); });

test('quem é criança reconhece a própria situação, e só a imagem íntima fica de fora em toda a Delegacia', async () => {
  for (const [C, re] of [[Cpt, /por exemplo, sem roupa/i], [Cen, /for example, without clothes/i]]) for (const x of [C.oque.eu.imagem, C.oque.ajudo.imagem, C.passos.eu.provas.regra, C.passos.eu.silencio.mais[0], C.passos.ajudo.silencio.mais[0]]) assert.match(x, re);
  for (const [s, intima] of [['pt', /imagem íntima[^.]*foto ou vídeo/], ['en', /intimate image[^.]*photo or video/]]) { const { RISCOS } = await import(`./situacoes.${s}.js`), { T } = await import(`./textos.${s}.js`), texto = RISCOS.find(r => r.id === 'crianca').texto; assert.match(texto, intima); assert.doesNotMatch(texto, /nenhuma imagem|any image/); assert.ok(JSON.stringify(T).match(intima), s); }
});
test('o meio de pagamento é reconhecido em qualquer jeito de gravar a mesma palavra', () => {
  const meio = (t, sigla) => entender(t, undefined, undefined, sigla).meio;
  for (const f of ['फ', 'फ\u093c', '\u095e']) assert.equal(meio(`मैंने बैंक ट्रांस${f}र से पैसे भेजे`, 'hi'), 'transferencia', `hindi, ${f.length} sinais`);
  for (const y of ['\u09df', '\u09af\u09bc']) assert.equal(meio(`আমি বিটক${y}েন দিয়ে দিয়েছি`, 'bn'), 'cripto', 'bengali');
  assert.equal(meio('Paguei no carta\u0303o', 'pt'), 'cartao'); assert.equal(meio('मैंने पैसे भेजे', 'hi'), undefined, 'na dúvida, pergunta');
});
