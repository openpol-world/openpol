// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// "Take this to someone": the same piece on every page and at the foot of each room.
// Social network links are ordinary links: no social network script enters the house, and nobody is tracked.
// In the Station, only the list of official contacts is offered. Someone's case must never become a message.
import { el } from '../teia/pecas.js';
import { PUBLICACAO } from './publicacao.js';
import MAIS from './mais.pt.js';
const t = MAIS.levar, raiz = new URL('..', import.meta.url).pathname;
const REDES = [
  ['X', (m, u) => `https://x.com/intent/post?text=${m}&url=${u}`],
  ['Facebook', (m, u) => `https://www.facebook.com/sharer/sharer.php?u=${u}`],
  ['LinkedIn', (m, u) => `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
  ['Telegram', (m, u) => `https://t.me/share/url?url=${u}&text=${m}`],
  ['Reddit', (m, u) => `https://www.reddit.com/submit?url=${u}&title=${m}`]
];

/** The public address of this page. Of everything after the #, only the presentation for an audience may go along. */
function endereco(pagina) {
  if (!PUBLICACAO.site) return '';
  const aqui = location.pathname.slice(raiz.length).replace(/index\.html$/, '');
  if (pagina === 'contatos') return PUBLICACAO.site + aqui.replace(/[^/]+\/$/, '') + 'contatos/';
  return PUBLICACAO.site + aqui + (pagina === 'para' ? location.hash.split('/')[0] : '');
}

export function levar(pagina, { titulo = [t.h, t.p], mensagem } = {}) {
  const quais = () => pagina === 'para' && location.hash.startsWith('#atacado') ? 'contatos' : pagina;
  const campo = el('textarea', { id: 'ch-mensagem', rows: 3, maxlength: 400 });
  const diz = el('p.op-suave', { role: 'status' });
  const inteira = () => [campo.value.trim(), endereco(quais())].filter(Boolean).join('\n');
  const link = nome => el('a.op-botao', { target: '_blank', rel: 'noreferrer noopener' }, nome, el('span.so-leitor', ` (${t.nova})`));
  const zap = link('WhatsApp'), redes = REDES.map(([nome, faz]) => [link(nome), faz]);

  const vai = el('bdi.op-nota.ch-vai'); // the address that goes along, in plain sight
  function ligar() {
    vai.textContent = endereco(quais());
    zap.href = `https://wa.me/?text=${encodeURIComponent(inteira())}`;
    for (const [a, faz] of redes) a.href = faz(encodeURIComponent(campo.value.trim()), encodeURIComponent(endereco(quais())));
  }
  function escrever() { campo.value = mensagem ?? t.mensagens[quais()] ?? t.mensagens.sala; ligar(); }
  async function copiar() {
    try { await navigator.clipboard.writeText(inteira()); diz.textContent = t.copiado; }
    catch { campo.select(); }
  }
  async function mandar() {
    if (!navigator.share) return copiar();
    // The address goes inside the text: handed over separately, many apps keep only one of the two
    try { await navigator.share({ text: inteira() }); } catch { /* the person gave up */ }
  }

  campo.addEventListener('input', ligar);
  addEventListener('hashchange', escrever);
  escrever();
  const fala = MAIS.lang.slice(0, 2) === document.documentElement.lang.slice(0, 2) ? {} : { lang: MAIS.lang, dir: 'ltr' };
  return el('section.op-pagina.ch-levar', { 'aria-labelledby': 'ch-levar-t', ...fala }, el('div.op-bloco',
    el('div', el('h2', { id: 'ch-levar-t' }, titulo[0]), el('p.op-suave', titulo[1])),
    el('div', el('div.op-campo', el('label', { for: 'ch-mensagem' }, t.campo), campo, vai, !PUBLICACAO.site && el('small', t.semEndereco)),
      el('div.op-botoes', el('button.op-botao.cheio', { type: 'button', onclick: mandar }, t.mandar), zap, el('button.op-botao', { type: 'button', onclick: copiar }, t.copiar)),
      el('details.ch-redes', el('summary', t.mais), el('div.op-botoes', redes.map(([a]) => a))), diz)));
}

const lugar = document.querySelector('#levar');
if (lugar) { const { pagina, titulo, frase, mensagem } = lugar.dataset, peca = levar(pagina, { mensagem, ...(titulo && { titulo: [titulo, frase] }) }); peca.id = 'levar'; lugar.replaceWith(peca); if (location.hash === '#levar') peca.scrollIntoView(); }
