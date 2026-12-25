// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The projection of NeoCOP can fail in every way, and the conversation never waits for it
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { luz } from './luz.js'; import { compasso } from './compasso.js';
const dorme = ms => new Promise(ok => setTimeout(ok, ms)), nunca = () => new Promise(() => {}), ate = async f => { for (let i = 0; i < 300 && !f(); i++) await dorme(10); }; // the machine may be slow: wait for it to happen, not for a fixed time
/** A make-believe screen of light. `x` changes what it does */
const tela = (x = {}) => { const diario = [], t = { frases: async () => ({ clipe: { depois: 'Voltei.' } }), cena: async n => { diario.push(n); return true; }, clipe: async o => { t.fim = o.aoFechar; diario.push('clipe'); return true; }, convite: async () => true, pausa: async () => true, fechar: () => diario.push('fecha'), ...x }; return { t, diario, m: { projetor: () => t } }; };
const nova = (buscar, o = {}) => luz({ peca: null, lingua: 'pt', raiz: '/', buscar, prazo: 40, inteiro: 60, ...o });
test('abre a cena pedida, e busca o programa uma vez só', async () => {
  const { diario, m } = tela(); let buscas = 0; const l = nova(async () => { buscas++; return m; }); assert.equal(buscas, 0, 'nada é buscado antes da primeira cena'); assert.equal(await l.cena('pacto'), true); assert.equal(await l.cena('teia'), true); assert.deepEqual([buscas, diario], [1, ['pacto', 'teia']]);
});
test('sem conexão, sem placa de vídeo, com erro ou com demora: devolve falso, no prazo, e tenta de novo na próxima', async () => {
  let vezes = 0; const { m } = tela(), cai = nova(async () => { if (!vezes++) throw new Error('rede'); return m; }); assert.equal(await cai.cena('pacto'), false); assert.equal(await cai.cena('pacto'), true, 'a conexão voltou');
  for (const cena of [async () => false, async () => { throw new Error('webgl'); }, () => { throw new Error('webgl'); }, nunca, async () => undefined]) assert.equal(await nova(async () => tela({ cena }).m).cena('pacto'), false);
  assert.equal(await nova(nunca).cena('pacto'), false); assert.equal(await nova(async () => ({ projetor() { throw new Error('x'); } })).cena('pacto'), false);
});
test('a cena que chega atrasada, ou depois de apagar, é fechada sem aparecer', async () => {
  const a = tela({ cena: async () => { await dorme(70); return true; } }), l = nova(async () => a.m); assert.equal(await l.cena('pacto'), false); await dorme(60); await ate(() => a.diario.at(-1) === 'fecha'); assert.equal(a.diario.at(-1), 'fecha');
  const b = tela({ cena: async () => { await dorme(20); return true; } }), k = nova(async () => b.m), espera = k.cena('pacto'); await dorme(5); k.apagar(); assert.equal(await espera, false); await ate(() => b.diario.at(-1) === 'fecha'); assert.equal(b.diario.at(-1), 'fecha');
  const c = tela(), j = nova(async () => { await dorme(15); return c.m; }), cedo = j.cena('pacto'); j.apagar(); assert.equal(await cedo, false); assert.deepEqual(c.diario, [], 'apagada antes de o programa chegar: nem abre');
  const d = tela({ fechar() { throw new Error('x'); } }), i = nova(async () => d.m); await i.cena('pacto'); assert.doesNotThrow(() => i.apagar());
});
test('o clipe segura a fala até fechar, uma vez por visita, e solta sozinho se ninguém avisar', async () => {
  const a = tela(), l = nova(async () => a.m, { inteiro: 5000 }); let volta = null; l.clipe().then(v => { volta = v; }); await ate(() => a.t.fim); assert.equal(volta, null, 'ainda tocando'); a.t.fim(); await ate(() => volta !== null); assert.equal(volta, 'Voltei.'); assert.equal(await nova(async () => tela({ frases: nunca }).m).clipe(), '', 'sem a frase da volta, segue calado'); assert.equal(l.visto, true); assert.equal(await l.clipe(), ''); assert.deepEqual(a.diario, ['clipe']);
  assert.equal(await nova(async () => tela().m).clipe(), 'Voltei.', 'sem aviso, segue no fim do prazo'); assert.equal(await nova(async () => tela({ clipe: async () => false }).m).clipe(), ''); assert.equal(await nova(async () => tela().m, { visto: true }).clipe(), '');
  const b = tela(), k = nova(async () => b.m, { inteiro: 5000 }), preso = k.clipe(); await ate(() => b.t.fim); k.apagar(); assert.equal(await preso, '', 'perigo ou fala nova: solta na hora, sem frase de volta'); assert.equal(b.diario.at(-1), 'fecha');
  const c = tela({ clipe: async o => { o.aoFechar(); return true; } }); assert.equal(await nova(async () => c.m, { inteiro: 5000 }).clipe(), 'Voltei.', 'fechou antes de a resposta chegar');
});
test('no compasso, a cena abre com a sua frase e ninguém espera por ela; o clipe espera a frase acabar', async () => {
  const diario = [], c = compasso({ mostrar: t => diario.push(t), dormir: () => dorme(1), projetar: x => { diario.push(`luz ${x}`); return nunca(); }, depois: Object.assign(async x => { diario.push(`abre ${x}`); await dorme(10); diario.push(`fecha ${x}`); return 'Voltei.'; }, { segura: x => x === 'clipe' }), aoAcabar: () => diario.push('fim') });
  c.texto('Uma.', undefined, 'pacto'); c.texto('Duas.'); c.texto('Três.', undefined, 'clipe'); c.fim(); await ate(() => diario.at(-1) === 'fim'); assert.deepEqual(diario, ['Uma.', 'luz pacto', 'Duas.', 'Três.', 'luz clipe', 'abre clipe', 'fecha clipe', ' Voltei.', 'fim']);
});
test('com a conversa parada no meio do clipe, nada mais é dito; e o clipe que falha não segura o resto', async () => {
  const monta = f => { const d = [], c = compasso({ mostrar: t => d.push(t), dormir: () => dorme(1), depois: Object.assign(f, { segura: () => true }), aoAcabar: () => d.push('fim') }); c.texto('Uma.', undefined, 'clipe'); c.texto('Duas.'); c.fim(); return { c, d }; };
  const a = monta(nunca); await ate(() => a.d.length); a.c.parar(); await dorme(20); assert.deepEqual(a.d, ['Uma.']); const b = monta(async () => { throw new Error('x'); }); await ate(() => b.d.at(-1) === 'fim'); assert.deepEqual(b.d, ['Uma.', 'Duas.', 'fim']);
  const s = monta(nunca); s.c.largar(); await ate(() => s.d.at(-1) === 'fim'); assert.deepEqual(s.d, ['Uma.', 'Duas.', 'fim'], 'quem mexeu na tela não é interrompido pelo clipe');
});
test('perigo, fala nova, toque para calar, Parar e erro apagam a luz', () => {
  const s = fs.readFileSync(path.join(import.meta.dirname, 'neocop.js'), 'utf8'), corpo = nome => s.slice(s.indexOf(`function ${nome}(`), s.indexOf('\n', s.indexOf(`function ${nome}(`) + (nome === 'enviar' ? 60 : 0)) + (nome === 'enviar' ? 120 : 0));
  for (const f of ['enviar', 'esquecer']) assert.match(corpo(f), /projecao\.apagar\(\)/, f); assert.match(corpo('tocou'), /includes\(agora\)\) \{ corta\(\);/); assert.match(s.slice(s.indexOf('function corta()')).split('\n  }')[0], /projecao\.encerrar\(\)/, 'corta: a cena acaba sem corte seco'); assert.match(s, /function perigo\(\) \{ esquecer\(\);/); assert.match(s, /aoFalhar\([^\n]*projecao\.apagar\(\)/); assert.match(s, /if \(r === 'convida'\) \{[^\n]*\n[^\n]*\n[^\n]*projecao\.pausa/, 'quem parece contar um ataque só vê os contatos');
});
test('antes de a página mudar, a luz termina: espera a que está abrindo, e sem nada aberto é na hora', async () => {
  const faz = (x = {}) => { const d = []; let aberta = null, solta; const m = { projetor: () => ({ get aberta() { return aberta; }, cena: async n => { await dorme(15); aberta = n; return true; }, terminar: () => { d.push('termina'); return new Promise(ok => { solta = () => { aberta = null; ok(); }; }); }, fechar() { d.push('fecha'); aberta = null; solta?.(); }, frases: async () => ({}), ...x }) }; return { d, l: nova(async () => m), solta: () => solta() }; };
  const a = faz(); assert.equal(await a.l.terminar(), false); a.l.cena('pacto'); const fim = a.l.terminar(); await ate(() => a.d.length); assert.deepEqual(a.d, ['termina']); a.solta(); assert.equal(await fim, true);
  const b = faz(); await b.l.cena('pacto'); const cedo = b.l.terminar(); await ate(() => b.d.length); b.l.apagar(); assert.equal(await cedo, false, 'apagada no meio: ninguém avisa nada');
});
test('a pessoa corta a fala dele: a cena acaba no quadro bonito, e o clipe fecha na hora', async () => {
  for (const [aberta, fim] of [['pacto', 'termina'], ['clipe', 'fecha'], [null, 'fecha']]) { const x = tela({ aberta, terminar: async () => { x.diario.push('termina'); } }), l = nova(async () => x.m); await l.cena('pacto'); l.encerrar(); await dorme(5); assert.equal(x.diario[1], fim, String(aberta)); }
});
