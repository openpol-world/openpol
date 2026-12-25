// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import test from 'node:test'; import assert from 'node:assert/strict';
import { Nucleo, sortearAberto, conferirSorteio } from './nucleo.js'; import { CASOS } from './exemplos.js';
const novo = o => { const n = new Nucleo(o); n.abrir(structuredClone(CASOS[0])); return [n, n.caso('caso-4812')]; };
const acao = (mais = {}) => ({ tipo: 'recurso', caso: 'caso-4812', prova: ['f1'], assinada: true, contraditorio: { resistiu: true }, ...mais });
test('dizer que a Perícia aprovou não basta: o Porteiro examina de novo', () => {
  const estragos = { contestado: c => { c.fatos[0].contestado = true; }, suspeito: c => { c.fatos[0].suspeito = true; }, futuro: c => { c.fatos[0].dia = 99; }, semOrigem: c => { delete c.fatos[0].origem; }, duplicado: c => { c.fatos.push({ ...c.fatos[0], texto: 'outro' }); } };
  { const [n] = novo(); assert.equal(n.pedir(acao()).liberada, true); assert.equal(n.pedir(acao({ prova: ['f1', 'f99'] })).liberada, false); }
  for (const [nome, estraga] of Object.entries(estragos)) { const [n, c] = novo(); estraga(c); assert.equal(n.pedir(acao()).liberada, false, nome); }
});
test('acusar pede hipótese sustentada pela mesma prova', () => {
  const [n, c] = novo(), juri = Array.from({ length: 7 }, (_, i) => ({ membro: 'm' + i, sorteado: true, voto: 'sim' })), a = acao({ tipo: 'acusacao', juri });
  assert.equal(n.pedir(a).liberada, false); c.hipoteses.push({ id: 'h2', texto: 'x', estado: 'sustentada', prova: ['f1'] }); assert.equal(n.pedir(a).liberada, true); c.hipoteses.at(-1).prova = ['f1', 'f2']; assert.equal(n.pedir(a).liberada, false);
});
test('ninguém confere o próprio fato', () => {
  const [n] = novo(), f = n.somarFato('caso-4812', { texto: 'A conta foi criada ontem.', origem: 'S-1', sinais: [{ tipo: 'conta', valor: 'x' }] }); assert.equal(f.confianca, 'a conferir'); assert.equal(n.pedir(acao({ prova: [f.id] })).liberada, false);
  assert.throws(() => n.conferirFato('caso-4812', f.id, { quem: 'S-1', como: 'eu vi' })); assert.throws(() => n.conferirFato('caso-4812', f.id, { quem: 'S-2' })); n.conferirFato('caso-4812', f.id, { quem: 'S-2', como: 'Li a página.' }); assert.equal(n.pedir(acao({ prova: [f.id] })).liberada, true);
  assert.throws(() => n.somarHipotese('caso-4812', { texto: 'x', quem: 'S-1', prova: ['f77'] }));
});
test('fato novo guarda os sinais, e o Diário aceita a hora do exemplo', async () => {
  const [n] = novo({ agora: () => new Date('2027-01-01T00:00:00Z') }), sinais = [{ tipo: 'conta', valor: 'exemplo-7731' }]; const [c] = n.fatoNovo({ sinais, texto: 'voltou' }); assert.deepEqual(c.fatos.at(-1).sinais, sinais);
  await n.diario.pronto(); assert.equal(n.diario.ler()[0].quando, '2027-01-01T00:00:00.000Z');
});
test('o sorteio aberto se refaz em casa, e mudar qualquer coisa aparece', async () => {
  const ids = Array.from({ length: 60 }, (_, i) => `S-${i}`), ata = await sortearAberto(ids, 7, 'semente pública'); assert.equal(new Set(ata.escolhidos).size, 7); assert.equal(await conferirSorteio(ata, [...ids].reverse()), true);
  assert.equal(await conferirSorteio({ ...ata, escolhidos: [...ata.escolhidos].reverse() }, ids), false); assert.equal(await conferirSorteio(ata, [...ids, 'S-intruso']), false); await assert.rejects(sortearAberto(['a', 'a'], 1, 's'));
});
