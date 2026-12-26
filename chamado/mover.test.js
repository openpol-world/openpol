// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Neo moves, and the conversation and the light follow: nothing leaves the screen, and he does not stop on top of SOS, Quick exit, "I am in danger" or the contribute button
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { encaixe, livre, passo } from './mover.js'; import { vaga } from '../design/pecas/projecao/lugar.js'; import { medidaDoClipe } from '../design/pecas/projecao/projetor.js'; import { IDIOMAS } from '../idiomas/lista.js';
const TELAS = [{ L: 1440, A: 900, borda: 18, lado: 108 }, { L: 390, A: 844, borda: 15, lado: 92 }, { L: 360, A: 640, borda: 15, lado: 92 }, { L: 844, A: 390, borda: 18, lado: 108 }, { L: 320, A: 568, borda: 10, lado: 76 }], PARTES = [0, .25, .5, .75, 1];
const pontos = t => PARTES.flatMap(i => PARTES.map(j => ({ x: t.borda + i * (t.L - t.lado - 2 * t.borda), y: t.borda + j * (t.A - t.lado - 2 * t.borda) }))), caixa = (x, y, l, a) => ({ left: x, top: y, right: x + l, bottom: y + a }), cruza = (p, q) => p.left < q.right - .5 && p.right > q.left + .5 && p.top < q.bottom - .5 && p.bottom > q.top + .5;

test('a conversa nunca sai da tela nem cobre o rosto dele, em qualquer lugar e em qualquer tela', () => {
  for (const t of TELAS) for (const p of pontos(t)) for (const a of [60, 215, 390, 700]) for (const comeco of ['direita', 'esquerda']) {
    const e = encaixe({ ...t, ...p, l: 368, a, vao: 18, comeco }), onde = `${t.L}x${t.A} ${Math.round(p.x)},${Math.round(p.y)} ${a} ${comeco} ${e.onde}`; assert.ok(e.x >= t.borda - .5 && e.x + e.l <= t.L - t.borda + .5, onde); assert.ok(e.y >= t.borda - .5 && e.y + e.a <= t.A - t.borda + .5, onde);
    assert.ok(!cruza(caixa(e.x, e.y, e.l, e.a), caixa(p.x, p.y, t.lado, t.lado)), onde); assert.ok(e.l >= 200 && e.a >= Math.min(a, 190), `${onde}: ${e.l} por ${e.a}`);
  }
});
test('no alto ela abre para baixo, no canto direito abre para a esquerda, e em árabe e urdu começa pelo outro lado', () => {
  const t = TELAS[0], em = (i, j, comeco) => encaixe({ ...t, x: i ? t.L - t.lado - 18 : 18, y: j ? t.A - t.lado - 18 : 18, l: 368, a: 300, vao: 18, comeco }); assert.equal(em(0, 0).onde, 'direita'); assert.equal(em(0, 0).y, 18); assert.equal(em(1, 0).onde, 'esquerda'); assert.equal(em(1, 0).y, 18);
  const pe = em(1, 1); assert.equal(pe.onde, 'esquerda'); assert.equal(pe.y + pe.a, t.A - 18); assert.equal(encaixe({ ...t, x: 700, y: 400, l: 368, a: 300, vao: 18, comeco: 'esquerda' }).onde, 'esquerda'); assert.equal(encaixe({ ...t, x: 700, y: 400, l: 368, a: 300, vao: 18 }).onde, 'direita');
});
test('o que não se pode cobrir corta o alto e o pé da conversa', () => { const t = TELAS[1], e = encaixe({ ...t, x: 283, y: 15, l: 368, a: 500, vao: 18, teto: 80, chao: 600 }); assert.ok(e.y >= 80 && e.y + e.a <= 600);
  const f = encaixe({ ...t, x: 149, y: 15, l: 368, a: 215, vao: 18, teto: 180 }); assert.equal(f.onde, 'baixo'); assert.ok(f.y >= 180, 'com o SOS logo abaixo dele, ela começa depois do SOS'); });
test('no celular, segurar o dedo dele não solta o Neo no meio do caminho', () => assert.doesNotMatch(fs.readFileSync(new URL('./mover.js', import.meta.url), 'utf8'), /'lostpointercapture'/, 'trocar quem segura o dedo dispara este aviso, e ele cairia no primeiro passo'));
test('solto em cima do SOS ou do botão de contribuir, ele para ao lado, no lugar livre mais perto', () => {
  for (const t of TELAS) { const sos = caixa(t.L - 90, 8, 74, 44), broto = caixa(t.L - 86, t.A - 90, 64, 74), folga = 15; for (const p of pontos(t)) { const r = livre({ ...t, ...p, folga }, [sos, broto]), q = caixa(r.x, r.y, t.lado, t.lado); assert.ok(!cruza(q, sos) && !cruza(q, broto), `${t.L} ${p.x},${p.y}`); assert.ok(q.left >= t.borda && q.right <= t.L - t.borda && q.top >= t.borda && q.bottom <= t.A - t.borda); } }
  const t = TELAS[0]; assert.deepEqual(livre({ ...t, x: 400, y: 300, folga: 15 }, [caixa(1300, 8, 74, 44)]), { x: 400, y: 300 }, 'longe deles, fica onde a pessoa o pôs');
});
test('do número de telefone ele desvia se houver lugar; o SOS ele não cobre nunca', () => {
  const t = TELAS[2], base = { ...t, x: 15, y: 300, folga: 15 }, tel = caixa(20, 320, 200, 50), r = livre(base, [], [tel]); assert.ok(!cruza(caixa(r.x, r.y, t.lado, t.lado), tel)); const cheia = [caixa(0, 0, 360, 640)], sos = caixa(200, 8, 74, 44), s = livre({ ...base, x: 200, y: 15 }, [sos], cheia); assert.ok(!cruza(caixa(s.x, s.y, t.lado, t.lado), sos));
});
test('as setas andam, param na borda e pulam o que ele não cobre', () => {
  const t = { ...TELAS[0], folga: 15 }; assert.deepEqual(passo({ ...t, x: 400, y: 400 }, { dx: 1, dy: 0 }, []), { x: 424, y: 400 }); assert.deepEqual(passo({ ...t, x: 18, y: 400 }, { dx: -1, dy: 0 }, []), { x: 18, y: 400 }); assert.deepEqual(passo({ ...t, x: 30, y: 400 }, { dx: -1, dy: 0 }, []), { x: 18, y: 400 });
  const muro = caixa(560, 300, 60, 300), r = passo({ ...t, x: 430, y: 400 }, { dx: 1, dy: 0 }, [muro]); assert.ok(r.x > 430 && !cruza(caixa(r.x, r.y, t.lado, t.lado), muro)); let p = { x: 200, y: 400 }; for (let i = 0; i < 80; i++) p = passo({ ...t, ...p }, { dx: 1, dy: 0 }, [muro]); assert.equal(p.x, t.L - t.borda - t.lado, 'o muro não o prende');
});
test('a tela de luz nunca sai da tela, nunca cobre o Neo, e abre para o lado que tem lugar', () => {
  const cena = ({ largo, espaco }) => { const forma = largo < 700 ? 1 : 4 / 3, l = Math.min(largo * .88, 620, espaco * forma); return { l, a: l / forma }; }, cartaz = ({ largo, espaco }) => ({ l: Math.min(largo - 24, 560), a: Math.max(230, Math.min(espaco, 560)) });
  for (const t of TELAS) for (const p of pontos(t)) for (const [nome, quer] of [['cena', cena], ['cartaz', cartaz], ['clipe', medidaDoClipe]]) {
    const e = encaixe({ ...t, ...p, l: 368, a: 215, vao: 18 }), rosto = caixa(p.x, p.y, t.lado, t.lado), fala = caixa(e.x, e.y, e.l, e.a), v = vaga({ L: t.L, A: t.A, rosto, fala, quer }), q = caixa(v.x, v.y, v.l, v.a), onde = `${nome} ${t.L}x${t.A} ${Math.round(p.x)},${Math.round(p.y)}: ${v.onde} ${Math.round(v.l)}x${Math.round(v.a)}`;
    assert.ok(q.left >= 0 && q.right <= t.L + .5 && q.top >= 7.5 && q.bottom <= t.A + .5, onde); assert.ok(!cruza(q, rosto), onde); if (!v.apertada) assert.ok(!cruza(q, fala), onde); assert.ok(v.a >= 150 && v.l >= 150, onde);
  }
  const t = TELAS[0], no = (x, y) => vaga({ L: 1440, A: 900, rosto: caixa(x, y, 108, 108), quer: cena }).onde; assert.equal(no(18, 774), 'cima'); assert.equal(no(18, 18), 'baixo'); assert.equal(no(1314, 18), 'baixo'); assert.equal(no(1314, 396), 'esquerda'); assert.equal(no(18, 396), 'direita');
});
test('o botão tem nome nas 14 línguas, e nada fica guardado depois que a aba fecha', async () => {
  const nomes = new Set(); for (const { sigla } of IDIOMAS) { const { mover } = (await import(`../design/pecas/neocop.${sigla}.js`)).default; assert.match(mover ?? '', /NeoCOP/, `${sigla}: o mesmo nome da etiqueta e dos outros botões`); nomes.add(mover); } assert.equal(nomes.size, IDIOMAS.length);
  const codigo = fs.readFileSync(new URL('./mover.js', import.meta.url), 'utf8'); assert.doesNotMatch(codigo, /localStorage|document\.cookie|indexedDB|fetch\(|sendBeacon/); for (const e of ['.op-sos', '.ch-fim', '#sair', '.dg-perigo', '.ct-abre']) assert.ok(codigo.includes(e), e);
});
