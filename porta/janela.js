// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The conversation window: write, attach a file, record audio, talk live, stop. It only draws and reports.
import { h, botao } from './tela.js';
import { icone } from '../design/pecas/icones.js';
import { simbolo } from './simbolos.js';
import { gravar, relogio } from './gravar.js';
import S from './simulacao.pt.js';

const J = S.janela, LIMITE = 50 * 1024 * 1024, QUANTOS = 6, calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const redondo = (nome, rotulo, onclick, extra = '', atrs = {}) => h(`button.jn-redondo${extra}`, { type: 'button', 'aria-label': rotulo, title: rotulo, onclick, ...atrs }, simbolo(nome));
const tipoDe = f => f.type.startsWith('image/') ? 'foto' : f.type.startsWith('audio/') ? 'som' : f.type.startsWith('video/') ? 'camera' : 'documento';

/**
 * criarJanela({ aoEnviar, aoParar, aoVivo })
 *   aoEnviar({ texto, arquivos, audio })  the person sent it. arquivos: [File]; audio: { blob, segundos, ondas }
 *   aoParar()                             they tapped stop
 *   aoVivo(sim)                           they want to speak, or to stop speaking
 *   podeGravar()                         false: the button to record audio does not appear
 *   ateSegundos()                         the longest a recorded audio may be
 *   topo                                  what is always in view at the top of the window: the Station's tabs
 *   podeJuntar()                          false: no file gets in, neither pasted nor dragged
 *   podeVoz()                             false: the button to speak live no longer appears
 */
export function criarJanela({ aoEnviar, aoParar, aoVivo, podeVoz = () => true, podeJuntar = () => true, ateSegundos = () => 300, podeGravar = () => true, abertura, topo = null, quemSomos = '' }) {
  let escondido = [], arquivos = [], gravando = null, ocupada = false, enderecos = [], respostas = null;
  const endereco = b => { const u = URL.createObjectURL(b); enderecos.push(u); return u; };

  // ---------- what has already been said ----------
  const lista = h('div.jn-lista', { role: 'log', 'aria-live': 'polite', 'aria-label': J.conversa }), fixo = h('div.jn-fixo', { hidden: true }), rolo = h('div.jn-rolo', fixo, abertura, lista);
  /** Goes down to the end. If the answers do not fit on screen, it stops at the start of the question: the first option is the most common, and cannot be hidden */
  let preso = false; const descer = () => { if (preso) return; const falta = rolo.scrollHeight - rolo.scrollTop - rolo.clientHeight, fim = rolo.scrollHeight - rolo.clientHeight, pergunta = respostas && (respostas.previousElementSibling ?? respostas), comeco = pergunta?.getBoundingClientRect ? rolo.scrollTop + pergunta.getBoundingClientRect().top - rolo.getBoundingClientRect().top - 12 - (fixo.hidden ? 0 : fixo.offsetHeight + 12) : fim; rolo.scrollTo?.({ top: Math.max(0, Math.min(fim, comeco)), behavior: calmo() || falta > rolo.clientHeight ? 'auto' : 'smooth' }); };
  const entra = e => { preso = false; lista.append(e); requestAnimationFrame(descer); return e; };
  const miniatura = f => tipoDe(f) === 'foto' ? h('img.jn-mini', { src: endereco(f), alt: '' }) : h('span.jn-mini', simbolo(tipoDe(f)));
  const deArquivo = (f, tirar) => h('li.jn-arquivo', miniatura(f), h('span.jn-nome', f.name || J.juntar[tipoDe(f)]), tirar && h('button.jn-tirar', { type: 'button', 'aria-label': J.tirar(f.name), onclick: tirar }, simbolo('fechar')));
  function deAudio({ blob, segundos, ondas }) {
    const som = h('audio', { src: endereco(blob), preload: 'metadata' }), barras = h('span.jn-ondas', { 'aria-hidden': 'true' }, ondas.map(n => h('i', { style: `--n:${Math.max(.12, n).toFixed(2)}` }))), tempo = h('span.jn-tempo', relogio(segundos));
    const b = redondo('tocar', J.ouvir, () => { if (som.paused) som.play().catch(() => {}); else som.pause(); }), muda = () => { const nome = som.paused ? J.ouvir : J.pausar; b.setAttribute('aria-label', nome); b.title = nome; b.replaceChildren(simbolo(som.paused ? 'tocar' : 'pausa')); };
    for (const t of ['play', 'pause', 'ended']) som.addEventListener(t, muda); som.addEventListener('timeupdate', () => { const p = som.currentTime / segundos; [...barras.children].forEach((i, k) => i.classList.toggle('foi', k / ondas.length < p)); tempo.textContent = relogio(som.paused && !som.currentTime ? segundos : som.currentTime); });
    return h('div.jn-audio', b, barras, tempo, som);
  }

  const caixa = h('textarea.jn-caixa', { value: '', rows: 1, maxlength: 4000, autocomplete: 'off', 'aria-label': J.caixa, placeholder: J.convite, oninput: () => { crescer(); arrumar(); }, onkeydown: ev => { if (ev.key === 'Enter' && !ev.shiftKey && !ev.isComposing) { ev.preventDefault(); enviar(); } } });
  const crescer = () => { caixa.style.height = 'auto'; caixa.style.height = `${Math.min(caixa.scrollHeight, 180)}px`; };
  const aviso = h('p.jn-aviso', { role: 'status' }), avisar = (t = '') => { aviso.textContent = t; };
  const juntos = h('ul.jn-juntos', { hidden: true });
  const verJuntos = () => { juntos.hidden = !arquivos.length; juntos.replaceChildren(...arquivos.map(f => deArquivo(f, () => { arquivos = arquivos.filter(x => x !== f); verJuntos(); arrumar(); caixa.focus(); }))); };
  function juntar(novos) { if (!podeJuntar()) return; avisar(); for (const f of novos) { if (f.size > LIMITE) avisar(J.grande); else if (arquivos.length >= QUANTOS) avisar(J.muitos); else arquivos.push(f); } verJuntos(); arrumar(); }
  const entrada = (accept, extra) => h('input', { type: 'file', accept, hidden: true, tabindex: '-1', onchange: ev => { juntar([...ev.target.files]); ev.target.value = ''; menu(false); caixa.focus(); }, ...extra });
  const portas = { foto: entrada('image/*,video/*', { multiple: true }), camera: entrada('image/*', { capture: 'environment' }), som: entrada('audio/*', { multiple: true }), documento: entrada('.pdf,.txt,.doc,.docx,.xls,.xlsx,.csv,.eml,.html,.zip', { multiple: true }) };
  const opcoesMenu = h('div.jn-menu', { hidden: true, role: 'group', 'aria-label': J.mais }, Object.entries(portas).map(([id, e]) => h('button', { type: 'button', onclick: () => e.click() }, simbolo(id), h('span', J.juntar[id]))), h('p', J.juntarNota));
  const bMais = redondo('mais', J.mais, () => menu(opcoesMenu.hidden), '', { 'aria-expanded': 'false' });
  const menu = abre => { opcoesMenu.hidden = !abre; bMais.setAttribute('aria-expanded', String(abre)); if (abre) opcoesMenu.querySelector('button')?.focus(); };
  const bGravar = redondo('microfone', J.gravar, comecarAudio), bVivo = redondo('vivo', J.vivo, () => aoVivo(true), '.jn-cheio'), bEnviar = redondo('enviar', J.enviar, enviar, '.jn-cheio'), bParar = redondo('parar', J.parar, () => aoParar(), '.jn-escuro');
  const campo = h('div.jn-campo', juntos, caixa, h('div.jn-botoes', bMais, h('span.jn-vao'), bGravar, bVivo, bEnviar, bParar), Object.values(portas));

  const onda = h('span.jn-ondas.jn-aovivo', { 'aria-hidden': 'true' }), tempo = h('span.jn-tempo', '0:00'), faixa = h('div.jn-gravando', { hidden: true, role: 'group', 'aria-label': J.gravando }, redondo('fechar', J.cancelar, () => pararAudio(false)), h('i.jn-luz'), onda, tempo, redondo('enviar', J.mandar, () => pararAudio(true), '.jn-cheio'));
  async function comecarAudio() {
    if (gravando) return; avisar(); onda.replaceChildren(); tempo.textContent = '0:00'; const eu = gravando = {};
    try { const g = await gravar({ bits: 32000, aoNivel: (n, s) => { onda.append(h('i', { style: `--n:${Math.max(.1, n).toFixed(2)}` })); while (onda.children.length > 48) onda.firstChild.remove(); tempo.textContent = relogio(s); if (s > ateSegundos()) pararAudio(true); } }); if (gravando !== eu) return g.cancelar(); eu.g = g; campo.hidden = true; faixa.hidden = false; faixa.lastChild.focus(); }
    catch { if (gravando === eu) gravando = null; avisar(J.semMicrofone); caixa.focus(); }
  }
  async function pararAudio(manda) { const g = gravando?.g; gravando = null; faixa.hidden = true; campo.hidden = false; if (!g) return; if (!manda) { g.cancelar(); return caixa.focus(); } const audio = await g.parar(); if (audio.segundos < .6) return avisar(); aoEnviar({ texto: '', arquivos: [], audio }); }

  function enviar() { const texto = caixa.value.trim(); if (!texto && !arquivos.length) return caixa.focus(); const l = arquivos; arquivos = []; caixa.value = ''; crescer(); verJuntos(); avisar(); menu(false); arrumar(); aoEnviar({ texto, arquivos: l, audio: null }); }
  // Speaking live: the field becomes the voice, and the conversation and the scene stay in view
  const estadoVoz = h('p.jn-estado', { role: 'status' }), ditado = h('p.jn-ditado'), bCalar = redondo('mudo', J.aoVivo.calar, () => voz.aoCalar?.()), voz = { aoCalar: null, aoTocar: null }, bola = h('span.jn-bola', { 'aria-hidden': 'true' }, h('i'), h('i'), h('i')), vivo = h('div.jn-vivo', { hidden: true, role: 'group', 'aria-label': J.vivo }, bola, h('div.jn-fala', estadoVoz, ditado), bCalar, redondo('fechar', J.aoVivo.fim, () => aoVivo(false), '.jn-escuro'));
  function arrumar() { const tem = !!caixa.value.trim() || arquivos.length > 0; bEnviar.hidden = !tem; bVivo.hidden = tem || ocupada || !podeVoz(); bGravar.hidden = !podeGravar(); bMais.hidden = !podeJuntar(); bParar.hidden = tem || !ocupada; }

  const nota = h('p.jn-nota', J.nota), pe = h('div.jn-pe', opcoesMenu, aviso, campo, faixa, vivo, nota, quemSomos && h('p.jn-quem', ...[quemSomos].flat())), el = h(`section.jn${topo ? '.jn-com-topo' : ''}`, { 'aria-label': J.conversa }, topo, rolo, pe, h('div.jn-solte', { 'aria-hidden': 'true' }, J.solte));
  // Pasting an image, or dragging a file here
  el.addEventListener('paste', ev => { const l = [...ev.clipboardData?.files ?? []]; if (l.length) { ev.preventDefault(); juntar(l); } }); // where no file gets in, juntar() does nothing
  let dentro = 0; const temArquivo = ev => podeJuntar() && [...ev.dataTransfer?.types ?? []].includes('Files');
  el.addEventListener('dragenter', ev => { if (temArquivo(ev)) { ev.preventDefault(); dentro++; el.classList.add('jn-recebe'); } }); el.addEventListener('dragover', ev => { if (temArquivo(ev)) ev.preventDefault(); }); el.addEventListener('dragleave', () => { if (--dentro <= 0) { dentro = 0; el.classList.remove('jn-recebe'); } });
  el.addEventListener('drop', ev => { if (!temArquivo(ev)) return; ev.preventDefault(); dentro = 0; el.classList.remove('jn-recebe'); juntar([...ev.dataTransfer.files]); });
  el.addEventListener('keydown', ev => { if (ev.key === 'Escape' && !opcoesMenu.hidden) { ev.stopPropagation(); menu(false); bMais.focus(); } }); el.addEventListener('pointerdown', ev => { if (!opcoesMenu.hidden && !opcoesMenu.contains(ev.target) && !bMais.contains(ev.target)) menu(false); });
  arrumar();

  let falas = 0;
  const jan = {
    el, descer, avisar, /** Without the browser's spell checker, which on some devices sends the text out */ corretor(sim) { caixa.setAttribute('spellcheck', String(sim)); caixa.setAttribute('autocorrect', sim ? 'on' : 'off'); },
    /** The line under the field says where the person's words go. If the voice leaves the device, it changes at once. */
    nota(t) { nota.textContent = t || J.nota; },
    pessoa({ texto, arquivos: l = [], audio }) { jan.semOpcoes(); return entra(h('div.jn-pessoa', h('span.so-leitor', `${J.voce}: `), l.length > 0 && h('ul.jn-juntos', l.map(f => deArquivo(f))), audio && deAudio(audio), texto && h('p', texto))); },
    /** One line from the AI. Returns what lets more pieces be added, for the real AI */
    ia(texto = '') { const p = h('p', { id: `jn-fala-${++falas}` }); caixa.setAttribute('aria-describedby', p.id); /* whoever is in the field also hears the last question */ const e = entra(h('div.jn-ia', h('span.jn-rosto', { 'aria-hidden': 'true' }), h('div', h('span.so-leitor', `${J.ia}: `), p))); let n = 0; const mais = t => { for (const w of t.split(/(?<=\s)/)) p.append(h('span.jn-palavra', { style: `--w:${n++}` }, w)); descer(); }; mais(texto); return { el: e, mais }; },
    /** Something that happened in the case: a team that joined, a request that went out */
    fato({ ico, titulo, texto, classe = '', dentro }) { return entra(h(`div.jn-fato${classe}`, icone(ico), h('div', h('b', titulo), texto && h('p', texto), dentro))); },
    divisa(texto) { return entra(h('p.jn-divisa', h('span', texto))); },
    por: entra,
    /** Scrolls only the conversation to the start of this. The page does not move, and "Leave quickly" stays in view */
    ate(e) { preso = true; /* its start stays in view, even on a slow device */ setTimeout(() => { if (e.isConnected && e.getBoundingClientRect) rolo.scrollTop += e.getBoundingClientRect().top - rolo.getBoundingClientRect().top - 12; }, 80); },
    /** Answer buttons. The tap removes the buttons and tells which one it was */
    opcoes(l, aoEscolher) { jan.semOpcoes(); respostas = entra(h('div.jn-opcoes', { role: 'group' }, l.map(([k, nome, cheio]) => botao(nome, () => { jan.semOpcoes(); aoEscolher(k, nome); }, cheio, { 'data-nao-cobrir': '' })))); return respostas; },
    /** Whoever answered with the keyboard does not lose their place: the button goes away, and focus returns to the field */
    semOpcoes() { const estava = respostas?.contains?.(document.activeElement); respostas?.remove(); respostas = null; if (estava) jan.foco(); },
    ocupar(sim) { ocupada = sim; arrumar(); }, /** The voice buttons may have changed */ rever: arrumar,
    aoVivo(sim, aoCalar, aoTocar = aoCalar) { voz.aoCalar = aoCalar; voz.aoTocar = aoTocar; vivo.hidden = !sim; campo.hidden = sim; faixa.hidden = true; if (sim) vivo.querySelector('button')?.focus(); else { ditado.textContent = ''; jan.foco(); } },
    /** NeoCOP: its face takes the place of the ball. Tapping the face is the same as the mute button */
    vestirVoz(fazRosto) { if (voz.rosto) return; voz.rosto = fazRosto({ aoTocar: () => voz.aoTocar?.(), aoParar: () => aoVivo(false) }); bola.replaceWith(voz.rosto.peca); vivo.classList.add('jn-rosto-vivo'); return voz.rosto; },
    estadoDaVoz(e, dito) { voz.rosto?.estado(e === 'parada' ? 'parado' : e); if (e === 'conectando') e = 'pensando'; vivo.dataset.estado = e; estadoVoz.textContent = J.aoVivo[e] ?? ''; const nome = e === 'parada' ? J.aoVivo.voltar : J.aoVivo.calar; bCalar.setAttribute('aria-label', nome); bCalar.title = nome; bCalar.replaceChildren(simbolo(e === 'parada' ? 'microfone' : 'mudo')); if (dito != null) ditado.textContent = dito; },
    foco() { if (matchMedia('(pointer: fine)').matches) caixa.focus({ preventScroll: true }); },
    /** Releases the microphone. Called whenever the screen is left */
    calar() { pararAudio(false); menu(false); }, alto() { rolo.scrollTop = 0; },
    /** Someone nearby may look at the screen: what was said goes out of sight, and comes back only if the person says there is no danger */
    esconder() { jan.semOpcoes(); escondido.push(...lista.children); lista.replaceChildren(); },
    /** Nothing has been said, written or attached yet */
    get vazia() { return !lista.children.length && !escondido.length && !caixa.value.trim() && !arquivos.length && !gravando; },
    get temFixo() { return !fixo.hidden; },
    /** Phone numbers pinned at the top of the conversation: it scrolls, they stay */
    fixar(e) { fixo.hidden = !e; fixo.replaceChildren(...(e ? [e] : [])); },
    mostrar() { lista.replaceChildren(...escondido); escondido = []; arrumar(); },
    /** Nothing is left: turns, files and sounds disappear from memory */
    apagar() { jan.calar(); jan.fixar(null); escondido = []; arquivos = []; caixa.value = ''; crescer(); verJuntos(); avisar(); respostas = null; lista.replaceChildren(); rolo.scrollTop = 0; enderecos.forEach(u => URL.revokeObjectURL(u)); enderecos = []; arrumar(); }
  };
  return jan;
}
