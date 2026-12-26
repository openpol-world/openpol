// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// When the device does not make the country clear, the screen asks and gives only general guidance. The page here is fake.
import test from 'node:test'; import assert from 'node:assert/strict';
import { QUAL_PAIS } from '../modulos/papeis.js'; import { chegar } from '../modulos/indice.js'; import { T } from './textos.pt.js'; import S from './sos.pt.js'; import G from './simulacao.pt.js'; import R from './falta.pt.js';

class Classes { constructor(e) { this.e = e; } get l() { return this.e.className.split(/\s+/).filter(Boolean); } contains(c) { return this.l.includes(c); } add(...c) { this.e.className = [...new Set([...this.l, ...c])].join(' '); } remove(...c) { this.e.className = this.l.filter(x => !c.includes(x)).join(' '); } toggle(c, sim = !this.contains(c)) { this[sim ? 'add' : 'remove'](c); return sim; } }
class No {
  constructor(tag) { Object.assign(this, { tagName: tag.toUpperCase(), className: '', dataset: {}, style: { setProperty() {} }, atrs: {}, filhos: [], ouve: {}, pai: null, nodeType: 1, hidden: false }); this.classList = new Classes(this); }
  get children() { return this.filhos.filter(f => f instanceof No); } get isConnected() { return true; } get parentElement() { return this.pai; } get firstElementChild() { return this.children[0] ?? null; }
  get textContent() { return this.filhos.map(f => f instanceof No ? f.textContent : String(f)).join(''); } set textContent(t) { this.filhos = t === '' ? [] : [String(t)]; } set innerHTML(_) {}
  setAttribute(k, v) { if (k === 'class') this.className = v; else { this.atrs[k] = String(v); if (k === 'id') this.id = v; if (k === 'hidden') this.hidden = true; } } getAttribute(k) { return this.atrs[k] ?? null; } hasAttribute(k) { return k in this.atrs; } removeAttribute(k) { delete this.atrs[k]; }
  append(...f) { for (const x of f) { if (x instanceof No) x.pai = this; this.filhos.push(x); } } prepend(...f) { const l = this.filhos; this.filhos = []; this.append(...f, ...l); } replaceChildren(...f) { this.filhos = []; this.append(...f); } remove() { if (this.pai) this.pai.filhos = this.pai.filhos.filter(x => x !== this); }
  before(x) { const l = this.pai.filhos; x.pai = this.pai; l.splice(l.indexOf(this), 0, x); }
  addEventListener(t, f) { (this.ouve[t] ??= []).push(f); } removeEventListener() {} focus() {} scrollIntoView() {} click() { for (const f of this.ouve.click ?? []) f({ target: this, preventDefault() {} }); }
  matches(s) { if (s === '[data-pais]') return 'pais' in this.dataset; if (s === '[value=""]') return this.value === ''; return s.split(',').some(p => { const m = p.trim().match(/^([a-z0-9]*)((?:\.[\w-]+)*)$/i); return m && (!m[1] || m[1].toUpperCase() === this.tagName) && m[2].split('.').filter(Boolean).every(c => this.classList.contains(c)); }); }
  *todos() { for (const f of this.children) { yield f; yield* f.todos(); } } querySelectorAll(s) { const [ultimo, ...antes] = s.split(/\s+(?![^,]*,)/).reverse(); return [...this.todos()].filter(e => e.matches(ultimo) && antes.every(a => { for (let p = e.pai; p; p = p.pai) if (p.matches(a)) return true; return false; })); } querySelector(s) { return this.querySelectorAll(s)[0] ?? null; }
}
const corpo = new No('body'), ids = Object.fromEntries(['tela', 'faixa', 'alto', 'sair'].map(id => { const e = new No('div'); e.id = id; corpo.append(e); return [id, e]; })), raiz = new No('html'), guardado = new Map();
const guarda = { getItem: k => guardado.get(k) ?? null, setItem: (k, v) => guardado.set(k, String(v)), removeItem: k => guardado.delete(k) };
raiz.lang = 'pt-BR'; const mudo = () => {};
Object.assign(globalThis, { document: { body: corpo, documentElement: raiz, createElement: t => new No(t), createElementNS: (_, t) => new No(t), getElementById: id => ids[id] ?? [...corpo.todos()].find(e => e.id === id) ?? null, querySelector: s => corpo.querySelector(s), querySelectorAll: s => corpo.querySelectorAll(s), addEventListener: mudo },
  window: { sessionStorage: guarda, localStorage: guarda }, sessionStorage: guarda, localStorage: guarda, requestAnimationFrame: f => setTimeout(f, 0), cancelAnimationFrame: clearTimeout, performance, location: { hash: '#agora', pathname: '/porta/', search: '', replace: mudo, reload: mudo }, history: { state: null, pushState: mudo, replaceState: mudo, back: mudo }, matchMedia: () => ({ matches: true, addEventListener: mudo }), scrollTo: mudo, addEventListener: mudo });
const resolvidas = Intl.DateTimeFormat.prototype.resolvedOptions; Intl.DateTimeFormat.prototype.resolvedOptions = function () { return { ...resolvidas.call(this), timeZone: 'Europe/Berlin' }; };
Object.defineProperty(globalThis, 'navigator', { value: { languages: ['en-US', 'en', 'it'] }, configurable: true });
globalThis.fetch = async () => { throw new Error('sem rede'); }; // the test never talks to the real server: the public copy already ships with its address
await import('./app.js'); const { onde, duvida } = await import('../modulos/onde.js');
const tela = ids.tela, botao = nome => [...tela.todos()].find(b => b.tagName === 'BUTTON' && b.textContent === nome), selects = () => tela.querySelectorAll('.sc-pais select'), vezes = t => tela.textContent.split(t).length - 1, [PERGUNTA, PERIGO] = [QUAL_PAIS.pergunta[0], QUAL_PAIS.perigo[0]];
const toca = async nome => { const antes = tela.filhos; assert.ok(botao(nome), nome); botao(nome).click(); for (let n = 0; n < 1000 && tela.filhos === antes; n++) await new Promise(r => setTimeout(r, 5)); };
const numeros = () => tela.querySelectorAll('.op-ligar').map(a => a.getAttribute('href'));

test('na dúvida, a faixa do alto pergunta o país antes dos telefones, uma vez só, e nenhum número de país aparece', async () => {
  assert.equal(duvida(), true); assert.equal(onde(), 'mundo'); await volta();
  for (const abrir of [null, S.riscos.perigo, S.riscos.crianca]) {
    if (abrir) await toca(abrir);
    const faixa = tela.querySelector('.sc-urgentes'), opcoes = faixa.querySelector('.sc-pais select').children; assert.equal(faixa.children[0].matches('.sc-qual'), true, abrir); assert.equal(opcoes[0].textContent, PERGUNTA); assert.ok(opcoes[0].hasAttribute('selected') && opcoes[0].hasAttribute('disabled')); assert.equal(opcoes[1].atrs.value ?? opcoes[1].value, 'it');
    assert.equal(opcoes.filter(o => o.hasAttribute('selected')).length, 1); assert.equal(vezes(PERIGO), 1, abrir); assert.equal(vezes(T.demo.fora), 0); assert.equal(vezes(R.geral), 0);
    for (const n of numeros()) if (n.startsWith('tel:')) assert.equal(n, 'tel:112', 'só o número da União Europeia, com esse nome'); await volta();
  }
});
test('a resposta troca os telefones, tira a orientação geral e fica com a troca à vista', async () => {
  const s = selects()[0]; s.value = 'it'; for (const f of s.ouve.change) f({ target: s }); assert.equal(onde(), 'it'); assert.equal(duvida(), false); assert.equal(vezes(PERIGO), 0);
  assert.ok(numeros().includes(`tel:${chegar('it', 'policia').numero}`)); assert.ok(selects().length > 0); for (const x of selects()) assert.equal(x.value, 'it');
  s.value = 'mundo'; for (const f of s.ouve.change) f({ target: s }); assert.equal(vezes(T.demo.fora), 1, 'quem diz que é de outro país ouve que ainda não temos'); assert.equal(vezes(PERIGO), 0);
});
async function volta() { for (let n = 0; n < 9 && !tela.querySelector('.sc-frase'); n++) { const sos = [...tela.todos()].find(x => x.tagName === 'BUTTON' && x.textContent === G.guia.escrever), b = sos ?? botao(T.risco.parar) ?? tela.querySelector('.sc-volta') ?? [...corpo.todos()].find(e => e.id === 'perigo' && !e.hidden), antes = tela.filhos; b.click(); for (let k = 0; k < 1000 && tela.filhos === antes; k++) await new Promise(r => setTimeout(r, 5)); } }
