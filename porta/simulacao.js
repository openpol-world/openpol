// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The engine of the simulation, without a screen: builds the script of a case and walks through it at the reader's pace. Pauses, skips ahead and stops at once.
import S from './simulacao.pt.js';
import N from './negocio.pt.js';
import G from './graves.pt.js';
import V from './voz-textos.pt.js';
import D, { relatosDe } from './denuncia.js';
export { relatosDe };
import { SIGLA } from '../idiomas/tr.js';

export const GRAVES = G.sigla === SIGLA ? G : null;
export const VOZ = V.sigla === SIGLA ? V : null;
/** The Report tab, when it already exists in the person's language. Without a translation, the tab does not appear */
export const DENUNCIA = D.sigla === SIGLA ? D : null;
/** The example closest to what the person wrote. It only picks the scene: their text goes nowhere */
export const denunciaDe = texto => { const t = liso(texto); return D.le.find(([, r]) => r.test(t))?.[0] ?? 'crime'; };
export const casoDe = id => S.casos[id] ?? GRAVES?.voce.casos[id] ?? S.casos.outro;
export const negocioDe = id => N.casos[id] ?? GRAVES?.negocio.casos[id] ?? N.casos.geral;
export const graveDe = (texto, lado = 'voce') => { const t = liso(texto); return GRAVES?.[lado].le.find(([, r]) => r.test(t))?.[0] ?? null; };

export const liso = t => String(t ?? '').normalize('NFD').replace(/([a-z])[\u0300-\u036f]+/gi, '$1').normalize('NFC').toLowerCase();
/** Answered the danger question: 'nao' only if the no is clear, 'perigo' if there is any sign of yes, null in doubt. The caller never treats doubt as a no. */
export const emPerigo = (texto, P = S.emPerigo) => { const t = liso(texto).trim(); return P.nao.test(t) ? 'nao' : P.sim.test(t) ? 'perigo' : null; };
const RAIZ = liso(S.ia.continuar).split(/\s+/)[0], SEGUE = RAIZ.length > 5 ? RAIZ.slice(0, -2) : RAIZ;
const EM_FRENTE = /(?<!\p{L})(?:vamos|segue|seguir|seguimos|sigamos|sigue|adelante|dale|go on|go ahead|keep going|on y va|allez|continuez|los|weiter|дальше|поехали|давай\p{L}*|twende\p{L}*|tuendelee|endelea\p{L}*|ayo|lanjut\p{L}*)(?!\p{L})/u;
export function respostaDe(texto, botoes, fecha = false) {
  const t = liso(texto), L = botoes.includes('soler') && VOZ; if (L && L.daVoz.test(t)) return L.soLe.test(t) && !L.nega.test(t) ? 'soler' : null;
  const segue = t.includes(SEGUE), soParar = botoes.includes('continuar'), nao = S.naos.test(t), sim = soParar ? segue || S.sins.test(t) : S.sins.test(t) && !(segue && botoes.includes('sim')) && !(fecha && EM_FRENTE.test(t)); if (sim === nao) return null;
  return botoes.find(k => (nao ? ['nao', 'depois'] : ['sim', 'pode', 'continuar']).includes(k)) ?? null;
}
export const casoDoNegocio = (texto, le = null) => { const t = liso(texto); return (!le && graveDe(texto, 'negocio')) || ((le ?? N.le).find(([, r]) => r.test(t))?.[0] ?? 'geral'); };
export const EQUIPES = ['plantao', 'detetive', 'pericia', 'cartorio', 'inteligencia', 'guarda'];
export function roteiro(id, numero = `DEMO-${1000 + Math.floor(Math.random() * 9000)}`) {
  const c = casoDe(id), G = S.comum, l = [], quando = (dia, hora) => l.push({ t: 'quando', dia, hora }), equipe = (qual, texto) => l.push({ t: 'equipe', qual, texto });
  quando(1, '14:02'); l.push({ t: 'ia', texto: c.entende }, { t: 'etapa', n: 1 }, { t: 'ocorrencia', numero, titulo: c.titulo, hora: '14:02' }, { t: 'etapa', n: 2 });
  equipe('plantao', G.plantao); equipe('detetive', c.detetive); equipe('pericia', c.pericia); l.push({ t: 'provas' }); equipe('cartorio', G.cartorio);
  l.push({ t: 'pergunta', qual: 'mandar', pedidos: c.pedidos.map(([para, texto]) => ({ para, texto })) }, { t: 'etapa', n: 3 });
  for (const [para, texto] of c.pedidos) l.push({ t: 'pedido', para, texto });
  if (c.diligencia) l.push({ t: 'diligencia', texto: c.diligencia }); equipe('inteligencia', c.inteligencia); l.push({ t: 'etapa', n: 4 }); let dia = 1, guarda = false;
  const entraGuarda = () => { if (guarda) return; guarda = true; l.push({ t: 'etapa', n: 5 }); equipe('guarda', c.guarda); l.push({ t: 'gente', n: c.gente }, { t: 'ia', texto: G.todos }); };
  c.pedidos.forEach(([para, , texto, d, hora], i) => {
    if (d > dia && i) entraGuarda();
    if (c.atraso === para) { quando(d, hora.replace(/^\d+/, h => String(Math.max(8, h - 2)).padStart(2, '0'))); l.push({ t: 'atraso', para }); }
    quando(d, hora); l.push({ t: 'resposta', para, texto }); if (c.vira === i) l.push({ t: 'virada', texto: c.virada }); dia = d;
  });
  entraGuarda(); quando(c.dia, '18:00'); l.push({ t: 'ia', texto: c.fim }, { t: 'pergunta', qual: 'acabou' }, { t: 'etapa', n: 6 }, { t: 'ronda', texto: c.ronda }, { t: 'fim', id, dia: c.dia, equipes: EQUIPES.length, pedidos: c.pedidos.length, gente: c.gente });
  return l;
}

export function roteiroNegocio(id, numero = `DEMO-${1000 + Math.floor(Math.random() * 9000)}`) {
  const c = negocioDe(id), l = [], quando = (dia, hora) => l.push({ t: 'quando', dia, hora }), etapa = n => l.push({ t: 'etapa', n }), equipe = (qual, texto) => l.push({ t: 'equipe', qual, texto });
  quando(1, '09:10'); l.push({ t: 'ia', texto: c.entende }, { t: 'ocorrencia', numero, titulo: c.titulo, hora: '09:10' }); etapa(1); l.push({ t: 'caem', pecas: c.pecas.map(([q]) => q), texto: c.parou }); equipe('plantao', N.comum.plantao);
  l.push({ t: 'pergunta', qual: 'emprestar' }); etapa(2); l.push({ t: 'limpo' }); for (const [qual, texto] of c.pecas) l.push({ t: 'empresta', qual, texto });
  quando(1, c.volta); etapa(3); l.push({ t: 'ia', texto: N.comum.combate }); etapa(4); equipe('detetive', c.detetive); equipe('pericia', c.pericia); l.push({ t: 'provas' }); equipe('cartorio', N.comum.cartorio);
  l.push({ t: 'pergunta', qual: 'mandar', pedidos: c.pedidos.map(([para, texto]) => ({ para, texto })) });
  for (const [para, texto] of c.pedidos) l.push({ t: 'pedido', para, texto }); if (c.diligencia) l.push({ t: 'diligencia', texto: c.diligencia }); equipe('inteligencia', c.inteligencia); let guarda = false;
  c.pedidos.forEach(([para, , texto, d, hora], i) => { if (i && !guarda) { guarda = true; etapa(5); equipe('guarda', c.guarda); l.push({ t: 'gente', n: c.gente }, { t: 'ia', texto: S.comum.todos }); } quando(d, hora); l.push({ t: 'resposta', para, texto }); if (c.vira === i) l.push({ t: 'virada', texto: c.virada }); });
  quando(c.dia, c.hora); l.push({ t: 'pergunta', qual: 'devolver' }); etapa(6); for (const [qual] of c.pecas) l.push({ t: 'volta', qual }); l.push({ t: 'recolhe' }, { t: 'ia', texto: c.fim }, { t: 'ronda', texto: c.ronda }, { t: 'fim', id, negocio: true, minutos: c.minutos, pecas: c.pecas.length, dia: c.dia, gente: c.gente });
  return l;
}
/** Report: the person loses their face, the fact stays, the drawing appears, and nothing reaches anyone without their yes. Then comes who did it, the holding to account and the return, and the case closes only with the three locks.
 * meu: the person wrote their own story. sozinha: the AI started it, and the yes belongs to whoever told the example. codigo is an example, and says so */
export function roteiroDenuncia(id, { meu = false, sozinha = false, codigo = `DEMO-${Array.from({ length: 4 }, () => '23456789ACEFHJKMNPRTUVXY'[Math.floor(Math.random() * 24)]).join('')}` } = {}) {
  const c = D.casos[id] ?? D.casos.crime, tirou = [...new Set(c.relato.filter(Array.isArray).map(p => D.sai[p[1]]))], etapa = n => ({ t: 'etapa', n }), cena = (qual, texto, mais) => ({ t: 'denuncia', qual, texto, ...mais });
  const tranca = (n, texto = '') => cena('tranca', texto, { n, gira: c.aberta !== n });
  return [{ t: 'ia', texto: meu ? D.ia.intro : sozinha ? `${D.toques[id]}. ${D.ia.comeca}` : D.ia.comeca }, { t: 'quando', dia: 1, hora: '' }, etapa(0), cena('relato', '', { tirou, fato: c.fato }), etapa(1), cena('some', D.ia.some), etapa(2), cena('foto', c.limpa?.[0] ?? D.foto.texto), etapa(3), cena('separa', c.detetive), { t: 'ia', texto: D.separa.regra },
    etapa(4), cena('rastro', c.inteligencia), { t: 'ia', texto: D.ia.voz(relatosDe(c)) }, ...(c.rede ?? []).map((texto, n) => cena('rede', texto, { n })), etapa(5), cena('lacre', D.lacre.texto(codigo), { codigo }), sozinha ? { t: 'ia', texto: D.convite.entrega } : { t: 'pergunta', qual: 'entregar', caso: c }, etapa(6), cena('chega', c.entrega, { destino: c.destino }),
    { t: 'quando', dia: c.dia, hora: '' }, cena('volta', c.resposta, { codigo }), tranca(0), { t: 'ia', texto: D.ia.naoPara }, etapa(7), cena('quem', c.quem.texto), cena('guarda', D.ia.todos), { t: 'quando', dia: c.dia + 5, hora: '' }, etapa(8), cena('cobra', c.cobra.texto), { t: 'quando', dia: c.dia + 12, hora: '' }, tranca(1, c.pena),
      etapa(9), ...c.volta.map((texto, n) => cena('retorno', texto, { n })), tranca(2), cena('fecho', ''), { t: 'fim', denuncia: true, aberta: c.aberta !== undefined, meu }];
}
/** How long to leave for reading: a little per letter, with a floor and a ceiling */
export const leitura = (texto = '', porLetra = 42) => Math.min(6500, Math.max(1100, 500 + texto.length * porLetra));
/** The time of each step of Report: that of the whole animation, and never less than the time to read */
const DA_DENUNCIA = { relato: 7600, some: 5200, foto: 5200, separa: 5600, rastro: 6200, rede: 5200, lacre: 4600, chega: 4200, volta: 5200, guarda: 4600, tranca: 4200, quem: 6400, cobra: 6400, retorno: 4200, fecho: 2600 };
const DEPOIS = { quando: 500, etapa: 0, ocorrencia: 1900, pedido: 1500, gente: 1500, provas: 300, atraso: 2300, caem: 2600, limpo: 2600, empresta: 2000, volta: 350, recolhe: 2600 };

export function andar({ passos, aoPasso, ritmo = 1, porLetra = 42 }) {
  const fim = new AbortController(), sinal = fim.signal; let parado = null, soltar = null, pular = null;
  const espera = async ms => { if (ms > 0 && ritmo > 0 && !sinal.aborted) await new Promise(ok => { const t = setTimeout(ok, ms * ritmo); pular = () => { clearTimeout(t); ok(); }; }); pular = null; while (parado && !sinal.aborted) await parado; };
  const pronto = (async () => {
    for (const p of passos) {
      while (parado && !sinal.aborted) await parado; if (sinal.aborted) return false;
      await aoPasso(p, sinal); if (sinal.aborted) return false;
      if (p.t !== 'pergunta' && p.t !== 'fim') await espera(p.t === 'denuncia' ? Math.max(DA_DENUNCIA[p.qual], leitura(p.texto, porLetra)) : DEPOIS[p.t] ?? leitura(p.texto, porLetra) + (p.t === 'virada' ? 1800 : 0)); if (sinal.aborted) return false;
    }
    return true;
  })();
  return {
    pronto, sinal,
    pausar() { parado ??= new Promise(ok => { soltar = ok; }); pular?.(); },
    continuar() { const s = soltar; parado = soltar = null; s?.(); },
    adiantar() { if (!parado) pular?.(); },
    parar() { fim.abort(); this.continuar(); pular?.(); },
    get pausado() { return !!parado; }
  };
}
