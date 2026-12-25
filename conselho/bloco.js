// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Where the draw number comes from: the identity of the first bitcoin block mined after the vote ends, a rule set before the vote.
// Nobody knows this number beforehand, and anyone finds the same block afterwards.
// The time that counts is the median of the last eleven blocks. A block's time is written only by its miner and may be ahead; the median does not go backwards.
// The limit: a miner could throw away a block to change the draw. It is expensive and gains little, but it is not impossible.
export const BLOCO = Object.freeze({ confirmacoes: 6, porPagina: 10 });
const HASH = /^[\da-f]{64}$/;

export function blocoDoSorteio(blocos, fim) {
  const fila = [...blocos].sort((a, b) => a.height - b.height), i = fila.findIndex(b => b.mediantime > fim);
  if (fila.some((b, k) => !HASH.test(b.id) || (k && (b.height !== fila[k - 1].height + 1 || b.previousblockhash !== fila[k - 1].id)))) throw new Error('Os blocos precisam estar em sequência, sem faltar nenhum.');
  if (i < 0) throw new Error('O bloco do sorteio ainda não foi minerado.');
  if (i === 0) throw new Error('Falta o bloco de antes, para provar que este é o primeiro.');
  if (fila.length - i < BLOCO.confirmacoes) throw new Error(`Espere ${BLOCO.confirmacoes} blocos, contando com o do sorteio. Antes disso, ele ainda pode mudar.`);
  return { altura: fila[i].height, id: fila[i].id, hora: fila[i].mediantime };
}

export async function buscarBlocos(fim, { busca = fetch, site = 'https://mempool.space/api', agora = Date.now() / 1000 } = {}) {
  const pega = async c => { const r = await busca(site + c); if (!r.ok) throw new Error(`O registro público respondeu ${r.status}.`); return r.json(); };
  const topo = await pega('/blocks/tip/height'), pagina = h => pega(`/blocks/${h}`), pulo = BLOCO.porPagina - 1;
  let h = Math.min(topo, Math.max(pulo, topo - Math.floor((agora - fim) / 600)));
  for (let n = 0; n < 200; n++) {
    const p = await pagina(h), novo = p[0], velho = p.at(-1);
    if (velho.mediantime > fim) { h = velho.height; continue; }
    if (novo.mediantime <= fim) { if (h >= topo) throw new Error('O bloco do sorteio ainda não foi minerado.'); h = Math.min(topo, h + pulo); continue; }
    if (h >= topo) return p;
    const mais = await pagina(Math.min(topo, h + pulo)), tem = new Set(p.map(b => b.height)); return [...mais.filter(b => !tem.has(b.height)), ...p];
  }
  throw new Error('Não achei o bloco do sorteio.');
}
