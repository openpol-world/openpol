// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Makes the file to paste into Cloudflare: the server and, if present, the phone panel inside it.
import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
const LUGAR = 'const PAINEL = null;';
export function juntar(servidor, painel) { if (servidor.split(LUGAR).length !== 2) throw new Error('não achei o lugar do painel em servidor.js'); return painel ? servidor.replace(LUGAR, () => `const PAINEL = ${JSON.stringify({ html: painel.html, cabecalhos: painel.cabecalhos })};`) : servidor; }
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [saida, html, cabecalhos] = process.argv.slice(2); if (!saida) { console.error('Diga o arquivo de saída.'); process.exit(1); }
  const tudo = juntar(fs.readFileSync(new URL('servidor.js', import.meta.url), 'utf8').replaceAll('\r', ''), html ? { html: fs.readFileSync(html, 'utf8'), cabecalhos: JSON.parse(fs.readFileSync(cabecalhos, 'utf8')) } : null);
  fs.writeFileSync(saida, tudo); console.log(`Pronto: ${saida}, ${Math.round(tudo.length / 1024)} KB${html ? ', com o painel' : ', sem o painel'}.`);
}
