// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The open sheets, which the page tells NeoCOP about: only names from the closed list reach the AI.
import test from 'node:test'; import assert from 'node:assert/strict';
import { conferirNeocop } from './atender.js';

const com = aqui => conferirNeocop({ lingua: 'pt', turnos: [{ de: 'pessoa', texto: 'oi' }], aqui }).aqui;

test('as folhas: só lugares da lista fechada, na ordem, as oito de cima; e nada a caminho da ajuda', () => {
  assert.deepEqual(com({ onde: 'doar', folhas: ['plano', 'cargos', 'doar'] }), { onde: 'doar', painel: undefined, aba: undefined, abas: undefined, selecionou: undefined, folhas: ['plano', 'cargos', 'doar'] });
  // an invented name, an address, the person's text, an object: none of that gets through
  assert.deepEqual(com({ onde: 'plano', folhas: ['plano', 'https://mau.example', 'ele vai me matar', '__proto__', 'constructor', 7, null, { lugar: 'doar' }, 'cargos'] }).folhas, ['plano', 'cargos']);
  // a place of help is never a sheet, and with the person at a place of help there are no sheets
  assert.deepEqual(com({ onde: 'plano', folhas: ['plano', 'sos', 'delegacia', 'negocio', 'doar'] }).folhas, ['plano', 'doar']);
  for (const ajuda of ['sos', 'delegacia', 'negocio']) assert.equal(com({ onde: ajuda, folhas: ['plano', 'doar'] }).folhas, undefined, ajuda);
  // more than eight: the top ones stay
  const muitas = ['inicio', 'portas', 'contatos', 'central', 'academia', 'conselho', 'teia', 'forja', 'manifesto', 'plano']; assert.deepEqual(com({ onde: 'plano', folhas: muitas }).folhas, muitas.slice(-8));
  // without sheets, or with the wrong shape, the field does not exist
  for (const torto of [undefined, [], 'plano', { 0: 'plano' }, ['nada-disso']]) assert.equal(com({ onde: 'plano', folhas: torto }).folhas, undefined, JSON.stringify(torto)); assert.equal(com({ folhas: ['x'] }), null);
});
