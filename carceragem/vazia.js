// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The two locks of Cell 01. One person turns a key, the seconds run, and the cell locks again. Alone, it never opens: to reach the other key, the hand lets go of the first. Nothing is sent.
import { $ } from '../teia/pecas.js';
import x from './vazia.pt.js';
const casa = $('.vz-cena'), h = $('.vz-diz h2', casa), p = $('.vz-diz p', casa), botoes = $('.vz-botoes', casa), numero = $('.vz-numero text', casa), chaves = [...casa.querySelectorAll('.vz-chave')], ESPERA = 5, k = x.trancas; let volta = 0, falta = 0;
const diz = (titulo, frase) => { h.textContent = titulo; p.textContent = frase; }, conta = n => { numero.textContent = `0${n}`; };
function solta() { clearInterval(volta); for (const c of chaves) c.setAttribute('aria-pressed', 'false'); delete casa.dataset.girou; conta(1); }
/** Locked again. Only now comes the question, and with it the two ways on */
function tranca() { solta(); botoes.hidden = false; diz(k.outra, k.so); }
function gira(c) {
  const eraEsta = c.getAttribute('aria-pressed') === 'true', haOutra = 'girou' in casa.dataset; if (eraEsta) return tranca();
  solta(); c.setAttribute('aria-pressed', 'true'); casa.dataset.girou = ''; falta = ESPERA; conta(falta); diz(k.h, haOutra ? k.troca : k.girou.replace('{n}', ESPERA)); volta = setInterval(() => { if (--falta > 0) conta(falta); else tranca(); }, 1000);
}
for (const c of chaves) { c.disabled = false; c.addEventListener('click', () => gira(c)); }
$('.vz-manda', botoes).addEventListener('click', ev => { if (!navigator.share) return; ev.preventDefault(); navigator.share({ text: x.curta.texto, url: location.href.split('#')[0] }).catch(() => {}); }); // without it, the link goes to the foot of the page, where people choose how to send it
botoes.hidden = true; diz(k.h, k.p);
