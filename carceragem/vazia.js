// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The two locks of Cell 01. Each key turns by itself, and only both together open it. There is nothing inside, and nothing is sent.
import { $ } from '../teia/pecas.js';
import x from './vazia.pt.js';
const casa = $('.vz-cena'), diz = $('[role=status]', casa), chaves = [...casa.querySelectorAll('.vz-chave')], ESPERA = 5, k = x.trancas; let volta = 0;
const solta = texto => { clearTimeout(volta); for (const c of chaves) { c.setAttribute('aria-pressed', 'false'); delete c.dataset.espera; } delete casa.dataset.aberta; if (texto) diz.textContent = texto; };
function gira(c) {
  if ('aberta' in casa.dataset) return; if (c.getAttribute('aria-pressed') === 'true') return solta(k.so); clearTimeout(volta); c.setAttribute('aria-pressed', 'true');
  if (chaves.every(q => q.getAttribute('aria-pressed') === 'true')) { for (const q of chaves) delete q.dataset.espera; casa.dataset.aberta = ''; diz.textContent = k.abriu; volta = setTimeout(() => solta(k.fechou), 9000); return; }
  c.dataset.espera = ''; diz.textContent = k.girou.replace('{n}', ESPERA); volta = setTimeout(() => solta(k.so), ESPERA * 1000);
}
for (const c of chaves) { c.disabled = false; c.addEventListener('click', () => gira(c)); }
