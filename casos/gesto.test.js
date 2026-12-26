// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import test from 'node:test'; import assert from 'node:assert/strict';
import { leitor, espera, daTecla, TETO } from './gesto.js';
/** Plays a queue of [millisecond, amount] and returns the steps taken; each step holds for `trava` */
const tocar = (fila, trava = 1500) => { const le = leitor(); let preso = -Infinity; const passos = []; for (const [t, q] of fila) { const p = le(q, t, t < preso); if (p) { passos.push(p); preso = t + trava; } } return passos; };
const embalo = (t0, q = 90, n = 160) => Array.from({ length: n }, (_, i) => [t0 + i * 14, Math.sign(q) * Math.max(1, Math.round(Math.abs(q) * Math.exp(-i / 40)))]);
test('um dente da roda é uma cena, e a roda disparada anda no passo do desenho', () => {
  assert.deepEqual(tocar([[0, 100]]), [1]); assert.deepEqual(tocar([[0, -100]]), [-1]);
  assert.deepEqual(tocar(Array.from({ length: 6 }, (_, i) => [i * 70, 100])), [1]); assert.equal(tocar(Array.from({ length: 45 }, (_, i) => [i * 70, 100])).length, 3);
});
test('o embalo do trackpad não vale outra cena, nem quando dura mais que o desenho', () => { assert.deepEqual(tocar(embalo(0)), [1]); assert.deepEqual(tocar([...embalo(0), ...embalo(3000)]), [1, 1]); assert.deepEqual(tocar([...embalo(0), ...embalo(3000, -90)]), [1, -1]); });
test('gesto feito enquanto a cena se forma não fica guardado', () => { assert.deepEqual(tocar([[0, 100], [900, 100], [2000, 100]]), [1, 1]); assert.deepEqual(tocar([[0, 100], ...embalo(1200)]), [1]); });
test('tremor do dedo não passa a cena', () => { assert.deepEqual(tocar([[0, 3], [400, -2], [900, 4]]), []); });
test('a espera cobre o desenho e a frase, com teto', () => { assert.equal(espera(1.4, .7), 1400); assert.equal(espera(.45, 1.5), 1500); assert.equal(espera(3.2, .7), TETO); });
test('as teclas de rolar valem um passo, e atalho do navegador não é tocado', () => { const k = (key, x = {}) => daTecla({ key, ...x }); assert.deepEqual([k('ArrowDown'), k('PageDown'), k(' '), k(' ', { shiftKey: true }), k('ArrowUp'), k('PageUp')], [1, 1, 1, -1, -1, -1]); assert.equal(k('Tab') || k('End') || k('ArrowUp', { altKey: true }) || k(' ', { ctrlKey: true }), 0); });
