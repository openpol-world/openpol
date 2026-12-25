// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// One-tap pieces: copy and open the right place. Nothing is sent by us: what opens is an official page, the person's email or device share.
import { h, botao, copiar, mostrar } from './tela.js';
import { SIGLA, tr } from '../idiomas/tr.js';
import { isolar } from '../modulos/telefone.js';
export const fora = { target: '_blank', rel: 'noopener noreferrer' };
export const mostrarEm = sigla => (alvo, partes, foco) => {
  mostrar(alvo, partes, foco); if (sigla === SIGLA) return; const { lang, dir } = document.documentElement;
  for (const e of alvo.children) Object.assign(e, { lang: sigla, dir: 'ltr' });
  for (const e of alvo.querySelectorAll('.sc-contatos, .sc-pais, .sc-discar, .ag-topo-lista, .ag-lingua')) Object.assign(e, { lang, dir });
  alvo.prepend(h('p.op-exemplo', tr('Esta parte ainda está em inglês. Os contatos estão na sua língua.')));
};
export const naLingua = (...partes) => h('div.ag-lingua', partes);
export const noMeio = (texto, sigla) => sigla === 'de' || /^\p{Lu}{2}/u.test(texto) ? texto : texto.slice(0, 1).toLocaleLowerCase(sigla) + texto.slice(1);
export function levar(cru) { const texto = isolar(cru); if (navigator.clipboard?.writeText) navigator.clipboard.writeText(texto).catch(() => {}); else { const a = h('textarea.so-leitor', { value: texto }); document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); } }
export const copia = (texto, rotulo, dito) => { const b = botao(rotulo, () => copiar(texto, b, dito)); return b; };
export const abrirCom = (texto, link, rotulo, depois, cheio = true) => h(`a.op-botao${cheio ? '.cheio' : ''}`, { href: link, ...fora, onclick: () => { levar(texto); depois?.(); } }, rotulo);
export const compartilhar = (texto, rotulo, depois) => navigator.share && botao(rotulo, () => navigator.share({ text: isolar(texto) }).then(() => depois?.(), () => { }));
export function correio({ para = '', assunto, texto, cole }) { const faz = corpo => `mailto:${para}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(isolar(corpo).replaceAll('\n', '\r\n'))}`, inteiro = faz(texto); return inteiro.length <= 1900 ? inteiro : faz(cole); }
