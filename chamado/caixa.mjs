// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Reads the public bitcoin record and writes the accounts: node chamado/caixa.mjs publicar/chamado/livro.js
// Read only: it holds no key and cannot move the money. With the vault closed, it requests nothing from anyone.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { PUBLICACAO } from './publicacao.js';
const LEITORES = ['https://mempool.space/api', 'https://blockstream.info/api'];
/** `nossos`: the vault addresses. `registros`: what the public reader returns. Change goes back to the vault and is not income. */
export function livro(nossos, registros, lido) {
  const meu = new Set(nossos), soma = l => l.filter(x => meu.has(x?.scriptpubkey_address)).reduce((s, x) => s + x.value, 0), unicos = [...new Map(registros.map(t => [t.txid, t])).values()];
  const linhas = unicos.map(t => ({ id: t.txid, quando: t.status?.confirmed ? new Date(t.status.block_time * 1000).toISOString() : null, valor: soma(t.vout) - soma(t.vin.map(v => v.prevout)) })).filter(l => l.valor).sort((a, b) => (b.quando ?? '9').localeCompare(a.quando ?? '9') || a.id.localeCompare(b.id));
  const so = linhas.filter(l => l.quando); // what is not confirmed yet is shown, but not added to the total
  return { lido, esperando: linhas.filter(l => !l.quando).reduce((s, l) => s + l.valor, 0), entrou: so.filter(l => l.valor > 0).reduce((s, l) => s + l.valor, 0), saiu: 0 - so.filter(l => l.valor < 0).reduce((s, l) => s + l.valor, 0), linhas };
}
export async function registrosDe(endereco, busca = fetch) {
  let erro; for (const leitor of LEITORES) try {
    const pega = async c => { const r = await busca(`${leitor}/address/${endereco}/txs${c}`); if (!r.ok) throw new Error(`${leitor}: ${r.status}`); return r.json(); };
    const todos = await pega(''); let ultimos = todos.filter(t => t.status?.confirmed);
    while (ultimos.length >= 25) { ultimos = await pega(`/chain/${ultimos.at(-1).txid}`); todos.push(...ultimos); }
    return todos;
  } catch (e) { erro = e; }
  throw erro;
}
export async function cotacao(busca = fetch) {
  try { const r = await busca(`${LEITORES[0]}/v1/prices`), x = r.ok && await r.json(); return x?.USD > 0 ? { dolar: x.USD, quando: new Date(x.time * 1000).toISOString() } : null; } catch { return null; }
}
export async function escrever(arquivo, cofre = PUBLICACAO.cofre, busca = fetch) {
  if (!cofre) return null; const nossos = [cofre.endereco, ...(cofre.outros ?? [])], todos = []; for (const e of nossos) todos.push(...await registrosDe(e, busca));
  const l = { ...livro(nossos, todos, new Date().toISOString()), cotacao: await cotacao(busca) }; fs.writeFileSync(arquivo, `// Escrito por chamado/caixa.mjs, a partir do registro público do bitcoin\nexport const LIVRO = ${JSON.stringify(l, null, 1)};\n`); return l;
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) { const l = await escrever(process.argv[2]); console.log(l ? `Caixa lido: ${l.linhas.length} linhas.` : 'O cofre está fechado. O caixa segue em zero.'); }
