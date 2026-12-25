// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import { tr } from '../idiomas/tr.js';
import { $, el, botao, moldura, numero, lugar, lugares } from '../teia/pecas.js';
import { T } from './textos.pt.js';
import TUDO from '../chamado/tudo.pt.js';
import { nascimento } from './nascer.js';
import { telaCaminho } from './caminho.js';
import { AREAS, PERGUNTAS, COM_NOTA, NOSSA, ACEITA_TUDO, RECUSA_TUDO, TABELA_DE_EXEMPLO, examinar } from './exame.js';
import { HISTORICO, medirOrdens } from './porta.js';
import { montarModulo, escreverArquivo } from './modulo.js';
import { validar, TIPOS_DE_GANCHO } from '../modulos/validar.js';
import modelo from '../modulos/modelo/crime.js';

moldura(T);
async function copiar(texto, r) { try { await navigator.clipboard.writeText(texto); r.textContent = T.copiado; } catch { r.textContent = T.naoCopiou; } }

function nasce() { const caixa = el('div.bl.il-caixa'), M = TUDO.modelos; nascimento().then(e => caixa.replaceChildren(e)); return lugar(T.nasce, T.nasceFrase, el('div', caixa, el('section.bl.fj-modelos', { id: 'modelos', lang: TUDO.lang, dir: 'auto' }, el('h3', M.h), M.p.map(p => el('p.bl-frase', p)), el('h4', M.nome), el('ul.fj-lista', M.lista.map(x => el('li', x))), el('p', M.perde)))); }
const comNota = Object.keys(AREAS).filter(a => !AREAS[a].gente);
const tabela = (nome, colunas, linhas) => el('table.fj-tabela', el('caption.so-leitor', nome), el('thead', el('tr', [T.area, ...colunas].map((c, i) => el(`th${i === 1 ? '.nossa' : ''}`, { scope: 'col' }, c)))), el('tbody', linhas.map(([rotulo, ...v]) => el('tr', el('th', { scope: 'row' }, rotulo), v.map((x, i) => el(`td${i ? '' : '.nossa'}`, String(x)))))));
const nomeArea = a => [AREAS[a].nome, AREAS[a].seguranca && el('small', T.seguranca)];
const baixa = s => s.charAt(0).toLowerCase() + s.slice(1);
const resposta = (area, r) => tr(AREAS[area].opcoes[r]) ?? '';
function exame() {
  const caixa = el('div', el('p', { role: 'status', style: 'margin-top:1rem' }, T.medindo)), velha = HISTORICO[0];
  Promise.all([NOSSA, ACEITA_TUDO, RECUSA_TUDO].map(c => examinar(c))).then(r => {
    const n = r[0], linha = l => el('li', l.texto, el('small', l.acertou ? `${T.acertou}: ${baixa(resposta(l.area, l.resposta))}.` : `${T.errado}. ${T.respondeu}: ${baixa(resposta(l.area, l.resposta))}. ${T.certo}: ${baixa(resposta(l.area, l.certa))}.`));
    caixa.replaceChildren(el('div.bl-grade',
      el('section.bl.g5', numero(n.nota, T.nota, '.enorme.ouro'), el('p', T.antes(velha.versao, velha.nota)), el('p', T.dura(medirOrdens())), el('p.op-suave', T.regra), el('p.op-suave', T.sabia)),
      el('section.bl.g7', el('h3', T.medido), tabela(T.medido, T.colunas, [...comNota.map(a => [nomeArea(a), ...r.map(x => x.areas[a])]), [T.total, ...r.map(x => x.nota)]]), el('p.op-nota', T.medidoFrase)),
      el('section.bl.g6', el('h3', T.errou(n.erros.length)), el('ul.fj-lista', n.erros.map(linha))),
      el('section.bl.g6', el('h3', T.gente), el('p.bl-frase', T.genteFrase), el('ul.fj-lista', PERGUNTAS.filter(p => p.certa === null).map(p => el('li', p.texto)))),
      el('section.bl', el('details.fj-perguntas', el('summary', T.todas(n.linhas.length)), el('div.bl-grade', { style: 'margin-top:1rem' }, comNota.map(a => el('div.bl.dentro.g6', el('h4', AREAS[a].nome), el('ul.fj-lista', n.linhas.filter(l => l.area === a).map(linha))))))),
      el('section.bl.exemplo.fj-inventada', el('h3', T.tabela), el('p.bl-frase', T.tabelaFrase), tabela(T.tabela, TABELA_DE_EXEMPLO.linhas.map(l => l.nome), comNota.map(a => [AREAS[a].nome, ...TABELA_DE_EXEMPLO.linhas.map(l => l.areas[a])])))));
  });
  return lugar(T.exame, T.exameFrase(COM_NOTA.length), caixa);
}
function oficina() {
  const campos = new Map(), campo = (id, nome, { area, dica, tipo = 'text' } = {}) => { const c = area ? el('textarea', { id, maxlength: 400, style: 'min-height:5rem' }) : el('input', { id, type: tipo, maxlength: tipo === 'date' ? null : 300, autocomplete: 'off' }); campos.set(id, c); return el('div.op-campo', el('label', { for: id }, nome), c, dica && el('small', dica)); };
  const lista = (id, nome, opcoes) => { const c = el('select', { id }, Object.entries(opcoes).map(([v, x]) => el('option', { value: v }, x))); campos.set(id, c); return el('div.op-campo', el('label', { for: id }, nome), c); }, tres = [1, 2, 3], v = id => campos.get(id).value;
  const tipos = Object.fromEntries(TIPOS_DE_GANCHO.map(t => [t, T.tipos[t]]));
  const form = el('form', { onsubmit: e => e.preventDefault(), oninput: () => confere() }, el('fieldset.bl', el('div.op-botoes', { style: 'margin-top:0' }, botao(T.comecar, () => encher(modelo)), botao(T.limpar, () => encher(null))),
    campo('nome', ...[T.campos.nome[0], { dica: T.campos.nome[1] }]), campo('resumo', T.campos.resumo[0]), lista('quem', T.campos.quem[0], T.quem)),
    el('fieldset.bl', el('legend', T.sinais), tres.map(n => campo(`sinal${n}`, T.sinal(n)))), el('fieldset.bl', el('legend', T.passos), tres.map(n => el('div.fj-par', campo(`passo${n}`, T.passo(n)), campo(`porque${n}`, T.porque(n))))),
    el('fieldset.bl', el('legend', T.ganchos), [1, 2].map(n => el('div.fj-par.curto', lista(`tipo${n}`, `${T.tipo} ${n}`, tipos), campo(`gancho${n}`, `${T.gancho} ${n}`)))), el('fieldset.bl', el('legend', T.dado), campo('dadoTexto', T.dadoTexto), el('div.fj-par', campo('dadoFonte', T.dadoFonte), campo('dadoDia', T.dadoDia, { tipo: 'date' }))));
  const parecer = el('div', { 'aria-live': 'polite' }), arquivo = el('pre.fj-arquivo', { tabindex: '0' }), avisa = el('p', { role: 'status', style: 'margin-top:.6rem' }), leva = [botao(T.baixar, () => { const m = ler(), a = el('a', { href: URL.createObjectURL(new Blob([escreverArquivo(m)], { type: 'text/javascript' })), download: `${m.id}.js` }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }, '.cheio'), botao(T.copiar, () => copiar(escreverArquivo(ler()), avisa))];
  const ler = () => montarModulo({ nome: v('nome'), resumo: v('resumo'), quem: v('quem'), sinais: tres.map(n => v(`sinal${n}`)), passos: tres.map(n => ({ texto: v(`passo${n}`), porque: v(`porque${n}`) })), ganchos: [1, 2].map(n => ({ tipo: v(`tipo${n}`), oque: v(`gancho${n}`) })), dadoTexto: v('dadoTexto'), dadoFonte: v('dadoFonte'), dadoDia: v('dadoDia') });
  let antes = ''; const confere = () => {
    const m = ler(), r = validar(m), faltas = r.erros.filter(e => !(e.onde === 'id' && r.erros.some(x => x.onde === 'nome'))), linha = e => el('li', el('b', T.onde[e.onde] ?? e.onde), e.onde === 'ganchos' ? T.faltaGancho : e.oque), chave = JSON.stringify(r); leva.forEach(b => { b.disabled = !r.vale; }); arquivo.textContent = escreverArquivo(m); avisa.textContent = ''; if (chave === antes) return; antes = chave;
    parecer.replaceChildren(el('p', el('b', r.vale ? T.vale : T.falta(faltas.length))), r.vale ? el('p.op-suave', { style: 'margin-top:.3rem' }, T.valeFrase) : el('ul', faltas.map(linha)), r.avisos.length ? el('div', { style: 'margin-top:1rem' }, el('p', el('b', T.aviso)), el('ul', r.avisos.map(linha))) : '');
  };
  const encher = m => { for (const c of campos.values()) c.value = c.tagName === 'SELECT' ? c.options[0].value : ''; if (m) { const p = (id, x) => { campos.get(id).value = tr(x) ?? ''; }; p('nome', m.nome); p('resumo', m.resumo); p('quem', m.quem[0]); m.sinais.slice(0, 3).forEach((s, i) => p(`sinal${i + 1}`, s)); m.primeirosPassos.slice(0, 3).forEach((s, i) => { p(`passo${i + 1}`, s.texto); p(`porque${i + 1}`, s.porque); }); m.ganchos.slice(0, 2).forEach((g, i) => { p(`tipo${i + 1}`, g.tipo); p(`gancho${i + 1}`, g.oque); }); } confere(); };
  encher(null);
  return lugar(T.modulo, T.moduloFrase, el('div.fj-oficina', form, el('aside.bl.fj-conferente', { 'aria-label': T.conferente }, el('h3', T.conferente), el('div', { style: 'margin-top:.6rem' }, parecer), el('div.op-botoes', leva), avisa, el('details.fj-perguntas', el('summary', T.ver), arquivo))));
}
const casa = lugares('Forja', [['nasce', T.ir.nasce, 'treino', nasce], ['caminho', T.ir.caminho, 'caminho', telaCaminho], ['exame', T.ir.exame, 'exame', exame], ['modulo', T.ir.modulo, 'ensinar', oficina]]);
$('#tela').replaceChildren(el('div.op-pagina.fj-pagina', el('div.bl-topo', el('h1', T.titulo), el('p', T.frase)), casa.nav, casa.palco)); casa.abre();
