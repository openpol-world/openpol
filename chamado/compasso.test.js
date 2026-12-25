// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The screen moves along with NeoCOP's speech: the step waits for its sentence, and the person's touch overrides everything.
import test from 'node:test'; import assert from 'node:assert/strict';
import { compasso, LER } from './compasso.js'; import { ler, guardar, apagar } from './guarda.js';
const volta = async (n = 20) => { for (let i = 0; i < n; i++) await new Promise(ok => setImmediate(ok)); };
function montar(o = {}) {
  const diario = [], falando = []; let dormidas = [];
  const c = compasso({ falar: a => { diario.push(`fala ${a}`); return new Promise(ok => falando.push(ok)); }, andar: async p => { diario.push(p.lugar ?? p.faz); }, leva: p => p.lugar === 'conselho', sair: (p, resto) => diario.push(['sai', p.lugar, resto]), aoAcabar: () => diario.push('fim'), dormir: () => new Promise(ok => dormidas.push(ok)), ...o });
  return { c, diario, acaba: async (x = true) => { falando.shift()(x); await volta(); }, acorda: async () => { const d = dormidas; dormidas = []; d.forEach(f => f()); await volta(); } };
}

test('três coisas numa fala: a tela acompanha as três, uma por frase, e só quando a voz chega nela', async () => {
  const { c, diario, acaba } = montar(); ['plano', 'manifesto', 'doar'].forEach((l, n) => { c.texto(`Frase ${n}.`, n); c.passo({ lugar: l }); }); await volta(); assert.deepEqual(diario, [], 'sem som, nada anda');
  c.som({ n: 0, audio: 'a' }); c.som({ n: 1, audio: 'b' }); c.som({ n: 2, audio: 'c' }); c.fim(); await volta(); assert.deepEqual(diario, ['fala a', 'plano']);
  await acaba(); assert.deepEqual(diario.slice(2), ['fala b', 'manifesto']); await acaba(); assert.deepEqual(diario.slice(4), ['fala c', 'doar']); await acaba(); assert.equal(diario.at(-1), 'fim');
});
test('o passo que chega com a frase já no ar acontece na hora', async () => {
  const { c, diario } = montar(); c.texto('Uma.', 0); c.som({ n: 0, audio: 'a' }); await volta(); c.passo({ faz: 'expandir' }); await volta(); assert.deepEqual(diario, ['fala a', 'expandir']);
});
test('a legenda acompanha a voz: cada frase aparece quando é dita', async () => {
  const vistas = [], { c, acaba } = montar({ mostrar: t => vistas.push(t) }); c.texto('Uma.', 0); c.texto('Duas.', 1); c.som({ n: 0, audio: 'a' }); c.som({ n: 1, audio: 'b' }); c.fim(); await volta(); assert.deepEqual(vistas, ['Uma.']); await acaba(); assert.deepEqual(vistas, ['Uma.', 'Duas.']);
  const lidas = [], x = montar({ mostrar: t => lidas.push(t) }); x.c.texto('Uma.'); x.c.texto('Duas.'); x.c.fim(); await volta(); assert.deepEqual(lidas, ['Uma.'], 'em silêncio, uma por vez'); await x.acorda(); assert.deepEqual(lidas, ['Uma.', 'Duas.']);
  const todas = [], y = montar({ mostrar: t => todas.push(t), pressa: () => true }); y.c.texto('Uma.'); y.c.texto('Duas.'); y.c.fim(); await volta(); assert.deepEqual(todas, ['Uma.', 'Duas.'], 'quem lê a conversa inteira não espera');
});
test('sem voz, o tempo de ler separa um passo do outro; e a voz que falha no meio não segura a tela', async () => {
  const { c, diario, acorda } = montar(); c.texto('Uma.'); c.passo({ lugar: 'plano' }); c.texto('Duas.'); c.passo({ lugar: 'doar' }); c.fim(); await volta(); assert.deepEqual(diario, ['plano']); await acorda(); assert.deepEqual(diario, ['plano', 'doar', 'fim']);
  const x = montar(); x.c.texto('Uma.', 0); x.c.passo({ lugar: 'plano' }); await volta(); assert.deepEqual(x.diario, []); x.c.som({ n: 0, falhou: true }); await volta(); assert.deepEqual(x.diario, ['plano']);
  assert.equal(LER(''), 0); assert.ok(LER('a'.repeat(500)) <= 6000);
});
test('quando a página inteira troca, ela espera a resposta toda e leva o que falta dizer, com o som', async () => {
  const { c, diario, acaba } = montar(); c.texto('Veja o Conselho.', 0); c.passo({ lugar: 'conselho' }); c.som({ n: 0, audio: 'a' }); await volta(); assert.deepEqual(diario, ['fala a']);
  c.texto('Aqui se vota.', 1); c.passo({ faz: 'fechar' }); await acaba(); assert.deepEqual(diario, ['fala a'], 'a resposta ainda não chegou toda'); c.som({ n: 1, audio: 'b' }); c.fim(); await volta();
  assert.deepEqual(diario[1], ['sai', 'conselho', [{ texto: 'Aqui se vota.', passos: [{ faz: 'fechar' }], audio: 'b' }]]); assert.equal(diario.length, 2);
  const outro = montar(); outro.c.continuar(diario[1][2]); await volta(); assert.deepEqual(outro.diario, ['fala b', 'fechar']); await outro.acaba(); assert.equal(outro.diario.at(-1), 'fim');
});
test('a pessoa tocou: nenhum passo mais, e a fala segue. Parar cala tudo', async () => {
  const { c, diario, acaba } = montar(); c.texto('Uma.', 0); c.passo({ lugar: 'plano' }); c.texto('Duas.', 1); c.passo({ lugar: 'conselho' }); c.som({ n: 0, audio: 'a' }); c.som({ n: 1, audio: 'b' }); c.fim(); await volta(); c.largar(); c.passo({ lugar: 'doar' }); await acaba(); await acaba(); assert.deepEqual(diario, ['fala a', 'plano', 'fala b', 'fim']);
  const x = montar(); x.c.texto('Uma.', 0); x.c.texto('Duas.', 1); x.c.som({ n: 0, audio: 'a' }); x.c.som({ n: 1, audio: 'b' }); await volta(); x.c.parar(); await x.acaba(); x.c.passo({ lugar: 'plano' }); assert.deepEqual(x.diario, ['fala a']); assert.equal(x.c.vivo, false);
});
test('a conversa guardada vence em meia hora, some quando se manda, e sem espaço vai sem o som', () => {
  const m = new Map(), s = { getItem: k => m.get(k) ?? null, setItem: (k, v) => { if (v.length > 400) throw new Error('cheio'); m.set(k, v); }, removeItem: k => m.delete(k) }, eu = { turnos: [{ de: 'pessoa', texto: 'Oi' }], voz: true, aberta: true };
  assert.equal(guardar(eu, 1000, s), true); assert.deepEqual(ler(2000, s).turnos, eu.turnos); assert.equal(ler(1000 + 31 * 60_000, s), null); assert.equal(m.size, 0, 'o que venceu é apagado');
  guardar({ ...eu, resto: [{ texto: 'Falta isto.', passos: [], audio: 'x'.repeat(900) }] }, 1000, s); assert.deepEqual(ler(1000, s).resto, [{ texto: 'Falta isto.', passos: [] }]); apagar(s); assert.equal(ler(1000, s), null); assert.equal(ler(0, null), null);
});
test('cena e página nunca ao mesmo tempo: a luz acaba, ele avisa, e só então a página muda', async () => {
  const faz = (o = {}) => { const d = []; let acabou; const luz = new Promise(ok => { acabou = ok; }); let acesa = false; const x = montar({ dormir: () => volta(5), mostrar: t => d.push(t.trim()), projetar: c => { acesa = true; d.push(`luz ${c}`); }, andar: async p => { d.push(`abre ${p.lugar}`); }, sair: p => d.push(`sai ${p.lugar}`), aoAcabar: () => d.push('fim'), antes: async () => { if (!acesa) return ''; d.push('espera'); await luz; acesa = false; return 'Vou mostrar.'; }, ...o }); return { ...x, d, acabou }; };
  const a = faz(); a.c.texto('Uma.', undefined, 'pacto'); a.c.texto('Duas.'); a.c.passo({ lugar: 'plano' }); a.c.fim(); await volta(90); assert.deepEqual(a.d, ['Uma.', 'luz pacto', 'espera'], 'a frase da página espera a luz'); a.acabou(); await volta(90); assert.deepEqual(a.d.slice(3), ['Vou mostrar.', 'Duas.', 'abre plano', 'fim']);
  const b = faz(); b.c.texto('Uma.', undefined, 'pacto'); b.c.passo({ lugar: 'plano' }); b.c.fim(); await volta(90); assert.deepEqual(b.d, ['Uma.', 'luz pacto', 'espera'], 'na mesma frase, a cena vem primeiro'); b.acabou(); await volta(90); assert.deepEqual(b.d.slice(3), ['Vou mostrar.', 'abre plano', 'fim']);
  const c = faz(); c.c.texto('Uma.', undefined, 'pacto'); c.c.texto('Duas.'); c.c.passo({ lugar: 'conselho' }); c.c.fim(); await volta(60); c.acabou(); await volta(90); assert.deepEqual(c.d.slice(3), ['Vou mostrar.', 'Duas.', 'sai conselho'], 'trocando a página inteira também, e o aviso vem uma vez só');
  const e = faz(); e.c.texto('Uma.'); e.c.passo({ lugar: 'plano' }); e.c.texto('Duas.', undefined, 'pacto'); e.c.fim(); await volta(90); assert.deepEqual(e.d, ['Uma.', 'abre plano', 'Duas.', 'fim'], 'com a página já aberta, nenhuma luz por cima, e sem luz ele não avisa');
  const g = faz(); g.c.texto('Uma.', undefined, 'pacto'); g.c.texto('Duas.'); g.c.passo({ lugar: 'plano' }); g.c.fim(); await volta(60); g.c.largar(); await volta(90); assert.deepEqual(g.d.slice(3), ['Duas.', 'fim'], 'a pessoa tomou a tela: a fala segue, e a página fica');
  const h = faz(); h.c.texto('Uma.', undefined, 'pacto'); h.c.texto('Duas.'); h.c.passo({ lugar: 'plano' }); await volta(60); h.c.parar(); h.acabou(); await volta(90); assert.deepEqual(h.d, ['Uma.', 'luz pacto', 'espera'], 'silêncio é silêncio');
});
test('a página que veio na mesma frase da cena espera a frase acabar, mesmo quando a marca chega com ele falando; sem som, o tempo de ler faz esse papel', async () => {
  const dorme = ms => new Promise(ok => setTimeout(ok, ms)), ate = async f => { for (let i = 0; i < 300 && !f(); i++) await dorme(5); };
  const monta = (falar, dormir) => { const d = []; return { d, c: compasso({ mostrar: t => d.push(t.trim()), falar, dormir, projetar: x => d.push(`luz ${x}`), antes: async () => { d.push('luz volta'); return 'Vou mostrar.'; }, andar: async p => d.push(`abre ${p.lugar}`), aoAcabar: () => d.push('fim') }) }; };
  let cala; const a = monta(() => new Promise(ok => { cala = ok; }), () => dorme(1)); a.c.texto('Uma.', 0, 'teia'); a.c.som({ n: 0, audio: 'x' }); await ate(() => cala); a.c.passo({ lugar: 'plano' }); a.c.fim(); await dorme(30); assert.deepEqual(a.d, ['Uma.', 'luz teia'], 'a cena corre enquanto ele fala'); cala(true); await ate(() => a.d.at(-1) === 'fim'); assert.deepEqual(a.d, ['Uma.', 'luz teia', 'luz volta', 'Vou mostrar.', 'abre plano', 'fim']);
  let leu; const b = monta(async () => false, () => new Promise(ok => { leu = ok; })); b.c.texto('Uma.', undefined, 'teia'); b.c.passo({ lugar: 'plano' }); b.c.fim(); await ate(() => leu); await dorme(20); assert.deepEqual(b.d, ['Uma.', 'luz teia'], 'dá tempo de ler'); const um = leu; leu = null; um(); await ate(() => leu); leu(); await ate(() => b.d.at(-1) === 'fim'); assert.deepEqual(b.d.slice(2), ['luz volta', 'Vou mostrar.', 'abre plano', 'fim']);
});
