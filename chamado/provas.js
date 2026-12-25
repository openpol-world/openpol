// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The presentations' demonstrations. Where possible, the real code of the house runs on the visitor's device.
import { T, el, botao, num, icone, fora } from './comum.js';
import { Diario } from '../nucleo/diario.js';
import { Contas } from '../conselho/contas.js';
const aviso = (certo, texto) => el(`div.op-aviso.ch-diz${certo ? '' : '.atencao'}`, el('p', texto));

const desenho = chama => { const caixa = el('div.il-caixa'); chama().then(e => caixa.replaceChildren(e), () => caixa.remove()); return caixa; };
export const nascimento = () => desenho(async () => (await import('../forja/nascer.js')).nascimento({ aberto: true }));
export const cerco = () => desenho(async () => (await import('../contrainteligencia/cerco.js')).cerco({ aberto: true }));
export function sinais(f) {
  const total = f.partes.filter(p => p[1]).length, achados = new Set(), diz = el('div', { role: 'status' }), conta = el('b', f.conta(0, total));
  const partes = f.partes.map(([texto, sinal, por], i) => el('button.ch-parte', { type: 'button', onclick: e => { if (sinal) { achados.add(i); e.currentTarget.classList.add('achou'); } else e.currentTarget.classList.add('comum'); conta.textContent = f.conta(achados.size, total); diz.replaceChildren(aviso(!!sinal, sinal ? por : f.nao), achados.size === total ? el('p.ch-fim', f.fim) : ''); } }, texto));
  return el('div.ch-duas', el('div.ch-balao', el('small', f.de), el('div', partes)), el('div', el('p.ch-conta', conta), diz));
}
export function escolher(f) {
  const diz = el('div', { role: 'status' }), lista = el('div.op-escolhas', f.opcoes.map(([texto, certo, por]) => el('button', { type: 'button', 'aria-pressed': 'false', onclick: e => { lista.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); diz.replaceChildren(aviso(certo, por), f.nota ? el('p.op-nota', f.nota) : ''); } }, texto)));
  return el('div.ch-duas', lista, diz);
}
export function diario(f) {
  const d = new Diario({ agora: () => new Date(Date.UTC(2026, 11, 23)) }), diz = el('div', { role: 'status' }), lista = el('ol.ch-diario'), campos = [];
  const refazer = () => { d.ler().forEach((l, i) => { campos[i].value = l.oque; }); lista.querySelectorAll('li').forEach(x => x.removeAttribute('data-quebrou')); diz.replaceChildren(); };
  const conferir = async () => { const r = await d.conferir(d.ler().map((l, i) => ({ ...l, oque: campos[i].value }))); lista.querySelectorAll('li').forEach((x, i) => x.toggleAttribute('data-quebrou', !r.inteiro && i + 1 >= r.linha)); diz.replaceChildren(aviso(r.inteiro, r.inteiro ? f.inteiro : f.quebrou(r.linha))); };
  (async () => { for (const [quem, oque] of f.linhas) await d.anotar({ quem, oque }); lista.replaceChildren(...d.ler().map((l, i) => { const c = campos[i] = el('input', { value: l.oque, 'aria-label': `${f.linha(l.n)}, ${l.quem}`, autocomplete: 'off', maxlength: 80 }); c.value = l.oque; return el('li', el('b', l.quem), c, el('code', { title: f.selo }, l.selo.slice(0, 8))); })); })();
  return el('div', lista, el('div.op-botoes', botao(f.conferir, conferir, '.cheio'), botao(f.refazer, refazer)), diz);
}
export function botaoCerto(f) {
  const palco = el('div.ch-palco'), tempos = []; let inicio = 0;
  const acertou = () => { tempos.push((performance.now() - inicio) / 1000); tempos.length === 1 ? entre() : fim(); };
  const bt = (t, classe = '') => el(`button${classe}`, { type: 'button', onclick: () => { if (t === f.alvo) acertou(); } }, t);
  const abre = i => { palco.replaceChildren(i ? el('div.ch-calma', el('h4', f.titulo), el('p', f.calma), bt(f.alvo, '.op-botao.cheio')) : el('div.ch-confusa', f.ruim.map(t => bt(t)))); palco.scrollIntoView({ block: 'nearest' }); inicio = performance.now(); };
  const entre = () => palco.replaceChildren(el('p.op-numero', el('b', f.tempo(num(tempos[0], 1))), el('span', f.tela[0])), botao(f.seguinte, () => abre(1), '.cheio'));
  const fim = () => palco.replaceChildren(el('div.ch-tempos', tempos.map((s, i) => el('p.op-numero', el('b', f.tempo(num(s, 1))), el('span', f.tela[i])))), el('p', { role: 'status' }, f.fim(...tempos)), botao(f.de_novo, comeca));
  const comeca = () => { tempos.length = 0; abre(0); }; palco.append(botao(f.comecar, comeca, '.cheio')); return palco;
}
export function traduzir(f) {
  const fala = el('strong', { dir: 'auto' }, f.frase), diz = el('p.op-suave', { role: 'status' }), campo = el('input', { id: 'ch-lingua', dir: 'auto', maxlength: 80, autocomplete: 'off', placeholder: f.exemplo.split(' / ')[0], oninput: () => { fala.textContent = campo.value.trim() || f.frase; diz.textContent = campo.value.trim().length > 5 ? f.fim : ''; } });
  return el('div.ch-duas', el('div', el('blockquote.ch-frase', f.frase), el('div.op-campo', el('label', { for: 'ch-lingua' }, f.campo), campo, el('small', f.exemplo)), diz), el('figure.ch-celular', el('div.op-porta', el('span.op-marca', 'OpenPOL'), fala, el('span.op-botao.cheio', f.botao)), el('figcaption.op-suave', f.tela)));
}
export function maquina(f, m) {
  const diz = el('div.op-bloco.ch-maquina', { role: 'status' }), mostra = gb => { const n = num(Math.floor(gb * .8 / .5)), [h, p] = gb === 0 ? m.semPlaca : gb > 100 ? m.servidor(n) : m.comPlaca(n); diz.replaceChildren(el('h4', h), el('p.op-suave', p), gb ? el('p.op-nota', m.conta) : ''); };
  const grupo = el('div.op-escolhas', { role: 'group', 'aria-label': f.p }, m.maquinas.map(([nome, gb]) => el('button', { type: 'button', 'aria-pressed': 'false', onclick: e => { grupo.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); mostra(gb); } }, nome))); diz.append(icone('forja'), el('p.op-suave', T.comum.toque)); return el('div.ch-duas', grupo, diz);
}
export function cofre(t) {
  const TRES = [1, 2, 3].map(n => `chave-${n}`), NOVAS = TRES.map(k => `nova-${k}`), cheio = () => { const x = new Contas({ ano: 100000, chaves: TRES }); for (let i = 0; i < 6; i++) x.entrar({ quem: `pessoa ${i}`, valor: 900, dia: 1 }); return x; }, gasta = (x, chaves) => x.sair({ para: 'hospedagem', valor: 500, dia: 2, chaves }), diz = el('div', { role: 'status' }, el('p.op-suave', T.comum.toque)), chaves = el('div.ch-chaves', { 'aria-hidden': 'true' }, TRES.map(() => el('i')));
  const abriu = f => { try { f(); return true; } catch { return false; } }, R = v => num(v), usa = (quais, texto, ok) => { chaves.dataset.ok = ok; [...chaves.children].forEach((k, i) => k.toggleAttribute('data-usa', quais.includes(i))); diz.replaceChildren(el(`div.op-aviso.ch-diz${ok ? '' : '.atencao'}`, el('b', ok ? t.aceito : t.negado), el('p', texto))); };
  const faz = { uma: () => usa([0], t.porque.uma, abriu(() => gasta(cheio(), TRES.slice(0, 1)))), mesma: () => usa([0], t.porque.mesma, abriu(() => gasta(cheio(), [TRES[0], TRES[0]]))), demais: () => usa([], t.porque.demais(R(cheio().entrar({ quem: 'x', valor: 50000, dia: 1 }).fica)), false), cadeira: () => usa([], t.porque.cadeira, false),
    antiga: () => { const x = cheio(); x.passar({ chaves: TRES.slice(0, 2), novas: NOVAS }); usa([0, 1, 2], t.porque.antiga, abriu(() => gasta(x, TRES))); }, certo: () => usa([0, 1], t.porque.certo, abriu(() => gasta(cheio(), TRES.slice(0, 2)))) };
  const lista = el('div.op-escolhas', t.tentativas.map(([nome, id]) => el('button', { type: 'button', 'aria-pressed': 'false', onclick: e => { lista.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); faz[id](); } }, nome))); return el('div.ch-duas', lista, el('div', chaves, diz));
}
export const hoje = f => { const caixa = el('div'); import('./hoje.js').then(m => caixa.append(m.hoje(f)), () => caixa.append(el('p', f.fora))); return caixa; };
