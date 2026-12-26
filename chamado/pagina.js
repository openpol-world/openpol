// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The main page: the drawing follows the reading, the seven steps move and the pact lights a light.
import { $, el, T, calmo, botao, janela, noProjeto, base, juntarGente, asMissoes } from './comum.js';
import { povo } from './povo.js';
import { acender } from './seis.js'; import { etapas } from './etapas.js';
const t = T.inicio; asMissoes();

const nasce = $('#nasce');
if (nasce) new IntersectionObserver((e, olho) => { if (!e.some(x => x.isIntersecting)) return; olho.disconnect(); import('../forja/nascer.js').then(m => m.nascimento()).then(d => nasce.replaceChildren(d), () => {}); }, { rootMargin: '700px' }).observe(nasce);

const GUARDA = 'openpol-pacto'; let luzes = null, acesa = false, mudaGente = () => {};
const lembra = { ler() { try { return localStorage.getItem(GUARDA); } catch { return null; } }, por() { try { localStorage.setItem(GUARDA, '1'); } catch { } } };
function assinado(ja) {
  const casa = noProjeto(); acesa = true; luzes?.ir(1, ja || calmo()); mudaGente(); $('#pacto h2').textContent = t.fecho.assinado; $('#recado').textContent = casa ? t.fecho.github : t.fecho.soAqui; $('#assinar').remove();
  $('#acoes').prepend(...[casa && el('a.op-botao.cheio', { href: casa }, t.fecho.estrela), el(`a.op-botao${casa ? '' : '.cheio'}`, { href: `${base}casa/` }, t.fecho.frente)].filter(Boolean));
  import('./sem-conta.js').then(m => $('#acoes').after(m.semConta('h3')), () => {}); // without it, the page is still whole
}
$('#assinar').addEventListener('click', () => { const d = janela(t.fecho.botao, el('ul.ch-pacto', t.fecho.pacto.map(x => el('li', x)))); $('.op-botoes', d).prepend(botao(t.fecho.assino, () => { d.close(); lembra.por(); assinado(); $('#pacto').focus({ preventScroll: true }); }, '.cheio')); });
$('#cartaz').addEventListener('click', async () => (await import('./cartaz.js')).cartaz());
if (lembra.ler()) assinado(true);

const passos = [...document.querySelectorAll('.ch-cena')];
// A scene can have two drawings: the one in `antes` turns into its own while the text arrives. Whoever asked for less motion sees only its own
const quadros = passos.flatMap(p => p.dataset.antes && !calmo() ? [[p, p.dataset.antes, .16], [p, p.dataset.cena, .55]] : [[p, p.dataset.cena, .5]]);
const desenho = povo($('#povo'), quadros.map(q => q[1]));
if (desenho) {
  // The scrolling is the browser's. Here we only read how far down the text the person is.
  // When it stops halfway, the drawing finishes forming in the nearest scene.
  let parou; const ler = ja => { const meio = innerHeight / 2, c = quadros.map(([p, , onde]) => { const r = p.getBoundingClientRect(); return r.top + r.height * onde; }); let i = 0; while (i < c.length - 1 && c[i + 1] <= meio) i++; const aqui = i + (i < c.length - 1 ? Math.min(1, Math.max(0, (meio - c[i]) / (c[i + 1] - c[i]))) : 0); desenho.ir(aqui, ja === true); clearTimeout(parou); parou = setTimeout(() => desenho.ir(Math.round(aqui)), 220); };
  addEventListener('scroll', ler, { passive: true }); addEventListener('resize', ler); ler(true);
} else document.body.classList.add('sem-desenho');
// The crowd stays beneath the whole page. The story says what it does; on the rest of the page, it only follows along.
const CENA = { livro: 'feito', pinguim: 'feito', virus: 'feito', rede: 'feito', enxame: 'sozinho', alarme: 'sozinho', filha: 'sozinho', voz: 'sozinho', cerco: 'todos', trancas: 'todos', pacto: 'todos' }, historia = $('.ch-historia'), fecho = $('#pacto');
juntarGente('perto').then(muda => {
  mudaGente = () => {
    const meio = innerHeight * .55; if (fecho.getBoundingClientRect().top < meio) return muda(acesa ? 'nossa' : 'falta'); if (historia.getBoundingClientRect().bottom < meio) return muda('calma');
    const p = passos.findLast(x => x.getBoundingClientRect().top <= meio) ?? passos[0]; muda(CENA[p.dataset.cena] ?? p.dataset.cena);
  }; addEventListener('scroll', mudaGente, { passive: true }); mudaGente();
});
acender($('.op-seis')); etapas($('#plano'));
// Is the visitor's country missing? The list of countries is only read when the person gets close
new IntersectionObserver(async (e, olho) => { if (!e.some(x => x.isIntersecting)) return; olho.disconnect(); $('#lugar-pais').replaceWith((await import('./convida.js')).convidaPais()); }, { rootMargin: '900px' }).observe($('#casa'));
new IntersectionObserver((e, olho) => { if (!e.some(x => x.isIntersecting)) return; olho.disconnect(); luzes = povo($('#luzes'), ['falta', 'pronta'], { foco: l => l > 900 ? [.5, .5, .46] : [.5, .46, .52] }); luzes?.ir(acesa ? 1 : 0, true); }, { rootMargin: '600px' }).observe($('#pacto'));
