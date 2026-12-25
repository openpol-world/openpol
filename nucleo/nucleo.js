// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The Core, small on purpose: joins cases, hooks, force, modules, Gatekeeper and Log.
import { Diario } from './diario.js';
import { pedir } from './porteiro.js';
export const OFICIOS = Object.freeze({ farol: 'Farol', rastro: 'Rastro', forja: 'Forja', voz: 'Voz', balanca: 'Balança' });
export const ESTADOS = Object.freeze({ acao: 'Em ação', espera: 'Esperando resposta', vigilia: 'Em vigília', solucionado: 'Solucionado', pausado: 'Em pausa', encerrado: 'Encerrado a pedido' });
const DONO = 'quem foi atacado', andando = c => !['solucionado', 'pausado', 'encerrado'].includes(c.estado);
const chave = (tipo, valor) => `${tipo}:${String(valor).normalize('NFKC').trim().toLowerCase()}`;
export class Nucleo extends EventTarget {
  diario; modulos = new Map(); casos = new Map();
  // The brake has two levels: "seguro" (the AI does not act alone; existing protection continues) and "parado" (nothing moves).
  #modo = 'livre';
  #ganchos = new Map(); #parcelas = new Map(); #dia = () => new Date().toISOString().slice(0, 10);
  constructor({ hoje, agora } = {}) { super(); if (hoje) this.#dia = hoje; this.diario = new Diario({ agora }); }
  #conta(tipo, detalhe) { this.dispatchEvent(new CustomEvent(tipo, { detail: detalhe })); return detalhe; }
  get modo() { return this.#modo; }
  get parado() { return this.#modo === 'parado'; }
  #vivo() { if (this.parado) throw new Error('A IA está parada pelo freio.'); }
  #age() { this.#vivo(); if (this.#modo !== 'livre') throw new Error('O freio foi puxado. A IA está em modo seguro e não age sozinha.'); }
  usar(modulo) { if (!modulo?.id || !modulo?.tipo) throw new Error('Módulo sem id ou tipo.'); this.modulos.set(`${modulo.tipo}/${modulo.id}`, modulo); return this; }
  abrir(dados, { calado = false } = {}) {
    this.#vivo();
    const numero = Math.max(0, ...[...this.casos.values()].map(c => c.numero)) + 1;
    const c = { id: `caso-${dados.numero ?? numero}`, numero, dia: 1, estado: 'acao', setor: 'plantao', fatos: [], hipoteses: [], ganchos: [], prazos: [], falta: [], passos: [], forca: 0, autorizado: false, ...dados };
    if (this.casos.has(c.id)) throw new Error('Este caso já existe.');
    this.casos.set(c.id, c); c.ganchos.forEach(g => this.#prende(c, g)); if (!calado) this.diario.anotar({ quem: 'OpenPOL', oque: 'abriu o inquérito', caso: c.id });
    return this.#conta('caso', c);
  }
  caso(id) { const c = this.casos.get(id); if (!c) throw new Error('Caso não encontrado.'); return c; }
  #prende(c, g) { const k = chave(g.tipo, g.valor); if (!this.#ganchos.has(k)) this.#ganchos.set(k, new Set()); this.#ganchos.get(k).add(c.id); }
  gancho(id, g) { const c = this.caso(id); c.ganchos.push(g); this.#prende(c, g); return g; }
  fatoNovo({ sinais = [], texto, origem = 'mundo', confianca = 'a conferir' }) {
    this.#vivo();
    const tocados = new Set(sinais.flatMap(s => [...(this.#ganchos.get(chave(s.tipo, s.valor)) ?? [])]));
    return [...tocados].map(id => this.caso(id)).filter(andando).map(c => {
      this.#soma(c, { texto, origem, confianca, sinais }); c.passos.push({ dia: c.dia, quem: 'Vigia', texto });
      if (c.estado === 'vigilia') c.estado = 'acao';
      this.diario.anotar({ quem: 'Vigia', oque: 'acordou o caso', caso: c.id, motivo: texto }); return this.#conta('acordou', c);
    });
  }
  #soma(c, { texto, origem, confianca = 'a conferir', sinais = [] }) {
    const f = { id: `f${Math.max(0, ...c.fatos.map(x => +x.id.slice(1) || 0)) + 1}`, dia: c.dia, texto, origem, confianca, ...(sinais.length && { sinais: structuredClone(sinais) }) }; c.fatos.push(f); return f;
  }
  // Every fact enters as "a conferir" (to be checked). Only another person, or another agent, can mark it as checked.
  somarFato(id, { texto, origem, sinais }) {
    this.#vivo(); const c = this.caso(id); this.exigeAndamento(c); if (!texto || !origem) throw new Error('Diga o fato e de onde ele veio.');
    const f = this.#soma(c, { texto, origem, sinais }); this.diario.anotar({ quem: origem, oque: `somou o fato ${f.id}`, caso: id }); return f;
  }
  conferirFato(id, fato, { quem, como }) {
    this.#vivo(); const c = this.caso(id), f = c.fatos.find(x => x.id === fato); this.exigeAndamento(c); if (!f) throw new Error('Este fato não está no inquérito.');
    if (!quem || !como) throw new Error('Diga quem conferiu e como.'); if (quem === f.origem) throw new Error('Quem trouxe o fato não pode conferir o próprio fato.');
    f.confianca = 'conferido'; f.conferidoPor = quem; this.diario.anotar({ quem, oque: `conferiu o fato ${fato}`, caso: id, motivo: como }); return f;
  }
  somarHipotese(id, { texto, prova = [], quem }) {
    this.#vivo(); const c = this.caso(id); this.exigeAndamento(c); if (!texto || !quem) throw new Error('Diga a hipótese e quem a levantou.');
    if (prova.some(p => !c.fatos.some(f => f.id === p))) throw new Error('A hipótese cita um fato que não está no inquérito.');
    const h = { id: `h${Math.max(0, ...c.hipoteses.map(x => +x.id.slice(1) || 0)) + 1}`, texto, estado: 'aberta', prova: [...prova] }; c.hipoteses.push(h); this.diario.anotar({ quem, oque: `levantou a hipótese ${h.id}`, caso: id }); return h;
  }
  pedir(acao) {
    this.#vivo(); const r = pedir(acao, this.casos.get(acao?.caso), { seguro: this.#modo === 'seguro' });
    this.diario.anotar({ quem: 'Porteiro', oque: `${r.liberada ? 'liberou' : 'recusou'} ${acao?.tipo}`, caso: acao?.caso ?? null, motivo: r.falta.join(' ') }); return r;
  }
  turno(membro, quantos = 3) {
    const n = c => (membro.oficio && c.falta.some(f => f.oficio === membro.oficio) ? 0 : 1);
    return [...this.casos.values()].filter(andando).sort((a, b) => n(a) - n(b) || a.forca - b.forca || b.dia - a.dia).slice(0, quantos);
  }
  // Minors do not work on cases, but can ask for help. Age is self-declared, no document. Age never blocks asking for help.
  parcela(membro) { return this.#parcelas.get(membro.id) === this.#dia() ? 0 : 1; }
  darForca(membro, id) {
    this.#age(); const c = this.caso(id);
    if (membro?.menor === true) throw new Error('Menor de idade não trabalha em casos, mas pode pedir ajuda.');
    if (!membro?.sentinela) throw new Error('Só uma Sentinela entra em um caso.');
    this.exigeAndamento(c);
    if (!this.parcela(membro)) throw new Error('Você já entrou em um caso hoje.');
    this.#parcelas.set(membro.id, this.#dia()); c.forca += 1;
    const esquecido = [...this.casos.values()].filter(x => x !== c && andando(x)).sort((a, b) => a.forca - b.forca || b.dia - a.dia)[0]; if (esquecido) esquecido.forca += 1;
    this.diario.anotar({ quem: membro.id, oque: 'entrou no caso', caso: c.id }); return this.#conta('forca', { caso: c, esquecido });
  }
  exigeAndamento(c) { if (!andando(c)) throw new Error(`Este caso está parado: ${ESTADOS[c.estado]}.`); }
  // The person attacked is in charge of their case: only they confirm the solution, pause, close or reopen.
  #decide(id, quem, estado, autorizado, oque, motivo) {
    const c = this.caso(id); if (quem !== DONO) throw new Error('Só quem foi atacado decide isto.');
    c.estado = estado; c.autorizado = autorizado; c.passos.push({ dia: c.dia, quem: 'Quem foi atacado', texto: `${oque[0].toUpperCase()}${oque.slice(1)}.${motivo ? ' ' + motivo : ''}` });
    this.diario.anotar({ quem, oque, caso: id, motivo }); return this.#conta(estado, c);
  }
  solucionar(id, quem) { return this.#decide(id, quem, 'solucionado', false, 'confirmou a solução'); }
  pausar(id, quem, motivo) { this.exigeAndamento(this.caso(id)); return this.#decide(id, quem, 'pausado', false, 'pediu uma pausa', motivo); }
  encerrar(id, quem, motivo) { return this.#decide(id, quem, 'encerrado', false, 'encerrou sem solução', motivo); }
  reabrir(id, quem, motivo) { if (andando(this.caso(id))) throw new Error('Este caso já está em andamento.'); return this.#decide(id, quem, 'acao', true, 'reabriu o inquérito', motivo); }
  // One person can brake. Stopping for good or restarting takes three, from different crafts, so nobody alone removes everyone's protection.
  #tres(oficios, oque) { const o = [...new Set(oficios)].filter(x => Object.hasOwn(OFICIOS, x)); if (o.length < 3) throw new Error(`${oque} exige três ofícios.`); return o.map(x => OFICIOS[x]).join(', '); }
  frear(oficio, motivo) {
    if (!Object.hasOwn(OFICIOS, oficio)) throw new Error('O freio é dos cinco ofícios.'); if (this.#modo !== 'livre') throw new Error('O freio já foi puxado.');
    this.#modo = 'seguro'; this.diario.anotar({ quem: OFICIOS[oficio], oque: 'pôs a IA em modo seguro', motivo }); this.#conta('freio', { oficio, motivo });
  }
  parar(oficios, motivo) {
    const quem = this.#tres(oficios, 'Parar de vez'); if (this.parado) throw new Error('A IA já está parada.');
    this.#modo = 'parado'; this.diario.anotar({ quem, oque: 'pararam a IA', motivo }); this.#conta('parada', { oficios, motivo });
  }
  religar(oficios) { const quem = this.#tres(oficios, 'Religar'); this.#modo = 'livre'; this.diario.anotar({ quem, oque: 'religaram a IA' }); }
}
// A draw anyone can redo and get the same result. The list closes first; the seed comes later,
// from a place nobody controls (Council election: a bitcoin block, conselho/bloco.js). A seed known in advance allows rigging.
const conta = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');
export async function sortearAberto(ids, quantos, semente) {
  const lista = [...new Set(ids)].sort(); if (lista.length !== ids.length) throw new Error('A lista tem nome repetido.'); if (quantos > lista.length) throw new Error('Não há gente suficiente para o sorteio.'); if (!semente) throw new Error('Falta a semente.');
  const bilhetes = await Promise.all(lista.map(async id => [await conta(JSON.stringify([semente, id])), id])); bilhetes.sort((a, b) => a[0] < b[0] ? -1 : 1);
  return { semente, lista: await conta(JSON.stringify(lista)), escolhidos: bilhetes.slice(0, quantos).map(b => b[1]) };
}
export const conferirSorteio = async (ata, ids) => { const r = await sortearAberto(ids, ata.escolhidos.length, ata.semente); return r.lista === ata.lista && r.escolhidos.every((e, i) => e === ata.escolhidos[i]); };
export function sortear(lista, quantos) { const l = [...lista]; if (quantos > l.length) throw new Error('Não há gente suficiente para o sorteio.'); for (let i = l.length - 1; i > 0; i--) { const lim = 2 ** 32 - 2 ** 32 % (i + 1); let r; do r = crypto.getRandomValues(new Uint32Array(1))[0]; while (r >= lim); const j = r % (i + 1); [l[i], l[j]] = [l[j], l[i]]; } return l.slice(0, quantos); }
