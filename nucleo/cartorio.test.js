// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import test from 'node:test'; import assert from 'node:assert/strict';
import { Nucleo } from './nucleo.js'; import { Cartorio } from './cartorio.js'; import { CASOS } from './exemplos.js';
const um = () => { const n = new Nucleo(); n.abrir(structuredClone(CASOS[0])); return [n, new Cartorio(n), 'caso-4812']; };
const eu = { quem: 'S-0417', motivo: 'Estou de guarda.' }, vitima = 'quem foi atacado';
test('cada janela mostra só o que é seu, e campo novo nasce fechado', () => {
  const [n, k, id] = um(); Object.assign(n.caso(id), { segredo: 'nome dela', relato: 'escreva para ela@exemplo.invalid' });
  const s = k.ver(id, 'sentinela', eu); assert.equal('segredo' in s, false); assert.equal(s.relato, 'escreva para [guardado no Cofre]'); assert.ok(s.ganchos.every(g => !('valor' in g)));
  assert.ok(k.ver(id, 'ia', eu).ganchos.every(g => g.valor)); assert.deepEqual(Object.keys(k.ver(id, 'publico')), ['numero', 'dia', 'estado', 'crime']); assert.equal(k.ver(id, vitima).segredo, 'nome dela');
});
test('ninguém vê em segredo, e janela inventada não abre', async () => {
  const [n, k, id] = um(); assert.throws(() => k.ver(id, 'sentinela')); assert.throws(() => k.ver(id, 'toString', eu)); k.ver(id, 'sentinela', eu); await n.diario.pronto();
  assert.deepEqual(k.quemViu(id).map(l => [l.quem, l.motivo]), [['S-0417', 'Estou de guarda.']]);
});
test('remeter pede setor e motivo, e fica na história', () => {
  const [n, k, id] = um(); assert.throws(() => k.remeter(id, 'pericia')); assert.throws(() => k.remeter(id, 'corregedoria', eu));
  k.remeter(id, 'pericia', eu); assert.equal(n.caso(id).setor, 'pericia'); assert.match(n.caso(id).passos.at(-1).texto, /Perícia/);
});
test('guardar e abrir de novo devolve o mesmo caso e o mesmo Diário', async () => {
  const [n, k, id] = um(); k.remeter(id, 'pericia', eu); const g = JSON.parse(JSON.stringify(await k.guardar(id))), m = new Nucleo();
  const { situacao } = await Cartorio.restaurar(g, m); assert.equal(situacao.inteiro, true); await m.diario.pronto(); assert.deepEqual(m.caso(id), n.caso(id)); assert.deepEqual(m.diario.ler(), n.diario.ler());
  await m.diario.anotar({ quem: 'a', oque: 'b' }); assert.equal((await m.diario.conferir()).inteiro, true);
  assert.equal(m.fatoNovo({ sinais: [{ tipo: 'conta', valor: 'exemplo-7731' }], texto: 'voltou' }).length, 1);
});
test('Diário mexido abre, mas avisa em que linha', async () => {
  const [, k, id] = um(); k.remeter(id, 'pericia', eu); const g = await k.guardar(id); g.diario[1].motivo = 'outro'; assert.deepEqual((await Cartorio.restaurar(g, new Nucleo())).situacao, { inteiro: false, linha: 2 });
});
test('só quem foi atacado pausa, encerra e reabre; ninguém gasta força num caso parado', () => {
  for (const [verbo, estado] of [['pausar', 'pausado'], ['encerrar', 'encerrado']]) {
    const [n, k, id] = um(), s = { id: 'S-1', sentinela: true }; assert.throws(() => n[verbo](id, 'OpenPOL')); n[verbo](id, vitima); assert.equal(n.caso(id).estado, estado);
    assert.equal(n.turno({}).length, 0); assert.throws(() => n.darForca(s, id)); assert.equal(n.parcela(s), 1); assert.throws(() => k.remeter(id, 'pericia', eu));
    assert.equal(n.fatoNovo({ sinais: [{ tipo: 'conta', valor: 'exemplo-7731' }], texto: 'x' }).length, 0); assert.equal(n.pedir({ tipo: 'orientar', caso: id }).liberada, false);
    assert.throws(() => n.reabrir(id, 'OpenPOL')); n.reabrir(id, vitima); assert.equal(n.caso(id).estado, 'acao'); assert.equal(n.pedir({ tipo: 'orientar', caso: id }).liberada, true);
  }
});
test('o que voltou a acontecer reabre o caso solucionado', () => { const [n, , id] = um(); n.solucionar(id, vitima); n.reabrir(id, vitima, 'Voltou a acontecer.'); assert.equal(n.caso(id).estado, 'acao'); assert.throws(() => n.reabrir(id, vitima)); });
