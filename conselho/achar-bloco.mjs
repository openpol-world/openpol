// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Finds the block for a draw: node conselho/achar-bloco.mjs 2027-03-01T00:00:00Z   (the time the vote ended)
// Checks two independent sites. It only asks about blocks: nothing of yours is sent.
import { blocoDoSorteio, buscarBlocos } from './bloco.js';
const fim = Date.parse(process.argv[2]) / 1000;
if (!Number.isFinite(fim)) { console.error('Diga a hora em que a votação terminou, como 2027-03-01T00:00:00Z.'); process.exit(1); }
const achados = [];
for (const site of ['https://mempool.space/api', 'https://blockstream.info/api']) {
  try { const b = blocoDoSorteio(await buscarBlocos(fim, { site }), fim); achados.push(b.id); console.log(`${new URL(site).host}: bloco ${b.altura}, ${b.id}`); }
  catch (e) { console.log(`${new URL(site).host}: ${e.message}`); }
}
if (achados.length < 2 || new Set(achados).size > 1) { console.error('Os dois sites não confirmaram o mesmo bloco. Não use este número ainda.'); process.exitCode = 1; }
