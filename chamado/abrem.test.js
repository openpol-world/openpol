// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Checks the sum of the fitting of the sheets and the name of each address. What is on the screen is seen in the browser; here is the arithmetic.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { paginaDe, encaixe, paraAbrir, vaiNaPilha, DIZ } from './abrem.js';
const codigo = fs.readFileSync(new URL('./painel.js', import.meta.url), 'utf8'), estilo = fs.readFileSync(new URL('./painel.css', import.meta.url), 'utf8');
/** Where each sheet appears on the screen with sheet `i` open: its edge, counted in points from the start of the track. It is what the browser does with `position: sticky` */
function bordas(n, vagas, i, largo = 1000, lombada = 54) {
  const c = encaixe(n, vagas), rolo = paraAbrir(i, c, largo, lombada); let mora = 0;
  return c.map(({ antes, depois }, j) => { const x = mora - rolo; mora += largo - antes * lombada; return { x: Math.min(Math.max(x, antes * lombada), largo - depois * lombada), antes, depois, j }; });
}
test('com qualquer folha aberta, ela ocupa o seu lugar e as outras mostram só a lombada', () => {
  for (const vagas of [1, 4]) for (let n = 1; n <= 9; n++) for (let i = 0; i < n; i++) {
    const b = bordas(n, vagas, i), diz = `${n} folhas, ${vagas} lombadas, aberta a ${i}`; assert.equal(b[i].x, b[i].antes * 54, `${diz}: a aberta começa logo depois das lombadas`);
    for (const f of b.slice(0, i)) assert.equal(f.x, f.antes * 54, `${diz}: a ${f.j} está guardada na borda`); for (const f of b.slice(i + 1)) assert.equal(f.x, 1000 - f.depois * 54, `${diz}: a ${f.j} espera do outro lado`);
    if (i === n - 1 && i) assert.equal(b[i].x - b[i - 1].x, 54, `${diz}: a de baixo tem a lombada à vista`); assert.ok(b[i].antes <= vagas && b.at(-1).depois <= vagas, `${diz}: nunca mais lombadas do que cabem`);
  }
});
test('no celular expandido não há lombada, e a folha toma a tela', () => { for (let n = 1; n <= 5; n++) assert.deepEqual(bordas(n, 0, n - 1).at(-1).x, 0); });
test('cada endereço tem um nome só, e o de outra língua não é daqui', () => {
  assert.equal(paginaDe('/pt/plano/', '/pt/', '/'), 'plano'); assert.equal(paginaDe('/pt/plano/index.html', '/pt/', '/'), 'plano'); assert.equal(paginaDe('/pt/', '/pt/', '/'), ''); assert.equal(paginaDe('/pt/voz/abertura/', '/pt/', '/'), 'voz/abertura'); assert.equal(paginaDe('/design/guia.html', '/pt/', '/'), 'design/guia.html');
  for (const fora of ['/es/plano/', '/plano/', '/', '/pt/outra/', '/pt/design/guia.html']) assert.equal(paginaDe(fora, '/pt/', '/'), null, fora); assert.equal(paginaDe('/pt/plano/', '/'), null); assert.equal(paginaDe('/plano/', '/'), 'plano'); assert.ok(!vaiNaPilha(null));
});
test('a moldura nunca muda de lugar na página, e o SOS está no alto de toda folha', () => {
  assert.equal(codigo.match(/insertBefore\(/g).length, 1); assert.match(codigo, /if \(!nova\[i\]\.d\.isConnected\) \{ trilho\.insertBefore/, 'só entra no trilho a folha que ainda não está nele: mudar uma moldura de lugar recarrega a página dela'); assert.doesNotMatch(codigo, /moveBefore|\.append\(\.\.\.pilha|replaceChildren\(\.\.\.pilha/);
  assert.match(codigo, /el\('a\.op-botao\.op-sos', \{ href: `\$\{raizDaqui\}porta\/#sos`/); assert.match(estilo, /position: sticky/); assert.match(estilo, /prefers-reduced-motion/);
});
test('nenhuma folha fica vazia: nasce com o nome, e se a página não vem há um link que a abre inteira, em toda língua', () => {
  for (const [l, d] of Object.entries(DIZ)) { assert.ok(d.pagina, l); assert.ok(fs.readFileSync(new URL(`./publicos.${l}.js`, import.meta.url), 'utf8').includes(`abrir: '${d.pagina}'`), `${l}: a mesma frase que o site já diz`); }
  assert.match(codigo, /if \(vestir\(p\)\) revelar\(p\); else falhou\(p\);/); assert.match(codigo, /p\.relogio = setTimeout\(\(\) => \{ p\.saida\.hidden = false; \}, 8000\)/); assert.match(codigo, /criar\(u\.href, nomeDe\(u, a\)\)/);
});
test('nada entra numa moldura sem ser página nossa, venha o pedido de onde vier', () => {
  assert.equal(codigo.match(/[^.\w]criar\(/g).length, 3, 'a função, o link e a volta pelo histórico'); assert.match(codigo, /if \(!nossa\(u\)\) return;\n?\s*const p = criar|if \(!nossa\(u\)\) return;[^]{0,400}const p = criar/); assert.match(codigo, /!mortas\.has\(x\.id\) && nossa\(x\.url\)/); assert.match(codigo, /p = aberta\(\); if \(!nossa\(u\)\) return;/);
});
