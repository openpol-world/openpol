// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP's hand only goes to places on the list, and never takes anyone away from the Station.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { rumo } from './conduzir.js'; import { LUGARES } from '../atendente/neocop.js'; import { PARTES, LINGUAS } from './gerar.mjs';
const site = 'https://casa.example/openpol/', inicio = { aqui: `${site}pt/`, base: './', painel: true };

test('fora da lista, nada abre', () => { for (const x of ['https://outro.example', '../../', 'javascript:alert(1)', '__proto__', '', undefined, 'manifesto/']) assert.equal(rumo(x, inicio), null, String(x)); });
test('todo lugar da lista fica dentro da pasta da língua; ler abre no painel, socorro e contatos trocam a página', () => {
  for (const [id, l] of Object.entries(LUGARES)) { const r = rumo(id, inicio); assert.ok(r.url.href.startsWith(`${site}pt/`), id); assert.equal(r.como, l.pagina ? (l.vai.startsWith('./') ? 'aqui' : 'sai') : 'painel', id); }
  assert.equal(rumo('plano#4', inicio).ponto, '4'); assert.equal(rumo('sos', inicio).url.href, `${site}pt/${LUGARES.sos.vai}`);
});
test('sem painel na página, o lugar abre na página inteira; na mesma página, só rola', () => {
  assert.equal(rumo('manifesto', { aqui: `${site}pt/contatos/`, base: '../' }).como, 'sai'); assert.equal(rumo('manifesto', { aqui: `${site}manifesto/index.html`, base: '../', painel: true }).como, 'aqui');
  assert.equal(rumo('inicio', { aqui: `${site}pt/plano/`, base: '../', painel: true }).url.href, `${site}pt/#inicio`, 'não cai na abertura');
});
test('quem está na Delegacia não é levado para longe do socorro', () => {
  const onde = { aqui: `${site}pt/porta/`, base: '../', socorro: true }; for (const id of ['manifesto', 'doar', 'inicio', 'casa', 'perguntas#agora']) assert.equal(rumo(id, onde), null, id); for (const id of ['sos', 'delegacia', 'negocio', 'contatos']) assert.ok(rumo(id, onde), id);
});
test('cada parte do manifesto tem um endereço, o mesmo nas 14 línguas', async () => {
  for (const l of LINGUAS) assert.equal((await import(`./manifesto.${l.sigla}.js`)).default.partes.length, PARTES.length, l.sigla); assert.equal(new Set(PARTES).size, PARTES.length);
});
test('a mão não escreve endereço nem conteúdo na página', () => { const c = fs.readFileSync(new URL('./conduzir.js', import.meta.url), 'utf8'); assert.doesNotMatch(c, /https?:\/\/|innerHTML|fetch\(|insertAdjacent/); });
test('os olhos: as folhas abertas viram nomes da nossa lista, na ordem, e a que não está nela fica de fora', async () => {
  const { folhasDe } = await import('./olhos.js'), aqui = 'https://casa.example/openpol/pt/', f = (...u) => folhasDe(u.map((url, i) => ({ url, aberta: !i })), '/openpol/pt/', aqui);
  assert.deepEqual(f('/openpol/pt/plano/#4', `${aqui}cargos/`, '/openpol/pt/nada/'), ['plano', 'cargos']); assert.deepEqual(f(), []); assert.equal(f(...Array(20).fill('/openpol/pt/plano/')).length, 12);
});
test('os olhos: a página vira um lugar da lista, e nada além das seis coisas sai', async () => {
  const { daqui, naTela } = await import('./olhos.js'), casa = '/openpol/pt/'; assert.ok(daqui('/openpol/pt/plano/', casa).some(x => x.id === 'plano#4' && x.ponto === '4')); assert.ok(daqui('/openpol/pt/index.html', casa).some(x => x.id === 'inicio')); assert.equal(daqui('/openpol/pt/nada/', casa).length, 0);
  const caixa = (top, bottom) => ({ getClientRects: () => [1], getBoundingClientRect: () => ({ top, bottom, height: bottom - top }) }), doc = { defaultView: { innerHeight: 1000 }, getElementById: id => ({ um: caixa(0, 2000), dois: caixa(300, 700), fora: caixa(900, 1500) })[id] };
  assert.equal(naTela(doc, [{ id: 'p', ponto: '' }, { id: 'p#um', ponto: 'um' }, { id: 'p#dois', ponto: 'dois' }, { id: 'p#fora', ponto: 'fora' }]), 'p#dois'); assert.equal(naTela(doc, [{ id: 'p', ponto: '' }, { id: 'p#fora', ponto: 'fora' }]), 'p');
});
test('o trecho selecionado: só texto do site, em página de ler, e nada do que a pessoa escreveu', async () => {
  const { trechoDe } = await import('./olhos.js'), casa = '/pt/', faz = ({ dentro = false, tem = false, toca = true, texto = ' O  plano ' } = {}) => { const pai = { nodeType: 1, closest: () => (dentro ? {} : null), querySelectorAll: () => (tem ? [{}] : []) }; return { isCollapsed: false, rangeCount: 1, getRangeAt: () => ({ commonAncestorContainer: pai, intersectsNode: () => toca }), toString: () => texto }; };
  for (const p of ['/pt/', '/pt/index.html', '/pt/plano/', '/pt/manifesto/']) assert.equal(trechoDe(faz(), p, casa), 'O plano', p); for (const p of ['/pt/porta/', '/pt/ponte/', '/pt/conversar/', '/pt/contatos/', '/pt/central/', '/pt/novidade/', '']) assert.equal(trechoDe(faz(), p, casa), '', p);
  assert.equal(trechoDe(faz({ dentro: true }), '/pt/casa/', casa), ''); assert.equal(trechoDe(faz({ tem: true }), '/pt/casa/', casa), '', 'a seleção passa por cima de um campo'); assert.equal(trechoDe(faz({ tem: true, toca: false }), '/pt/casa/', casa), 'O plano'); assert.equal(trechoDe(faz({ texto: 'a'.repeat(900) }), '/pt/plano/', casa).length, 300); assert.equal(trechoDe(null, '/pt/', casa), '');
});
test('Expandir só existe quando a página tem mais do que cabe na aba, e quem diz é a medida', async () => {
  const { readFileSync } = await import('node:fs'), s = readFileSync(new URL('./painel.js', import.meta.url), 'utf8'), m = readFileSync(new URL('./conduzir.js', import.meta.url), 'utf8');
  assert.match(s, /d\.scrollHeight - d\.clientHeight > 8/); assert.match(s, /p\.cresce\.hidden = estado !== 'inteiro' && !sobra\(p\)/); assert.match(s, /ResizeObserver\(medir\)/);
  assert.match(s, /if \(aberta\(\)\.cresce\.hidden\) return false;/, 'a mão do NeoCOP não expande o que já cabe'); assert.match(m, /feito, sai: false, \.\.\.\(!feito/);
});
test('as páginas novas existem nas 14 línguas, e o NeoCOP leva à da língua de quem pergunta', () => { for (const l of ['es', 'ar', 'zh', 'sw']) for (const p of ['casos', 'entregue', 'amanha', 'carceragem']) { const r = rumo(p, { aqui: `https://x.example/openpol/${l}/`, base: './', painel: true }); assert.ok(r.url.href.startsWith(`https://x.example/openpol/${l}/${p}/`), `${l} ${p}: ${r.url.href}`); } });
