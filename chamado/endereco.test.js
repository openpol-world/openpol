// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The vault address: right checksum and the same everywhere. One swapped letter sends the money into nothing.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { PUBLICACAO, COFRE } from './publicacao.js'; import { paginas } from './gerar.mjs';
const raiz = path.join(import.meta.dirname, '..'), LETRAS = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l', c = COFRE, aberto = !!PUBLICACAO.cofre;
function confere(e) {
  if (!/^bc1q[02-9ac-hj-np-z]{58}$/.test(e)) return false; const v = [...e.slice(3)].map(l => LETRAS.indexOf(l)); let s = 1;
  for (const x of [3, 3, 0, 2, 3, ...v]) { const t = s >>> 25; s = (s & 0x1ffffff) << 5 ^ x; [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3].forEach((g, i) => { if (t >> i & 1) s ^= g; }); } return s === 1;
}
const EXEMPLO = 'bc1qrp33g0q5c5txsp9arysrx4k6zdkfs4nce4xj0gdcccefvpysxf3qccfmv3';
test('a conta aceita o exemplo público e recusa qualquer letra trocada', () => {
  assert.ok(confere(EXEMPLO)); for (const e of [EXEMPLO, c?.endereco].filter(Boolean)) for (let i = 4; i < e.length; i++) { const outra = LETRAS[(LETRAS.indexOf(e[i]) + 1) % 32]; assert.equal(confere(e.slice(0, i) + outra + e.slice(i + 1)), false, `letra ${i}`); }
});
const estranhos = s => [...s.replace(/'sha256-[A-Za-z0-9+/]{43}='/g, '').matchAll(/\bbc1[a-z0-9]{20,}/gi)].map(([e]) => e);
test('a busca ignora só o código de segurança da página, e acha qualquer endereço', () => {
  const codigo = `'sha256-abc/Bc18M3uaA8${'x'.repeat(29)}='`; assert.equal(codigo.length, 53); assert.deepEqual(estranhos(`script-src 'self' ${codigo}`), []);
  for (const s of [EXEMPLO, EXEMPLO.toUpperCase(), `Bc1${EXEMPLO.slice(3)}`, `sha256-${EXEMPLO}`, `${codigo} ${EXEMPLO}`]) assert.equal(estranhos(s).length, 1, s);
});
test('a soma do endereço do cofre confere', () => { if (c) for (const e of [c.endereco, ...(c.outros ?? [])]) assert.ok(confere(e), e); });
test('o endereço é o mesmo em toda parte, e nenhum outro aparece', async () => {
  const nossos = new Set([c?.endereco, ...(c?.outros ?? []), EXEMPLO]), achados = {}; const feitas = await paginas();
  const olha = (f, s) => { for (const e of estranhos(s)) { assert.ok(nossos.has(e), `${f}: endereço estranho, ${e}`); (achados[f] ??= new Set()).add(e); } };
  (function anda(p) { for (const d of fs.readdirSync(path.join(raiz, p), { withFileTypes: true })) { const f = p ? `${p}/${d.name}` : d.name; if (d.isDirectory()) { if (!['.git', 'site', 'node_modules'].includes(f)) anda(f); } else if (/\.(md|yml|js|mjs|html|css|json|svg|txt)$/.test(f)) olha(f, fs.readFileSync(path.join(raiz, f), 'utf8')); } })('');
  for (const [f, s] of Object.entries(feitas)) if (typeof s === 'string') olha(f, s);
  // With the vault closed, no screen shows the address. In an emergency, one word in publicacao.js has to be enough
  for (const f of ['oficial/index.html', 'pt/oficial/index.html', 'doar/index.html', 'pt/doar/index.html']) assert.equal(!!achados[f]?.has(c.endereco), aberto, `${f}: ${aberto ? 'falta' : 'sobra'} o endereço`);
  for (const f of ['README.md', 'README.pt.md', 'GOVERNANCE.md', 'SUPPORT.md']) { assert.ok(!achados[f], `${f}: o endereço fica no site, na página Doar`); assert.match(fs.readFileSync(path.join(raiz, f), 'utf8'), /doar\/#dinheiro/, f); }
});
