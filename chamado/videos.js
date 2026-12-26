// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The videos page arrives already written by videos/pagina.js. Here: watch in place, copy the text and share the file.
import { el, juntarGente } from './comum.js';
const tela = document.querySelector('#tela'), t = (await import(`../videos/textos/${tela.dataset.textos}.js`)).default, guardados = new Map(), podeArquivo = tipo => { try { return !!navigator.canShare?.({ files: [new File(['x'], tipo === 'video' ? 'a.mp4' : 'a.jpg', { type: tipo === 'video' ? 'video/mp4' : 'image/jpeg' })] }); } catch { return false; } };
async function copia(texto) {
  try { await navigator.clipboard.writeText(texto); return true; } catch { }
  const c = el('textarea', { 'aria-hidden': 'true', style: 'position:fixed;inset:0 auto auto 0;opacity:0' }); c.value = texto; document.body.append(c); c.select(); let foi = false; try { foi = document.execCommand('copy'); } catch { } c.remove(); return foi;
}
function assistir(f) {
  const d = f.dataset; if (f.querySelector('video')) return;
  document.querySelectorAll('.vd-ficha video').forEach(v => v.pause());
  const v = el('video', { controls: '', playsinline: '', preload: 'auto', poster: f.querySelector('img').src, 'aria-label': d.titulo }), capa = f.querySelector('.vd-capa'), diz = f.querySelector('.vd-diz');
  const fechar = el('button.op-botao.vd-fechar', { type: 'button', onclick: () => { v.pause(); v.removeAttribute('src'); v.load(); palco.remove(); f.classList.remove('tocando'); capa.hidden = false; capa.focus(); } }, t.fecharVideo), palco = el('div.vd-palco', v, fechar);
  v.addEventListener('error', () => { if (v.hasAttribute('src')) diz.textContent = t.naoTocou; }); v.addEventListener('play', () => document.querySelectorAll('.vd-ficha video').forEach(o => o !== v && o.pause()));
  capa.hidden = true; f.classList.add('tocando'); f.prepend(palco); v.src = d.arquivo; v.play().catch(() => { }); v.focus({ preventScroll: true }); f.scrollIntoView({ block: 'nearest' });
}
async function busca(d, conta) {
  const r = await fetch(d.arquivo); if (!r.ok) throw new Error(r.status); const total = +r.headers.get('content-length') || 0, partes = []; let veio = 0;
  for (const l = r.body.getReader(); ;) { const { done, value } = await l.read(); if (done) break; partes.push(value); veio += value.length; if (total) conta(Math.min(99, Math.round(veio / total * 100))); }
  return new File(partes, d.nome, { type: d.tipo === 'video' ? 'video/mp4' : 'image/jpeg' });
}
async function compartilhar(f, b) {
  const d = f.dataset, diz = f.querySelector('.vd-diz'), url = `${location.origin}${location.pathname}#${f.id}`;
  if (!navigator.share) { diz.textContent = await copia(url) ? t.linkCopiado : ''; return; }
  if (!podeArquivo(d.tipo)) { try { await navigator.share({ text: `${d.titulo}\n${url}` }); } catch { /* gave up */ } return; }
  // The device only opens the list of apps right after a tap. That is why there are two: one fetches the file, the other chooses where it goes
  if (!guardados.has(d.arquivo)) {
    b.disabled = true; try { guardados.set(d.arquivo, await busca(d, n => { b.textContent = t.buscando(n); })); b.textContent = t.escolher; b.classList.add('cheio'); } catch { b.textContent = t.compartilhar; diz.textContent = t.falhou; } b.disabled = false; b.focus({ preventScroll: true }); return;
  }
  // The text carries the address of the house. An app that does not take both together receives only the file
  const files = [guardados.get(d.arquivo)], junto = { files, text: f.querySelector('.vd-texto p').textContent };
  try { await navigator.share(navigator.canShare(junto) ? junto : { files }); } catch { /* gave up */ }
}
tela.addEventListener('click', async ev => {
  const f = ev.target.closest('.vd-ficha'), capa = ev.target.closest('.vd-capa'), b = ev.target.closest('[data-faz]'); if (!f) return;
  if (capa && f.dataset.tipo === 'video' && !ev.ctrlKey && !ev.metaKey && !ev.shiftKey) { ev.preventDefault(); assistir(f); }
  if (b?.dataset.faz === 'copiar') { const foi = await copia(f.querySelector('.vd-texto p').textContent); f.querySelector('.vd-diz').textContent = foi ? t.copiado : t.naoCopiou; if (!foi) f.querySelector('.vd-texto').open = true; }
  if (b?.dataset.faz === 'compartilhar') compartilhar(f, b);
});
document.querySelector('#copiar-frase').addEventListener('click', async () => { document.querySelector('#diz-frase').textContent = await copia(document.querySelector('#frase').textContent) ? t.mostre.sem[4] : ''; });
tela.querySelectorAll('button[hidden]').forEach(b => { b.hidden = false; });
const chegou = () => { const f = location.hash ? document.getElementById(location.hash.slice(1)) : null, g = f?.closest('details.vd-lingua'); if (g) g.open = true; f?.scrollIntoView(); }; addEventListener('hashchange', chegou); chegou();
juntarGente('calma');
