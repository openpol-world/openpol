// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The SOS: one tap, one sentence; what the person can do now comes first. Nothing leaves the device.
// Risk to life, child and violence cases do not get here: app.js shows the official contact first.
import { h, botao, botoes, copiar } from './tela.js';
import { doPasso, numeros } from './cartoes.js';
import { SITUACOES as COM_PEDIDO } from './pedidos.js';
import A from './acionar.pt.js';
import S from './sos.pt.js';
import { SIGLA } from '../idiomas/tr.js';

/** Ready texts for the person to copy and send. While nobody is answering, all the steps are theirs: none is hidden as "ours". */
export const PLANO = {
  pagamento: { pedidos: ['banco'] }, 'conta-tomada': { pedidos: ['plataforma', 'operadora'] }, chantagem: { pedidos: ['plataforma'] }, 'video-falso': { pedidos: ['plataforma'] },
  aparelho: { pedidos: ['banco', 'operadora'] }, 'odio-coordenado': { pedidos: ['plataforma', 'autoridade'] }, perseguicao: { pedidos: ['autoridade'] }, 'sistema-parado': { pedidos: ['autoridade'] }, outro: { pedidos: ['autoridade'] }
};
const selo = () => h('span.sc-selo', S.selo);
const comCopia = texto => { const b = botao(S.registro.copiar, () => copiar(texto, b, S.registro.copiado)); return b; };

// Speaking. If the browser understands voice on the device, nothing leaves it. If not, the line warns, before the first tap, that the voice may go through the browser's company.
// The text lands in the box for the person to check, and gets the same danger reading as typed text. If the microphone fails, the safety net appears.
let calar = null;
/** Turns off the microphone. Must be called on every screen change and on quick exit */
export const calarVoz = () => calar?.();
export async function juntarVoz(area, lugar, rede) {
  const Voz = globalThis.SpeechRecognition ?? globalThis.webkitSpeechRecognition, lang = document.documentElement.lang; if (!Voz) return;
  let dentro = false; try { dentro = await Voz.available?.({ langs: [lang], processLocally: true }) === 'available'; } catch { /* this browser cannot tell: the warning applies */ }
  try { if ((await navigator.permissions.query({ name: 'microphone' })).state === 'denied') return; } catch { }
  let voz = null; const falha = h('div.sc-voz', { role: 'status' }), b = botao(S.falar, () => {
    if (voz) return voz.stop(); let ouviu = false, largou = false; const minha = voz = new Voz(); voz.lang = lang; if (dentro) voz.processLocally = true;
    const fim = () => { if (voz !== minha) return; voz = calar = null; b.textContent = S.falar; if (!ouviu && !largou && area.isConnected) falha.replaceChildren(h('p.op-aviso.atencao', S.vozFalhou), h('h2.sc-olho', S.perigo), rede()); };
    calar = () => { largou = true; minha.abort(); fim(); };
    voz.onresult = ev => { const dito = [...ev.results].map(r => r[0].transcript).join(' ').trim(); if (!dito || largou || !area.isConnected) return; ouviu = true; area.value = `${area.value} ${dito}`.trim(); area.dispatchEvent(new Event('input')); };
    voz.onend = voz.onerror = fim; falha.replaceChildren(); b.textContent = S.ouvindo; try { voz.start(); } catch { fim(); }
  }); lugar.append(b, ...(dentro ? [] : [h('p.op-nota.sc-voz-fora', S.vozFora)]), falha);
}

export function pedir({ palavras, real, ouvir, risco, assumir, rede, convite }) {
  const area = h('textarea.sc-frase', { value: palavras, rows: 2, maxlength: 20000, autocomplete: 'off', 'aria-labelledby': 'sos-titulo', 'aria-describedby': 'sos-dica' }), erro = h('p.op-aviso.atencao.sc-erro', { role: 'alert' });
  const vai = botoes(botao(S.agir, () => { if (!area.value.trim()) { erro.textContent = S.vazio; area.focus(); } else ouvir(area.value); })); const fala = h('div'); juntarVoz(area, fala, rede);
  const lista = (nomes, faz) => Object.entries(nomes).map(([k, n]) => h('button', { type: 'button', onclick: () => faz(k) }, n));
  return [real && h('section.sc-antes', h('p.sc-verdade', S.aviso), botao(S.real, real, true)),
    h('section.chama', h('h1', { id: 'sos-titulo' }, S.titulo), area, h('p.op-nota', { id: 'sos-dica' }, S.dica), erro, vai, fala, convite, h('h2.sc-olho', S.ou), h('div.op-escolhas.sc-toques', lista(S.riscos, risco), lista(S.toques, assumir)))]; // The invitation to find phone numbers does not live here: in SOS, only what protects.
}

export async function agindo({ e, s, inq, trocar, mudou, guardar, acionar, soPassos = false }) {
  const F = S.faremos, V = S.voce, I = S.andaria, X = S.textos, { pedidos } = PLANO[s.id], largo = matchMedia('(min-width: 861px)').matches;
  // In a language the requests have not reached yet, the usual texts come first: a request in English is no use to the person's bank.
  const umToque = COM_PEDIDO.includes(s.id) && botoes(botao(A.abrir, acionar, A.sigla === SIGLA, { lang: A.sigla })), copiaveis = umToque && A.sigla === SIGLA ? [] : pedidos.map(destino => { inq.escreverPedido({ destino, detalhe: '' }); const texto = inq.textoDoPedido(); return h('details.op-detalhe', { open: largo }, h('summary', X.nomes[destino]), h('p.sc-papel', texto), botoes(comCopia(texto))); }); inq.reservado.pedido = null;
  mudou();

  const total = s.primeirosPassos.length, caixa = h('div.sc-um'), umPasso = foco => {
    const n = e.passo, p = s.primeirosPassos[n], segue = fez => { if (fez && !e.feitos.includes(n)) e.feitos.push(n); e.passo++; mudou(); umPasso(true); };
    if (!p) caixa.replaceChildren(h('p.sc-acao', { tabindex: '-1' }, V.fim), h('p.sc-porque', V.fimFrase), botoes(botao(V.rever, () => { e.passo = 0; mudou(); umPasso(true); })));
    else { const dizer = S.dizer[s.id]?.[n];
      caixa.replaceChildren(...[h('p.op-suave', V.conta(n + 1, total)), h('p.sc-acao', { tabindex: '-1' }, numeros(p.acao)), h('p.sc-porque', p.porque), dizer && h('div.sc-dizer', h('b', V.diga), h('p', dizer), comCopia(dizer)),
        p.contato && doPasso(p.contato), p.ponte && botoes(h('a.op-botao', { href: '../ponte/#parou' }, V.ponte)), botoes(botao(V.feito, () => segue(true), true), botao(V.depois, () => segue(false)))].flat(3).filter(Boolean)); }
    if (foco) caixa.querySelector('.sc-acao').focus();
  }; umPasso();

  const comoSeria = () => {
    const historia = h('ol.op-historia'), adiante = h('div'), umDia = ([dia, fatos]) => h('li', { tabindex: '-1' }, h('time', I.dia(dia), ' ', selo()), fatos.map(([quem, oque]) => h('p', oque, h('span.op-nota', quem))));
    const proximo = () => { const d = I.dias[e.dia]; adiante.replaceChildren(...(d ? [botoes(botao(I.ver(d[0]), () => { const li = umDia(d); historia.append(li); e.dia++; mudou(); proximo(); li.focus({ preventScroll: true }); li.scrollIntoView({ block: 'nearest' }); }))] : [])); };
    e.dia = Math.max(1, e.dia); historia.append(...I.dias.slice(0, e.dia).map(umDia)); proximo();
    return h('section.sc-metade', h('h2', I.titulo, ' ', selo()), h('details.op-detalhe', { open: e.dia > 1 }, h('summary', I.abrir), h('p.op-suave', I.frase), historia, adiante, h('p.op-nota', I.nota)));
  };

  const bo = await inq.bo();
  return [h('section.chama.sc-metade', h('h1', V.titulo), h('p.op-suave', S.entendi(S.toques[s.id]), ' ', h('button.sc-link', { type: 'button', onclick: trocar }, S.trocar)), caixa),
    h('section.sc-metade', h('h2', X.titulo), h('p', X.frase), copiaveis, umToque),
    ...(soPassos ? [] : [h('section.sc-metade.sc-faremos', h('h2', F.titulo), h('p.op-aviso.atencao', F.aviso), h('ul', [F.caso, F.provas, ...pedidos.map(d => F.pedidos[d]), F.rastro[s.id], F.equipe].map(x => h('li', x)))), comoSeria()]),
    h('section.sc-metade', h('h2', S.registro.titulo), h('p', S.registro.frase), h('details.op-detalhe', h('summary', S.registro.ler), h('p.sc-papel', bo.texto)), botoes(botao(S.registro.guardar, guardar)))];
}
