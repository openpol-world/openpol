// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The invitation at the foot of each room: says it is a demonstration and shows what is left to build.
import { el } from '../teia/pecas.js';
import { icone } from '../design/pecas/icones.js';
import { FRENTES, TAMANHOS } from './frentes.pt.js';
import { levar } from './levar.js';
import MAIS from './mais.pt.js';
export const TEXTO = { selo: 'Demonstração', titulo: 'Esta sala ainda não funciona de verdade.', frase: 'O que você viu roda só no seu aparelho, com casos inventados. Falta gente para construir a de verdade.', falta: 'O que falta', nesta: 'Trabalhar nesta frente', casa: 'Voltar ao chamado', de: n => `Convite para construir: ${n}` };
const PROPRIO = { forja: { titulo: 'Esta IA está nascendo.', frase: 'O caminho está desenhado, e o exame já roda. Falta gente, um modelo aberto e máquinas para começar.' } };
export function convite(id, t = { ...TEXTO, ...PROPRIO[id] }) {
  const f = FRENTES.find(x => x.id === id); if (!f) throw new Error(`Não existe a frente "${id}".`);
  return el('aside.op-pagina.ch-convite', { 'aria-label': t.de(f.nome) }, el('div.op-bloco',
    el('div.op-bloco-topo', icone(f.icone), el('h2', t.titulo), el('span.op-etiqueta', { 'data-tom': 'exemplo' }, t.selo), el('p', t.frase)),
    el('h3', t.falta), el('ul.ch-tarefas', f.tarefas.slice(0, 3).map(([, titulo, tamanho]) => el('li.op-bloco', el('b', titulo), el('span', TAMANHOS[tamanho])))),
    el('div.op-botoes', el('a.op-botao.cheio', { href: `../casa/#${id}` }, t.nesta), el('a.op-botao', { href: '../#inicio' }, t.casa))));
}
const aqui = document.querySelector('script[data-frente]');
if (aqui) { document.head.append(el('link', { rel: 'stylesheet', href: new URL('./convite.css', import.meta.url).href })); (document.querySelector('main') ?? document.body.lastElementChild).after(convite(aqui.dataset.frente), aqui.dataset.frente === 'delegacia' ? levar('contatos', { titulo: MAIS.levar.contatos }) : levar('sala')); }
