// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Opens OpenPOL on your computer: node servir.mjs [porta] [page to open]
import http from 'node:http'; import fs from 'node:fs/promises'; import path from 'node:path'; import { spawn, exec } from 'node:child_process';
const raiz = import.meta.dirname, porta = +(process.argv[2] ?? process.env.PORT ?? 4180);
const TIPO = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.wav': 'audio/wav' };
let feitas = 0, fazendo = null;
// Here the visit counter points to this computer: looking at the site at home never talks to the real counter.
async function refazer() {
  const casas = (await fs.readdir(raiz, { withFileTypes: true })).filter(d => d.isDirectory() && !/^(\.|(site|publicar|divulgacao|node_modules)$)/.test(d.name)).map(d => path.join(raiz, d.name));
  const nomes = (await Promise.all(casas.map(async c => (await fs.readdir(c, { recursive: true })).filter(f => /\.m?js$|index\.html$/.test(f)).map(f => path.join(c, f))))).flat(), novo = Math.max(...(await Promise.all(nomes.map(f => fs.stat(f)))).map(s => s.mtimeMs));
  if (novo > feitas) { feitas = novo; await new Promise(ok => spawn(process.execPath, [path.join(raiz, 'chamado/gerar.mjs')], { stdio: 'inherit', env: { OPENPOL_CONTAGEM: `http://localhost:${porta}`, ...process.env } }).on('close', ok)); }
}
const paginasEmDia = () => fazendo ??= refazer().finally(() => { fazendo = null; });
http.createServer(async (q, r) => {
  try {
    const p = decodeURIComponent(new URL(q.url, 'http://x').pathname), dentro = path.relative(raiz, path.join(raiz, p)), ePagina = /(\/|\/[^./]*|\.html)$/.test(p);
    if (dentro.startsWith('..') || path.isAbsolute(dentro) || dentro.split(path.sep).some(x => x.startsWith('.'))) throw 0;
    if (ePagina) await paginasEmDia();
    for (const casa of ePagina ? [path.join(raiz, 'site'), raiz] : [raiz, path.join(raiz, 'site')]) {
      let f = path.join(casa, p); const s = await fs.stat(f).catch(() => null); if (!s) continue;
      if (s.isDirectory()) { if (!p.endsWith('/')) return r.writeHead(302, { location: `${q.url.split('?')[0]}/` }).end(); f = path.join(f, 'index.html'); }
      const c = await fs.readFile(f).catch(() => null); if (c) return r.writeHead(200, { 'content-type': TIPO[path.extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-store' }).end(c);
    }
    throw 0;
  } catch { r.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Não encontrado'); }
}).listen(porta, '127.0.0.1', () => { console.log(`OpenPOL em http://localhost:${porta}`); if (process.argv[3]) exec(`start "" "http://localhost:${porta}${process.argv[3]}"`); });
