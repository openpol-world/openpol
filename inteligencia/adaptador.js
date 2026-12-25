// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The socket for an open AI model. Only the shape: there is no network, address or key here.
// The model only suggests. The rules, the right of reply, the Gatekeeper and people decide.
// A model that lies, hangs, obeys the criminal or talks about people loses its turn, and the engine goes on without it.
import { falaDePessoa } from './recusa.js';
export const SEM_MODELO = Object.freeze({ nome: 'regras', versao: '1', sugerir: async () => [] });
const curto = (t, n = 280) => typeof t === 'string' && t.trim().length > 8 && t.length <= n;

export function peneirar(sugestoes, fatos) {
  const existe = new Set(fatos.map(f => f.id)), fica = [], fora = [];
  for (const s of Array.isArray(sugestoes) ? sugestoes.slice(0, 20) : []) {
    const prova = Array.isArray(s?.prova) ? [...new Set(s.prova)] : [];
    const porque = !curto(s?.texto) ? 'texto vazio ou longo demais' : !prova.length ? 'não mostrou de onde tirou' : prova.some(p => !existe.has(p)) ? 'citou um fato que não existe' : falaDePessoa(s.texto) ? 'falou de uma pessoa' : null;
    if (porque) fora.push({ texto: String(s?.texto ?? '').slice(0, 80), porque });
    else if (fica.length < 5) fica.push({ texto: s.texto.trim(), prova, provaria: (Array.isArray(s.provaria) ? s.provaria : []).filter(x => curto(x) && !falaDePessoa(x)).slice(0, 3), estado: 'aberta', origem: 'modelo' });
  }
  return { fica, fora };
}
export async function consultar(adaptador, { fatos, hipoteses = [] }, { limiteMs = 8000 } = {}) {
  let relogio;
  try {
    // Send the model only the minimum: the already filtered fact text, with no case, no country and no person.
    const pedido = Object.freeze({ fatos: Object.freeze(fatos.filter(f => !f.suspeito).map(({ id, texto, confianca }) => Object.freeze({ id, texto, confianca }))), hipoteses: Object.freeze(hipoteses.map(h => h.texto)) });
    const resposta = await Promise.race([Promise.resolve().then(() => adaptador.sugerir(pedido)), new Promise((_, x) => { relogio = setTimeout(() => x(new Error('demorou demais')), limiteMs); })]);
    return { modelo: adaptador.nome, ...peneirar(resposta, pedido.fatos) };
  } catch (e) { return { modelo: adaptador?.nome ?? '?', fica: [], fora: [], falhou: String(e?.message ?? e) }; } finally { clearTimeout(relogio); }
}
