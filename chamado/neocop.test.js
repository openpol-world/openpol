// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP on the pages: he only appears when the house has his address, only in a language that has the texts, and never where the child's path lives.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
import { ENDERECO, ENDERECO_NEOCOP } from '../atendente/endereco.js'; import { privacidade, prende, LINGUAS } from './gerar.mjs'; import { IDIOMAS } from '../idiomas/lista.js';
const aqui = import.meta.dirname, tem = f => fs.existsSync(path.join(aqui, '..', f)), SERVIDOR = 'https://neocop.conta.workers.dev', SOMA = 'https://soma.conta.workers.dev';
const com = (neocop, conversa = '') => JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', `import { paginas } from './chamado/gerar.mjs'; const f = await paginas(['pt', 'en']); console.log(JSON.stringify(Object.fromEntries(Object.entries(f).filter(([k]) => k.endsWith('.html')).map(([k, h]) => [k, { rede: h.match(/connect-src ('none'|http[^;]+)/)?.[1], rosto: /img-src 'self'/.test(h), jura: /connect-src (?:e|and) form-action[^>]*(?:fechados|closed)/.test(h), tem: h.includes('chamado/neocop.js') }]))));`], { cwd: path.join(aqui, '..'), env: { ...process.env, OPENPOL_NEOCOP: neocop, OPENPOL_CONVERSA: conversa, OPENPOL_CONTAGEM: SOMA, OPENPOL_VIDEOS: '' }, maxBuffer: 1e8 }));
const sala = k => k.split('/').at(-2);

test('com o endereço, ele está em toda página, menos na Delegacia; e cada página só fala com ele e com o contador', () => {
  const f = com(SERVIDOR), textos = l => ['design/pecas', 'chamado'].every(p => tem(`${p}/neocop.${l}.js`)); let quantas = 0;
  for (const [k, x] of Object.entries(f)) {
    if (k.includes('voz/abertura/')) { assert.ok(!x.tem, `${k}: o filme é só o filme`); continue; } const esperado = !['porta', 'press'].includes(sala(k)) && textos(k.startsWith('pt/') ? 'pt' : 'en'); assert.equal(x.tem, esperado, k); assert.ok(!x.tem || x.rosto, `${k}: a regra barra o rosto dele`); quantas += x.tem; const redes = x.rede.split(' ');
    assert.equal(redes.includes(SERVIDOR), esperado, k); assert.ok(redes.every(r => [SERVIDOR, SOMA, "'none'"].includes(r)), k); assert.ok(!(x.jura && x.rede !== "'none'"), `${k}: o comentário promete o que a regra não cumpre`); if (sala(k) === 'porta') assert.equal(x.rede, "'none'", k);
  }
  assert.ok(quantas > 15);
});
test('sem o endereço, nenhuma página fala dele; e abrir a Delegacia não abre o NeoCOP', () => {
  for (const [k, x] of Object.entries(com('', SERVIDOR))) { assert.ok(!x.tem, k); assert.equal(x.rede.includes(SERVIDOR), ['porta', 'conversar'].includes(sala(k)), k); }
});
test('Privacidade diz a verdade de cada interruptor, e só liga com os textos prontos nas 14 línguas', async () => {
  const pt = (await import('./privacidade.pt.js')).default, x = { ...pt, comIA: { escreve: 'E1', ia: { h: 'IA1', lista: ['L1', 'L2'], neocop: 'N1' }, outras: 'O1', nao: 'C1' } }, faz = o => privacidade(x, { publicacao: {}, contando: '', ...o });
  const nada = faz({ delegacia: false, neocop: false }); for (const s of ['E1', 'IA1', 'O1', 'C1']) assert.ok(!nada.includes(s), s); assert.ok(nada.includes(pt.escreve.p));
  const ele = faz({ delegacia: false, neocop: true }); assert.ok(['E1', 'IA1', 'L1', 'N1', 'O1'].every(s => ele.includes(s)) && !ele.includes('L2') && !ele.includes(pt.escreve.p)); const ela = faz({ delegacia: true, neocop: false, contando: SOMA }); assert.ok(['L1', 'L2', 'C1'].every(s => ela.includes(s)) && !ela.includes('N1') && !ela.includes(pt.contar.nao));
  if (ENDERECO || ENDERECO_NEOCOP) for (const { sigla } of IDIOMAS) { const c = (await import(`./privacidade.${sigla}.js`)).default.comIA; assert.ok(c?.escreve && c.outras && c.nao && c.ia?.h && c.ia.lista?.length === 2 && c.ia.neocop, `${sigla}: falta o texto da IA em Privacidade`); }
});
test('com a Delegacia ou o NeoCOP ligado, a pergunta dos dados deixa de dizer que nada sai do aparelho, e a voz tem aceite nas 14 línguas', async () => {
  const { perguntas } = await import('../porta/paginas.js'), t = { h: 'H', p: 'P', itens: [{ id: 'dados', q: 'Q', r: 'NADA SAI', comIA: 'SAI COM O SEU SIM' }, { id: 'outra', q: 'Q', r: 'IGUAL' }] }, faz = comIA => perguntas(t, { liga: x => x, publicacao: {}, comIA });
  assert.ok(faz(false).includes('NADA SAI') && !faz(false).includes('SAI COM')); assert.ok(!faz(true).includes('NADA SAI') && faz(true).includes('SAI COM O SEU SIM') && faz(true).includes('IGUAL'));
  assert.match(fs.readFileSync(path.join(aqui, 'gerar.mjs'), 'utf8'), /comIA: Boolean\(CONVERSA \|\| NEOCOP\)/, 'vale o que ligar primeiro');
  for (const { sigla } of IDIOMAS) { const d = (await import(`../porta/perguntas.${sigla}.js`)).default.itens.find(x => x.id === 'dados'); assert.ok(d?.comIA?.length > 60, `${sigla}: falta a resposta dos dados com a IA ligada`); const v = (await import(`../porta/voz-textos.${sigla}.js`)).default; assert.ok(v.aviso && v.fala && v.soLer, `${sigla}: falta o aceite da voz na Delegacia`); }
});
test('meia hora sem falar com ele apaga a conversa; navegar não renova, e o aparelho que dormiu não salva', async () => {
  const { prazo } = await import('./guarda.js'), MIN = 60_000; let hora = 0, marcado = null, vezes = 0; const p = prazo({ aoVencer: () => { vezes++; }, agora: () => hora, marcar: (f, ms) => (marcado = { f, quando: hora + ms }), soltar: () => { marcado = null; } });
  const passa = min => { hora += min * MIN; if (marcado && hora >= marcado.quando) marcado.f(); };
  p.usou(); passa(29); assert.equal(vezes, 0); p.usou(); passa(29); assert.equal(vezes, 0, 'falar renova'); passa(2); assert.equal(vezes, 1, 'com a página aberta, o relógio apaga');
  p.usou(); const falou = p.uso; hora += 20 * MIN; p.desde(falou); assert.equal(p.uso, falou, 'a página nova herda a hora da última fala'); passa(9); assert.equal(vezes, 1); passa(2); assert.equal(vezes, 2, 'vence na conta da fala, e não na da chegada');
  p.usou(); hora += 45 * MIN; assert.equal(p.venceu(), true, 'dormiu com o relógio parado'); assert.equal(vezes, 3); p.usou(); hora += 5 * MIN; assert.equal(p.venceu(), false);
  // On the page: ask before renewing, and restoring is not using
  const s = fs.readFileSync(path.join(aqui, 'neocop.js'), 'utf8'); assert.match(s, /return pergunta\.le\(texto\); if \(sim && meiaHora\.venceu\(\)\) n\.pessoa\(texto\); if \(!sim\) return abre\(texto\);/, 'vencida, a fala seguinte começa outra conversa'); assert.match(s, /function tocou\(agora\) \{ if \(sim\) meiaHora\.venceu\(\); if \(pergunta\) return; if \(ouve\.porCima\) return corta\(\); if \(agora === 'ouvindo'\) return ouve\.desligar\(\); if \(!sim\) return cumprimenta\(\); meiaHora\.usou\(\)/);
  assert.equal(s.match(/meiaHora\.desde\(g\.quando\)/g).length, 2, 'ao restaurar e ao voltar pela seta'); assert.match(s, /resto, clipe: projecao\.visto \}, meiaHora\.uso\)/); assert.match(s, /visibilitychange', confere\); addEventListener\('focus', confere\)/); assert.doesNotMatch(s.slice(s.indexOf("addEventListener('pagehide'")), /meiaHora\.usou/);
});
test('no fim da página sobra lugar para os dois botões flutuantes, com ou sem rodapé', () => {
  for (const [f, b] of [['contribuir.css', '.ct:not([hidden])'], ['neocop.css', '.nc']]) assert.ok(fs.readFileSync(path.join(aqui, f), 'utf8').includes(`body:has(> ${b}) > :is(.op-rodape, .ch-levar:not(:has(~ .op-rodape))) { padding-bottom: 6.5rem; }`), f);
});
test('entrar na Delegacia apaga a conversa, pelo toque da pessoa ou pela mão dele', async () => {
  const s = fs.readFileSync(path.join(aqui, 'neocop.js'), 'utf8'), { LUGARES } = await import('../atendente/neocop.js'); for (const id of ['sos', 'delegacia', 'negocio']) assert.ok(LUGARES[id].vai.startsWith('porta/'), id);
  assert.match(s, /sair\(p, falta\) \{ if \(LUGARES\[p\.lugar\]\?\.vai\.startsWith\('porta\/'\)\) esquecer\(\); else/); assert.match(s, /function noSos\(e\) \{ if \(e\.target\.closest\?\.\('a\[href\*="porta\/"\]'\)\) \{ apagado = true; apagar\(\); projecao\.apagar\(\); ouve\.desligar\(\); \}/);
});
test('antes da primeira frase nada sai; o perigo é lido aqui antes de a fala sair; e a conversa se apaga', () => {
  const s = fs.readFileSync(path.join(aqui, 'neocop.js'), 'utf8'); assert.match(s, /function dizer\(texto\) \{ const \{ riscos: r, figura \} = riscosDe\(texto\), g = figura \? 'talvez' : grau\(texto\) \?\? \(r\.length \? 'talvez' : null\); if \(g === 'certo' \|\| \(g && pergunta\)\) return sinal\(r, texto\); /, 'a primeira fala em perigo certo recebe os telefones, e nada sai'); assert.match(s, /if \(!teto && semIA\(\)\) return; if \(teto\)/, 'na dúvida e sem IA, vale a lista'); assert.match(s, /if \(semIA\(\)\) return; n\.nota\(T\.falhas\[/); assert.match(s, /aoDizer: t => \{ fala\.parar\(\); dizer\(t\); \}/); assert.deepEqual(s.match(/\benviar\([^)]*\)/g), ['enviar(t, nega)', 'enviar(texto)', 'enviar(texto, nega = false)', 'enviar(nao, true)'], 'enviar só é chamado depois de dizer ter lido o perigo, ou para levar o \"não\" que a pessoa tocou');
  assert.match(s, /function perigo\(\) \{ esquecer\(\)/); assert.match(s.slice(s.indexOf('function esquecer')), /conversa\?\.esquecer\(\).+apagar\(\)/); assert.doesNotMatch(s, /localStorage|innerHTML/);
});
test('"me matar de vergonha" vai à IA; "quero me matar" abre na hora; e sem a IA a página pergunta, e quem não esclarece recebe os telefones', async () => {
  const { riscosDe } = await import('../conversar/regras.js'), { foiJeito } = await import('../porta/figura.js'); for (const t of ['vou me matar de vergonha', 'vou me matar de rir\n(Foi jeito de falar)']) assert.equal(riscosDe(t).figura, true, t);
  for (const t of ['quero me matar', 'quero me matar, tô devendo tudo', 'vou me matar de vergonha, quero morrer']) assert.ok(!riscosDe(t).figura, t); assert.equal(foiJeito('foi jeito de falar', 'pt'), true); for (const t of ['sim', 'não sei', 'tô mal']) assert.equal(foiJeito(t, 'pt'), false, t);
  const s = fs.readFileSync(path.join(aqui, 'neocop.js'), 'utf8'); assert.match(s, /if \(figura\) porFalar\(t\); else sinal\(riscos, t\)/); const f = s.slice(s.indexOf('async function porFalar'), s.indexOf('async function calar')); assert.match(f, /aoSim: \(\) => ajuda\(ids\)/); assert.match(f, /if \(!x\) return ajuda\(ids\)/); assert.doesNotMatch(f, /enviar\(/, 'a frase só sai por dizer, que lê o perigo outra vez');
});
test('nenhuma página diz que falta traduzir as salas quando elas estão traduzidas', () => {
  for (const l of LINGUAS) assert.deepEqual(prende(l), [], l.sigla);
});
test('os botões do canto só esperam quando cobririam um alvo de verdade', async () => {
  const { cobre } = await import('./canto.js'), canto = { left: 18, right: 90, top: 640, bottom: 712 }, q = (left, top, width, height) => ({ left, top, width, height, right: left + width, bottom: top + height });
  for (const a of [q(16, 690, 300, 48), q(60, 600, 200, 44), q(80, 700, 24, 24)]) assert.equal(cobre(canto, [a]), true);
  for (const a of [q(16, 712, 300, 48), q(90, 640, 200, 44), q(16, 560, 300, 80), q(16, 600, 300, 200), q(0, 0, 0, 0), q(30, 650, 0, 40)]) assert.equal(cobre(canto, [a]), false);
});
test('sem tela antes da conversa: a primeira frase abre, e só depois de lida em casa', () => {
  const s = fs.readFileSync(path.join(aqui, 'neocop.js'), 'utf8'), corpo = (a, b) => s.slice(s.indexOf(a), s.indexOf(b, s.indexOf(a))); assert.doesNotMatch(s, /aceite|concordou/);
  assert.equal(s.match(/\babre\(/g).length, 3, 'quem abre é a primeira frase, ou o "Não" depois dela'); assert.match(corpo('async function abre', '// ----------'), /if \(abrindo\) return;/, 'duas frases seguidas abrem uma conversa só');
  assert.equal(corpo('async function abre', '// ----------').match(/if \(abrindo !== eu\) return;/g).length, 3, 'depois de cada espera: perigo ou Parar desfazem a abertura'); for (const f of ['function esquecer()', 'async function calar']) assert.match(corpo(f, '\n  }').slice(0, 900), /abrindo = null/, f);
  assert.match(s, /privacidade: vai\('privacidade\/'\)/);
});
test('o microfone: fecha enquanto ele fala, se desliga em perigo, e só abre com o toque nele', () => {
  const s = fs.readFileSync(path.join(aqui, 'neocop.js'), 'utf8'), corpo = (a, b = '\n  }') => s.slice(s.indexOf(a), s.indexOf(b, s.indexOf(a)));
  assert.match(corpo('function enviar'), /^function enviar\([^\n]+meiaHora\.usou\(\); fechaOuvido\(\);/); const cala = corpo('async function calar', 'await import'); assert.ok(cala.indexOf('ouve.desligar()') > 0 && cala.indexOf('ouve.desligar()') < cala.indexOf('som.calar()'), 'antes de tudo');
  for (const f of ['function esquecer()', "addEventListener('pagehide'", 'function noSos']) assert.match(corpo(f, '\n'), /ouve\.desligar\(\)/, f); assert.equal(s.match(/ouve\.ligar\(/g).length, 1); assert.match(corpo('function microfone'), /ouve\.ligar\(true\);/, 'só o toque no botão abre o microfone; por onde a voz passa está em Privacidade'); assert.match(s, /aoOuvir\(t\) \{ n\.rascunho\(''\); if \(ritmo\?\.vivo\) corta\(\); n\.pessoa\(t\); dizer\(t\); \}/, 'o que ele ouve passa pela leitura de perigo');
  assert.match(s, /if \(!pergunta && !conversa\.encerrada\) ouve\.voltar\(\)/); assert.match(corpo('function microfone'), /if \(pergunta \|\| menor\(\)\) return n\.escrever\(true\)/, 'com a pergunta do perigo aberta, ninguém é ouvido');
});
test('como numa ligação: a voz por cima só pausa; quem corta é a fala já entendida, ou o toque, e com pergunta do perigo nada abre', () => {
  const s = fs.readFileSync(path.join(aqui, 'neocop.js'), 'utf8'), corpo = (a, b = '\n  }') => s.slice(s.indexOf(a), s.indexOf(b, s.indexOf(a)));
  assert.match(s, /aoVoz\(\) \{ som\.pausar\(\);/); assert.match(corpo('function porCima()', '\n'), /if \(!ouve\.ligado \|\| pergunta \|\| negada !== null\) return;/); assert.match(corpo('function retoma()', '\n'), /if \(!ritmo\?\.vivo\) \{ som\.calar\(\);/, 'depois do perigo ou do toque, ele não volta a falar');
  const c = corpo('function corta()'); assert.ok(c.indexOf('conversa.parar()') > 0 && c.indexOf('conversa.parar()') < c.indexOf('ligar(')); assert.match(c, /u\.texto\.endsWith\(falta\)/, 'o que não foi dito sai da memória da conversa');
  assert.match(corpo('async function calar'), /ouve\.desligar\(\);[^\n]*ritmo\?\.parar\(\); som\.calar\(\)/);
});
