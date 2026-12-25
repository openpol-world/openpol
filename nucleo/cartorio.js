// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The Registry, where the case file lives: one place, one window per person, and every visit noted.
import { Diario } from './diario.js';

export const SETORES = Object.freeze({
  plantao: 'Plantão', investigacao: 'Investigação', pericia: 'Perícia', inteligencia: 'Inteligência',
  especializada: 'Especializada', relatorio: 'Relatório'
});

// Case texts are already written without identifying anyone. This is the second lock, for what slips through.
const SINAIS = [/[\w.+-]+@[\w-]+\.[\w.]+/g, /(?:https?:\/\/|www\.)\S+/gi, /(?<!\w)@[\w.]{3,}/g, /\+?\d[\d\s().-]{7,}\d/g];
export const limpar = v => SINAIS.reduce((s, r) => s.replace(r, '[guardado no Cofre]'), String(v ?? ''));

const andamento = c => ({ id: c.id, numero: c.numero, dia: c.dia, estado: c.estado, setor: c.setor ?? 'plantao' });
// Allow lists, not block lists: a new field is hidden by default.
const semNome = (c, comSinais) => ({
  ...andamento(c), quem: c.quem, crime: c.crime, ...(comSinais && { pais: c.pais, idioma: c.idioma }), // Hidden because the country, next to the account, helps guess who the person is.
  titulo: limpar(c.titulo), relato: limpar(c.relato), forca: c.forca,
  fatos: c.fatos.map(f => ({ id: f.id, dia: f.dia, texto: limpar(f.texto), origem: f.origem, confianca: f.confianca, ...(comSinais && f.sinais && { sinais: structuredClone(f.sinais) }) })),
  hipoteses: c.hipoteses.map(h => ({ id: h.id, texto: limpar(h.texto), estado: h.estado, prova: [...h.prova ?? []] })),
  ganchos: c.ganchos.map(g => ({ id: g.id, tipo: g.tipo, desde: g.desde, ...(comSinais && { valor: g.valor }) })),
  prazos: c.prazos.map(p => ({ quem: limpar(p.quem), ate: p.ate, estado: p.estado })),
  falta: c.falta.map(f => ({ id: f.id, oficio: f.oficio, texto: limpar(f.texto), minutos: f.minutos })),
  passos: c.passos.map(p => ({ dia: p.dia, hora: p.hora, quem: p.quem, texto: limpar(p.texto) }))
});
export const JANELAS = Object.freeze({
  'quem foi atacado': c => structuredClone(c),
  sentinela: c => semNome(c, false),
  ia: c => semNome(c, true),
  publico: c => ({ numero: c.numero, dia: c.dia, estado: c.estado, crime: c.crime })
});

export class Cartorio {
  constructor(nucleo) { this.nucleo = nucleo; }
  // Nobody looks at a case file in secret: the person attacked always knows who saw it, when and why.
  ver(id, janela, { quem, motivo } = {}) {
    if (!Object.hasOwn(JANELAS, janela ?? '')) throw new Error('Esta janela não existe.');
    const c = this.nucleo.caso(id);
    if (janela !== 'publico' && janela !== 'quem foi atacado') {
      if (!quem || !motivo) throw new Error('Diga quem é e por que precisa ver.');
      this.nucleo.diario.anotar({ quem, oque: 'viu o inquérito, sem nomes', caso: id, motivo });
    }
    return JANELAS[janela](c);
  }
  quemViu(id) { return this.nucleo.diario.ler(l => l.caso === id && l.oque.startsWith('viu o inquérito')); }
  remeter(id, setor, { quem, motivo } = {}) {
    if (!Object.hasOwn(SETORES, setor ?? '')) throw new Error('Este setor não existe.');
    if (!quem || !motivo) throw new Error('Diga quem remete e por quê.');
    const c = this.nucleo.caso(id); this.nucleo.exigeAndamento(c); c.setor = setor;
    c.passos.push({ dia: c.dia, quem, texto: `O inquérito foi para ${SETORES[setor]}. ${motivo}` });
    this.nucleo.diario.anotar({ quem, oque: `remeteu o inquérito para ${SETORES[setor]}`, caso: id, motivo }); return c;
  }
  async guardar(id) {
    await this.nucleo.diario.pronto();
    const linhas = this.nucleo.diario.ler(); // Must be the whole Log, or the seals lose their meaning.
    if (linhas.some(l => l.caso && l.caso !== id)) throw new Error('Este Diário tem outros casos. Guarde um caso por núcleo.');
    return structuredClone({ v: 1, caso: this.nucleo.caso(id), diario: linhas });
  }
  static async restaurar(guardado, nucleo) {
    if (guardado?.v !== 1) throw new Error('Não reconheço este arquivo.');
    const g = structuredClone(guardado), { diario, situacao } = await Diario.restaurar(g.diario);
    nucleo.abrir(g.caso, { calado: true }); nucleo.diario = diario; return { cartorio: new Cartorio(nucleo), situacao };
  }
}
