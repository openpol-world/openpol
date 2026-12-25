// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// What to do today: real contacts from the reader's country. Loaded only when someone opens this step.
import { fala } from '../idiomas/tr.js';
import { el, base, fora, lingua, T } from './comum.js';
import { juntar, faltam, discavel, semAmbulancia } from '../modulos/indice.js';
import { PAPEIS, SEM_AMBULANCIA, QUAL_PAIS } from '../modulos/papeis.js';
import { telefone } from '../modulos/telefone.js';
import { onde, mudar, nomes, duvida } from '../modulos/onde.js'; import { pelaRede, daRede, FRASE } from '../modulos/pela-rede.js';
import { LINGUA } from '../idiomas/tr.js';
import { frasePais } from './convida.js';
const { lang, dataset } = document.documentElement, OUTRO = 'mundo', data = d => new Date(`${d}T12:00`).toLocaleDateString(LINGUA, { dateStyle: 'long' });

export function hoje(f) {
  let ids = null; const ajudar = () => el('a.ch-ajudar', { href: `${base}casa/#de1` }, f.ajudar);
  const contato = c => el('li.op-bloco.dentro.ch-contato', el('b', el('bdi', c.nome)), el('span.op-suave', c.assuntos.join('. ')), c.numero && el(`a.op-ligar${c.numero.length > 3 ? '.longo' : ''}`, { href: `tel:${discavel(c.numero)}` }, telefone(el, c.numero)), c.link ? el('p', fora(f.abrir, c.link)) : !c.numero && el('p', `${c.contato}.`), c.alcance && el('p', el('b', `${c.alcance}.`)), c.prazo && el('p', el('b', `${c.prazo}.`)), el('p', c.nota), el('p.op-nota', c.conferido ? f.conferido(data(c.conferido)) : f.aConferir, ' ', fora(f.fonte, c.fonte)));
  const diz = el('div', { role: 'status' }, el('p.op-suave', T.comum.toque)), aviso = el('div'), falta = el('p.op-nota');
  function mostrar() {
    const aqui = onde(), qual = duvida(), nomesDoQueFalta = faltam(aqui).map(id => fala(...PAPEIS[id].falta));
    // When in doubt, the screen asks. Saying that the contacts for that country are missing could be false.
    relogio.hidden = qual; relogio.textContent = daRede() ? FRASE : f.relogio;
    aviso.replaceChildren(...(qual ? [el('p.op-aviso.atencao', fala(...QUAL_PAIS.perigo))] : aqui === OUTRO ? [el('p.op-aviso.atencao', f.fora)] : [])); falta.hidden = qual || (aqui !== OUTRO && !nomesDoQueFalta.length);
    falta.replaceChildren(aqui === OUTRO ? frasePais() ?? f.trazer : f.falta(new Intl.ListFormat(lang).format(nomesDoQueFalta)), ' ', ajudar());
    if (ids) { const l = juntar(aqui, ids, lingua), sem = semAmbulancia(aqui, ids); diz.replaceChildren(...(sem ? [el('p.op-aviso.atencao', fala(...SEM_AMBULANCIA))] : []), l.length ? el('ul.ch-contatos', l.map(contato)) : sem ? '' : el('p', f.nada, ' ', ajudar())); }
  }
  const escolha = el('select', { id: 'ch-pais', onchange: e => { mudar(e.target.value); e.target.querySelector('[value=""]')?.remove(); mostrar(); } }, duvida() && el('option', { value: '', selected: true, disabled: true }, fala(...QUAL_PAIS.pergunta)), nomes(lingua).map(([v, nome]) => el('option', { value: v, selected: !duvida() && v === onde() }, nome)));
  const relogio = el('small', f.relogio);
  const lista = el('div.op-escolhas.ch-situacoes', f.situacoes.map(([nome, quais]) => el('button', { type: 'button', 'aria-pressed': 'false', 'data-nao-cobrir': innerWidth <= 640 && '', onclick: e => { lista.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); ids = quais; mostrar(); } }, nome)));
  pelaRede().then(achou => { if (!achou) return; escolha.value = onde(); escolha.querySelector('[value=""]')?.remove(); mostrar(); });
  mostrar(); return el('div', dataset.conferida && el('p.op-nota', T.comum.traduzida), el('div.ch-pais', el('label', { for: 'ch-pais' }, f.pais), escolha, relogio), aviso, el('div.ch-duas', lista, diz), falta);
}
