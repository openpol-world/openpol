// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// A person's Digital Inquiry, on their own device.
// Two parts that never mix: `reservado` (name, contact, their own words) and `caso` (what goes to the Core).
// The case only receives fixed texts picked from lists, so nothing identifying can get into it.
import { Nucleo } from '../nucleo/nucleo.js';
import { Cartorio } from '../nucleo/cartorio.js';
import { pedir } from '../nucleo/porteiro.js';
import { CASOS, SOLUCIONADOS } from '../nucleo/exemplos.js';
import { situacao, QUEM, PROVAS, DESTINOS, FALA } from './situacoes.pt.js';
import { FATOS as F, data } from './textos.pt.js';

// While nobody is answering, this stays on: the number starts with DEMO, and the paper and file carry the stamp.
// Turn off only when there is someone to answer. What was created as DEMO stays DEMO, with the stamp.
export const DEMO = true;
const comoDemo = n => !DEMO || String(n).startsWith('DEMO-') ? String(n) : `DEMO-${n}`;
const DIA = 86_400_000, DONO = 'quem foi atacado';
const meiaNoite = d => { const x = new Date(d); return Date.UTC(x.getFullYear(), x.getMonth(), x.getDate()); };
const seloDe = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');
const exige = (lista, k) => { if (!Object.hasOwn(lista, k ?? '')) throw new Error('fora-da-lista'); return lista[k]; };
// Marks the name and contact line, so it can be removed whole from the text in any language.
const SEM = '\u0000';
const curto = (t, n = 4000) => String(t ?? '').trim().slice(0, n);
const jaTem = n => /^DEMO-\d{4}-[0-9A-F]{4}-[0-9A-F]{4}$/.test(n ?? '');
// The record number is made on the device and says nothing about the person: the year and a random draw.
const novoNumero = ano => comoDemo(`${ano}-${[...crypto.getRandomValues(new Uint16Array(2))].map(n => n.toString(16).padStart(4, '0').toUpperCase()).join('-')}`);

// Data saved before the Registry existed must still open with the same passphrase.
const doJeitoNovo = g => { if (g.arquivo) return g; const { caso, diario = [], pausado, encerrado, situacao: _, ...resto } = g; return { ...resto, v: 2, arquivo: { v: 1, diario, caso: { ...caso, estado: encerrado ? 'encerrado' : pausado ? 'pausado' : caso.estado } } }; };

export class Inquerito {
  #relogio; #d; #id;
  // The case and Log live in the Core's Registry. `dados` keeps only what belongs to the person and this device.
  constructor(dados, cartorio, id, relogio) { this.#d = dados; this.cartorio = cartorio; this.#id = id; this.#relogio = relogio; }
  static #novo({ caso, ...dados }, relogio) { const n = new Nucleo(); return new Inquerito(dados, new Cartorio(n), n.abrir(caso, { calado: true }).id, relogio); }
  get nucleo() { return this.cartorio.nucleo; }
  static async abrir({ situacao: sit, quem, numero, passosFeitos = [], reservado = {} }, relogio = () => new Date()) {
    const s = situacao(sit); if (!s) throw new Error('fora-da-lista'); exige(QUEM, quem);
    const caso = { id: 'caso-1', numero: 1, dia: 1, estado: 'acao', quem, crime: s.id, pais: 'br', idioma: 'pt', titulo: s.titulo, relato: s.relato, autorizado: true, forca: 0, fatos: [], hipoteses: [], ganchos: [], prazos: [], falta: [], passos: [{ dia: 1, quem: F.voce, texto: F.abriu }] };
    const i = Inquerito.#novo({ v: 2, abertoEm: relogio().toISOString(), numeroBO: jaTem(numero) ? numero : novoNumero(relogio().getFullYear()), vistos: 1, passosFeitos: passosFeitos.filter(n => Number.isInteger(n) && s.primeirosPassos[n]), reservado: { nome: curto(reservado.nome, 200), contato: curto(reservado.contato, 200), palavras: curto(reservado.palavras, 20_000), notas: [], pedido: null }, caso }, relogio);
    await i.#anota(F.abriu); i.#estado(); return i;
  }
  static async restaurar(guardado, relogio = () => new Date()) {
    const { arquivo, ...dados } = doJeitoNovo(structuredClone(guardado)), { cartorio, situacao: selos } = await Cartorio.restaurar(arquivo, new Nucleo());
    dados.numeroBO = comoDemo(dados.numeroBO ?? novoNumero(new Date(dados.abertoEm).getFullYear())); const b = dados.reservado.boletim; if (b?.feito && !dados.reservado.oficial) dados.reservado.oficial = { feito: true, numero: b.numero ?? '' };
    const p = dados.reservado.pedido; if (p?.selo && !('comNome' in p)) p.comNome = true;
    const i = new Inquerito(dados, cartorio, arquivo.caso.id, relogio); i.diarioInteiro = selos.inteiro;
    i.novos = Math.max(0, i.caso.passos.length - dados.vistos); i.atualizar(); return i;
  }
  static async exemplo({ resolvido = false } = {}) {
    const caso = structuredClone(resolvido ? SOLUCIONADOS.find(c => c.crime === 'video-falso') : CASOS.find(c => c.crime === 'video-falso')), hoje = new Date(), relogio = () => hoje;
    const i = Inquerito.#novo({ v: 2, exemplo: true, abertoEm: new Date(hoje - (caso.dia - 1) * DIA).toISOString(), vistos: 0, passosFeitos: [0, 1, 2, 3], contraditorio: { resistiu: true }, reservado: { ...F.pessoaExemplo, notas: resolvido ? [] : [{ id: 'f1', quando: new Date(hoje - (caso.dia - 1) * DIA).toISOString(), tipo: 'pagina', nota: 'Está na primeira publicação.' }], boletim: resolvido ? null : F.boletimExemplo(new Date(hoje - (caso.dia - 1) * DIA).toLocaleDateString('sv')), pedido: resolvido ? null : { destino: 'plataforma', detalhe: F.detalheExemplo } }, caso }, relogio);
    i.novos = resolvido ? 0 : 1;
    for (const [dia, quem, oque] of F.diarioExemplo(caso, resolvido)) await i.nucleo.diario.anotar({ quem, oque, caso: caso.id, quando: new Date(hoje - (caso.dia - dia) * DIA).toISOString() });
    return i;
  }
  diarioInteiro = true; novos = 0;
  get ehExemplo() { return !!this.#d.exemplo; }
  get caso() { return this.nucleo.caso(this.#id); }
  get reservado() { return this.#d.reservado; }
  get pausado() { return this.caso.estado === 'pausado'; } get encerrado() { return this.caso.estado === 'encerrado'; }
  get #parado() { return ['pausado', 'encerrado', 'solucionado'].includes(this.caso.estado); }
  get abertoEm() { return new Date(this.#d.abertoEm); }
  get situacao() { return situacao(this.caso.crime); }
  get passosFeitos() { return this.#d.passosFeitos; }
  #anota(oque, quem = F.voce) { return this.nucleo.diario.anotar({ quem, oque, caso: this.caso.id, quando: this.#relogio().toISOString() }); }
  #passo(texto, quem = F.voce) { this.caso.passos.push({ dia: this.caso.dia, quem, texto }); }
  #anda() { if (this.pausado) throw new Error('em-pausa'); if (this.#parado) throw new Error('encerrado'); }
  #estado() {
    const c = this.caso; if (this.ehExemplo || this.#parado) return;
    c.estado = c.prazos.some(p => p.estado === 'correndo') ? 'espera' : this.depende().tipo === 'nada' ? 'vigilia' : 'acao';
  }
  atualizar() {
    const c = this.caso; if (this.ehExemplo) return this;
    c.dia = Math.max(c.dia, Math.round((meiaNoite(this.#relogio()) - meiaNoite(this.abertoEm)) / DIA) + 1);
    if (!this.#parado) for (const p of c.prazos) if (p.estado === 'correndo' && c.dia > p.ate) { p.estado = 'perdido'; this.#passo(F.prazoPerdido(p.quem), F.relogio); this.novos++; }
    this.#estado(); return this;
  }
  depende() {
    const c = this.caso, d = this.#d;
    if (this.#parado) return { tipo: 'nada', motivo: c.estado };
    if (this.ehExemplo) return d.reservado.pedido.selo ? { tipo: 'nada' } : { tipo: 'pedido' };
    const prazo = c.prazos.findIndex(p => p.estado === 'perdido' && !p.visto); if (prazo >= 0) return { tipo: 'prazo', prazo };
    const passo = this.situacao.primeirosPassos.findIndex((_, n) => !d.passosFeitos.includes(n)); if (passo >= 0) return { tipo: 'passo', passo };
    if (!c.fatos.length) return { tipo: 'prova' };
    if (!d.reservado.boletim && !d.semBoletim) return { tipo: 'boletim' };
    if (!d.reservado.pedido?.selo) return { tipo: 'pedido' };
    return { tipo: 'nada' };
  }
  fezPasso(n) { this.#anda(); if (!this.situacao.primeirosPassos[n] || this.#d.passosFeitos.includes(n)) return; this.#d.passosFeitos.push(n); this.#passo(F.fezPasso(n + 1)); this.#estado(); }
  guardarProva({ tipo, nota }) {
    this.#anda(); const nome = exige(PROVAS, tipo), c = this.caso, id = `f${c.fatos.length + 1}`;
    c.fatos.push({ id, dia: c.dia, texto: F.guardouProva(nome), origem: F.quemFoiAtacado, confianca: 'a conferir' });
    this.reservado.notas.push({ id, quando: this.#relogio().toISOString(), tipo, nota: curto(nota) });
    this.#passo(F.guardouProva(nome)); this.#estado();
  }
  marcarPrazo({ quem, dias }) {
    this.#anda(); const nome = exige(DESTINOS, quem).nome; if (!Number.isInteger(dias) || dias < 1 || dias > 365) throw new Error('prazo-estranho');
    this.caso.prazos.push({ quem: nome, ate: this.caso.dia + dias, estado: 'correndo' }); this.#passo(F.marcouPrazo(nome, dias)); this.#estado();
  }
  responderam(n, sim) {
    this.#anda(); const p = this.caso.prazos[n]; if (!p) throw new Error('fora-da-lista');
    if (sim) { p.estado = 'respondido'; this.#passo(F.respondeu(p.quem)); } else this.#passo(F.naoRespondeu(p.quem)); p.visto = true; this.#estado();
  }
  escreverPedido({ destino, detalhe }) { this.#anda(); exige(DESTINOS, destino); this.reservado.pedido = { destino, detalhe: curto(detalhe), comNome: false }; this.#estado(); }
  // The name goes in only if the person ticks it. Changing that changes the text and voids the signature, even during a pause.
  porNome(sim) { const p = this.reservado.pedido; p.comNome = sim === true; delete p.selo; delete p.quando; this.#estado(); }
  get pedidoDoDono() { const d = this.reservado.pedido?.destino; return ['banco', 'operadora'].includes(d) || (d === 'plataforma' && this.caso.crime === 'conta-tomada'); }
  textoDoPedido() {
    const p = this.reservado.pedido; if (!p) return '';
    const { nome, contato } = p.comNome ? this.reservado : { nome: SEM, contato: SEM };
    return F.pedido({ destino: DESTINOS[p.destino], detalhe: p.detalhe, relato: FALA[this.caso.crime], aberto: this.abertoEm, provas: this.caso.fatos, nome, contato }).split('\n').filter(l => !l.includes(SEM)).join('\n').trimEnd();
  }
  get numeroDoBO() { return this.ehExemplo ? comoDemo(this.caso.numero) : this.#d.numeroBO; }
  escreverBoletim(b) {
    if (b.dia && !/^\d{4}-\d\d-\d\d$/.test(b.dia)) throw new Error('data-estranha'); if (b.hora && !/^\d\d:\d\d$/.test(b.hora)) throw new Error('data-estranha');
    const novo = !this.reservado.boletim; this.reservado.boletim = { dia: b.dia ?? '', hora: b.hora ?? '', onde: curto(b.onde, 500), fatos: curto(b.fatos, 20_000), prejuizo: curto(b.prejuizo, 500), autor: curto(b.autor) };
    delete this.reservado.rascunhoBoletim; if (novo) this.#passo(F.completouBO); this.#estado();
  }
  dispensarBoletim() { this.#d.semBoletim = true; this.#estado(); }
  get #bo() {
    const r = this.reservado, noDia = n => data(+this.abertoEm + (n - 1) * DIA);
    return F.bo({ numero: this.numeroDoBO, quando: this.abertoEm, b: r.boletim ?? { fatos: r.palavras }, relato: FALA[this.caso.crime], nome: r.nome, contato: r.contato, provas: r.notas.map(n => ({ ...n, nome: PROVAS[n.tipo][0].toUpperCase() + PROVAS[n.tipo].slice(1) })), prazos: this.caso.prazos.map(p => ({ ...p, ate: noDia(p.ate) })) });
  }
  textoDoBO() { return F.boTexto(this.#bo); }
  async bo() { const folha = this.#bo, texto = F.boTexto(folha); return { ...folha, texto, selo: await seloDe(texto) }; }
  textoParaPolicia() { return F.paraPolicia(this.#bo); }
  fezOficial(numero) { const o = this.reservado.oficial ??= {}; if (!o.feito) this.#passo(F.fezOficial); o.feito = true; o.numero = curto(numero, 60); this.#estado(); }
  // The signature is valid only for that exact text. Change one comma and it must be signed again.
  async assinar(textoLido) {
    this.#anda(); if (!textoLido || textoLido !== this.textoDoPedido()) throw new Error('texto-mudou');
    Object.assign(this.reservado.pedido, { selo: await seloDe(textoLido), quando: this.#relogio().toISOString() });
    this.#passo(F.assinou); await this.#anota(F.assinou); this.#estado(); return this.porteiro({ registrar: true });
  }
  // Asks for the three keys. Only the real attempt, at signing time, goes into the Log.
  async porteiro({ registrar = false } = {}) {
    const p = this.reservado.pedido, c = this.caso, assinada = !!p?.selo && p.selo === await seloDe(this.textoDoPedido());
    const acao = { tipo: 'notificacao', caso: c.id, assinada, prova: c.fatos.map(f => f.id), contraditorio: this.#d.contraditorio };
    const r = registrar ? this.nucleo.pedir(acao) : pedir(acao, c);
    return { ...r, chaves: { caso: c.autorizado === true, prova: pedir({ ...acao, assinada: true }, { ...c, autorizado: true }).liberada, assinatura: assinada } };
  }
  // Only the person attacked decides. The Core records each decision in the history and the Log.
  pausar() { this.nucleo.pausar(this.#id, DONO); }
  retomar(motivo) { this.nucleo.reabrir(this.#id, DONO, motivo); this.atualizar(); }
  encerrar() { this.nucleo.encerrar(this.#id, DONO); }
  confirmarSolucao(quem) { this.#anda(); this.nucleo.solucionar(this.#id, quem); }
  voltouAAcontecer() { if (this.caso.estado === 'solucionado') this.retomar(F.voltou); }
  leu(oque) { return this.#anota(oque); }
  acessos() { return this.nucleo.diario.ler(); }
  async guardar() { return structuredClone({ ...this.#d, vistos: this.caso.passos.length, arquivo: await this.cartorio.guardar(this.#id) }); }
  textoParaLevar() { return F.arquivo({ i: this, provas: PROVAS }); }
}
