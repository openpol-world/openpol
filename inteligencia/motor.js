// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Intelligence: receives facts, links cases, raises hypotheses, tests them with the right of reply and only then concludes.
import { tecer } from './ligar.js';
import { levantar } from './hipoteses.js';
import { contradizer } from './contraditorio.js';
import { avaliarPedido } from './recusa.js';
import { prepararAviso } from './proximo.js';
import { limpar, normalizar } from './sinais.js';
import { SEM_MODELO, consultar } from './adaptador.js';
import { plano } from '../modulos/letras.js';
import { CONCLUSAO, FATO_SUSPEITO, RECUSA } from './textos.pt.js';

const PERGUNTAS = [['proximo', /\b(proxim[oa]s? (alvo|vitima|caso)|quem (devo|devemos|precisa\w*) (avisar|ser avisad\w+)|avis(ar|o)|prevenir)\b/], ['ligar', /\b(lig(a|ar|acao|acoes|ado|ados)|em comum|parecid\w+|mesmo ataque|relacion\w+|outros casos)\b/], ['porque', /\b(por ?que|como (voce |a ia )?(sabe|concluiu|chegou)|prova|caminho|certeza)\b/], ['hipoteses', /\b(hipotese\w*|o que falta|o que provaria|suspeita sobre o ataque)\b/]];

export class Inteligencia {
  constructor({ nucleo, comuns = [], modelo = SEM_MODELO, filtrarProva = () => ({ limpa: true }) }) { Object.assign(this, { nucleo, comuns, modelo, filtrarProva }); }
  get #casos() { return [...this.nucleo.casos.values()]; }

  receber({ sinais = [], texto, origem, confianca }) {
    const s = sinais.map(limpar).map(({ tipo, valor }) => ({ tipo, valor })), prova = this.filtrarProva(texto), suspeito = !prova.limpa;
    // Suspicious text must never reach the AI or the screen as a fact. Only the warning stays in the Log.
    const tocados = this.nucleo.fatoNovo({ sinais: s, texto: suspeito ? FATO_SUSPEITO : texto, origem, confianca: suspeito ? 'a conferir' : confianca });
    for (const c of tocados) Object.assign(c.fatos.at(-1), { sinais: s, ...(suspeito && { suspeito: true }) });
    return tocados;
  }
  analisar() {
    if (this.nucleo.parado) throw new Error('A IA está parada pelo freio.');
    const casos = this.#casos, teia = tecer(casos, { comuns: this.comuns });
    const conclusoes = levantar(teia, casos).map(h => this.#concluir(h, casos)).sort((a, b) => ordem(b) - ordem(a));
    return { ...teia, conclusoes };
  }
  #concluir(h, casos) {
    const parecer = contradizer(h), meus = casos.filter(c => h.casos.includes(c.id)), modulo = this.nucleo.modulos.get(`crime/${h.crimes[0]}`);
    const c = { id: h.id.replace(/^h-/, 'c-'), texto: h.texto, regra: h.regra, crimes: h.crimes, casos: h.casos, sinais: h.sinais.map(s => s.id), estado: parecer.estado, certeza: parecer.certeza, resumo: CONCLUSAO[parecer.estado], provaria: h.provaria, derrubaria: h.derrubaria, parecer, aviso: null, acao: null };
    c.caminho = caminho(h, parecer, c);
    if (parecer.resistiu && h.regra !== 'ponte') {
      c.aviso = prepararAviso(h, meus, modulo);
      const porta = meus.find(k => k.autorizado && h.base.some(o => o.caso === k.id && o.de === 'fato' && o.confianca === 'conferido' && !o.suspeito));
      if (porta) c.acao = { tipo: 'avisarQuemPodeSerProximo', caso: porta.id, prova: [...new Set(h.base.filter(o => o.caso === porta.id && o.de === 'fato' && o.confianca === 'conferido').map(o => o.ref))], contraditorio: { resistiu: true, conclusao: c.id } };
    }
    return c;
  }
  // Intelligence sends nothing: it asks the Gatekeeper. It recalculates on the spot; an old conclusion does not count.
  pedirAviso(id) {
    const c = this.analisar().conclusoes.find(x => x.id === id);
    if (!c?.acao) return { liberada: false, falta: ['Esta conclusão não resistiu ao Contraditório ou não tem caso autorizado com fato conferido.'] };
    return { ...this.nucleo.pedir(c.acao), aviso: c.aviso };
  }
  porGanchos(id) {
    const c = this.nucleo.caso(id), k = g => `${g.tipo}:${normalizar(g.tipo, g.valor)}`, ja = new Set(c.ganchos.map(k)), novos = [];
    for (const f of c.fatos) if (!f.suspeito) for (const s of f.sinais ?? []) { if (ja.has(k(s)) || this.comuns.includes(normalizar(s.tipo, s.valor))) continue; ja.add(k(s)); novos.push(this.nucleo.gancho(id, { id: `g${c.ganchos.length + 1}`, tipo: s.tipo, valor: s.valor, desde: c.dia })); }
    if (novos.length) this.nucleo.diario.anotar({ quem: 'Vigia', oque: `deixou ${novos.length} gancho(s)`, caso: id });
    return novos;
  }
  paraOCaso(id) { return this.analisar().conclusoes.filter(c => c.casos.includes(id)).map(c => ({ id: c.id, texto: c.texto, estado: c.estado, prova: [...new Set(c.caminho.filter(p => p.tipo === 'fato' && p.caso === id).map(p => p.ref))] })); }
  async sugestoes(id) { const c = this.nucleo.caso(id); return consultar(this.modelo, { fatos: c.fatos, hipoteses: this.paraOCaso(id) }); }
  perguntar(texto) {
    const p = avaliarPedido(texto);
    if (!p.aceito) { this.nucleo.diario.anotar({ quem: 'Inteligência', oque: 'recusou um pedido', motivo: p.motivo }); return p; }
    const t = plano(texto), acha = PERGUNTAS.find(([, r]) => r.test(t))?.[0];
    return acha ? { aceito: true, motivo: null, assunto: acha } : { aceito: false, motivo: 'desconhecido', ...RECUSA.desconhecido };
  }
}
const ordem = c => ({ sustentada: 300, aberta: 200, derrubada: 100 })[c.estado] + (c.regra === 'ponte' ? 50 : 0) + c.casos.length;

export function caminho(h, parecer, c) {
  const fatos = h.base.filter(o => o.de === 'fato'), ganchos = h.base.filter(o => o.de === 'gancho');
  return [
    ...[...new Map(fatos.map(o => [`${o.caso}/${o.ref}`, { tipo: 'fato', caso: o.caso, ref: o.ref, confianca: o.confianca, origem: o.origem, suspeito: o.suspeito }])).values()],
    ...[...new Map(ganchos.map(o => [`${o.caso}/${o.ref}`, { tipo: 'gancho', caso: o.caso, ref: o.ref }])).values()],
    ...h.sinais.map(s => ({ tipo: 'sinal', ref: s.id, sinal: s.tipo, valores: s.valores, parecido: s.parecido, comum: s.comum, casos: s.casos })),
    { tipo: 'hipotese', texto: h.texto }, { tipo: 'contraditorio', tentativas: parecer.tentativas }, { tipo: 'conclusao', estado: c.estado, certeza: c.certeza, texto: c.resumo }
  ];
}
export function conferirCaminho(conclusao, casos) {
  const m = new Map(casos.map(c => [c.id, c]));
  return conclusao.caminho.some(p => p.tipo === 'fato' || p.tipo === 'gancho') && conclusao.caminho.every(p => p.tipo === 'fato' ? m.get(p.caso)?.fatos.some(f => f.id === p.ref) : p.tipo === 'gancho' ? m.get(p.caso)?.ganchos.some(g => g.id === p.ref) : true);
}
