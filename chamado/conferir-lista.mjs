// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Checks the creation date of each account on the voters list: node chamado/conferir-lista.mjs
// Asks only what GitHub already shows to anyone. With an empty list, it asks nothing.
import { pathToFileURL } from 'node:url';
import { LISTA } from './lista.js';
import { VOTO, REPETE } from '../conselho/marco.js';
import { FRENTES } from './frentes.pt.js'; import { todas } from './tarefas.js';
const TAREFAS = new Set(todas(FRENTES).map(t => t.id));

/** The public account that speaks for the elders. While a team has fewer than three people, they agree and accept, and outsiders cannot check it was two. See GOVERNANCE.md. */
export const ANCIOES = 'openpol-founder';
const mesma = (a, b) => a.toLowerCase() === b.toLowerCase(), HORAS = h => Number.isInteger(h * 2) && h > 0;
/** Checked without asking anyone: each work states delivery, hours, who agreed, who accepted, reason and day, by three different people; one payment counts for one person only. */
export function conferirRegras(lista) {
  const erros = [], visto = new Map();
  for (const p of lista) {
    const diz = x => erros.push(`${p.id}: ${x}`), partes = new Set();
    for (const t of p.trabalhos ?? []) {
      if (t.tarefa ? !TAREFAS.has(t.tarefa) : String(t.oque ?? '').trim().length < 10) diz('falta dizer qual tarefa de TAREFAS.md foi feita, ou o que foi entregue.');
      if (!HORAS(t.horas) && !REPETE.includes(t.tarefa)) diz('faltam as horas combinadas, de meia em meia.');
      if (!t.combinou || !t.aceito || !t.dia || String(t.motivo ?? '').trim().length < 10) diz('cada trabalho aceito tem quem combinou as horas, quem aceitou, o motivo e o dia.');
      else if (mesma(t.aceito, p.id) || mesma(t.combinou, p.id)) diz('ninguém combina nem aceita sozinho o próprio trabalho.');
      else if (mesma(t.combinou, t.aceito) && !mesma(t.aceito, ANCIOES)) diz('quem combinou as horas não aceita o trabalho.');
      if (t.parte) { const q = `${t.tarefa ?? t.oque} ${t.parte}`; if (partes.has(q)) diz('a mesma parte de um trabalho não conta duas vezes.'); partes.add(q); }
    }
    if (p.maquina) diz('emprestar máquina só conta quando houver o primeiro treino.');
    for (const d of p.doou ?? []) {
      if (!Number.isInteger(d.horas) || d.horas < 0) diz('faltam as horas da doação, como estão no aviso.');
      if (!/^[\da-f]{64}$/.test(d.envio ?? '')) diz('falta o envio da doação, como está no registro público.');
      for (const x of [d.envio, d.onde].filter(Boolean)) { if (visto.has(x)) diz(`a doação já contou para ${visto.get(x)}.`); else visto.set(x, p.id); }
    }
    for (const x of p.pausas ?? []) if (!(Date.parse(x.ate) > Date.parse(x.de)) || Date.parse(x.ate) - Date.parse(x.de) > VOTO.pausa * 864e5) diz('a pausa tem começo e fim, e dura até um ano.');
  }
  return erros;
}

export async function conferir(lista, busca = fetch) {
  const erros = conferirRegras(lista), senha = process.env.GITHUB_TOKEN;
  for (const p of lista) {
    const r = await busca(`https://api.github.com/users/${encodeURIComponent(p.id)}`, { headers: senha ? { authorization: `Bearer ${senha}` } : {} });
    if (!r.ok) { erros.push(`${p.id}: o GitHub respondeu ${r.status}.`); continue; }
    const nasceu = String((await r.json()).created_at).slice(0, 10);
    if (nasceu !== p.criada) erros.push(`${p.id}: a lista diz ${p.criada}, e o GitHub diz ${nasceu}.`);
  }
  return erros;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const erros = await conferir(LISTA);
  console.log(erros.length ? erros.join('\n') : `${LISTA.length} contas conferidas, todas certas.`);
  if (erros.length) process.exitCode = 1;
}
