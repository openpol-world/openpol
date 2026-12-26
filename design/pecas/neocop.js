// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP: a small circle in the corner that grows a little when someone calls. It only draws: talking, listening and speaking are another part.
//   const n = neocop({ textos, aoTocar, aoParar, aoDizer, aoMicrofone, aoSom, privacidade }); document.body.append(n.peca); n.estado('ouvindo'); n.som(() => 0 to 1)
// Without `aoDizer`, it is only the circle, the name of the state and the stop button: that is how he enters the Station's live talk.
// With `aoDizer(texto)`, what is said appears as a caption beside him. The writing field stays open, and reading the whole conversation opens by a button.
// His name is at the top of the conversation. `privacidade` is the address of the page: with it, the link appears under the field
// `aoSom(comSom)` adds the “Mute” button, in view in the conversation and while he speaks. The microphone is always in the field and calls `aoMicrofone(ligar)`. Without `aoMicrofone`, or after n.ouve(false), it turns grey, and a tap explains that this browser cannot hear
// n.comSom(sim) sets the sound button. n.microfone(sim): only when the browser is really listening. n.rascunho(t) writes in the field what he is making out
// n.pessoa(t), n.ia(piece), n.nota(t or element), n.microfone(sim), n.abrir(), n.recolher(), n.escrever(sim), n.ler(sim), n.apagar()
// n.conduzindo(sim) lights the line at the edge of the screen. The person's first tap is what puts it out (aoSoltar, in chamado/conduzir.js)
export const ESTADOS = ['parado', 'conectando', 'ouvindo', 'pensando', 'falando'], BARRAS = 37;
export const ONDA = { x: .5, y: .308, largura: .21, altura: .084 };
const FASES = Array.from({ length: BARRAS }, () => Math.random() * 6.28), IMAGEM = new URL('neocop/circulo.webp', import.meta.url).href;
export function onda(estado, t = 0, v = 0, n = BARRAS) {
  const corre = (t * .9) % 1.4 - .2;
  return Array.from({ length: n }, (_, i) => {
    const lugar = i / (n - 1), morro = Math.exp(-3.2 * (2 * lugar - 1) ** 2);
    if (estado === 'pensando' || estado === 'conectando') return .15 + .85 * Math.exp(-((lugar - corre) ** 2) / .012);
    if (estado === 'parado') return morro * (.35 + .15 * Math.sin(1.6 * t + 9 * lugar));
    return morro * (.25 + v * (.6 + .4 * Math.sin(14 * t + FASES[i])));
  });
}
export function legenda(texto) { const f = texto.trim().split(/(?<=[.!?。！？…।؟])\s*(?=\S)/); const fim = f.at(-1) ?? '', antes = f.at(-2); return antes && antes.length + fim.length < 90 ? `${antes} ${fim}` : fim; }
/** How far he rises so as not to cover a phone number: a number read by half is a wrong number. */
export function desvio({ esquerda, direita, topo, pe }, numeros, teto = 64) {
  let sobe = 0;
  for (const q of numeros.filter(q => q.right > esquerda && q.left < direita).sort((a, b) => b.bottom - a.bottom)) if (q.top < pe - sobe + 8 && q.bottom > topo - sobe - 8) sobe = Math.ceil(pe + 12 - q.top);
  return topo - sobe < teto ? 0 : sobe;
}
const NUMEROS = 'a[href^="tel:"], [data-nao-cobrir]';
const el = (nome, classe, ...dentro) => { const e = document.createElement(nome); if (classe) e.className = classe; e.append(...dentro); return e; };
const bt = (classe, nome, aoClicar) => { const b = el('button', classe); b.type = 'button'; b.setAttribute('aria-label', nome); b.title = nome; b.addEventListener('click', aoClicar); return b; };

export function neocop({ textos, aoTocar = () => {}, aoParar = () => {}, aoDizer = null, aoMicrofone = null, aoSom = null, privacidade = '' }) {
  const quieto = matchMedia('(prefers-reduced-motion: reduce)'), tela = el('canvas'), rosto = new Image(), palavra = el('span', 'nc-estado');
  let pode = Boolean(aoMicrofone), some = 0, agora = 'parado', volume = () => 0, quadro = 0, pausa = 0, nivel = 0, pico = 0, antes = 0, aberta = false, falaDele = null, dito = '', sai = 0;
  const botao = bt('nc-rosto', textos.conversar, () => { const estava = aberta; if (aoDizer && !aberta) abrir(); if (!aoDizer || estava || agora === 'parado') aoTocar(agora); });
  rosto.alt = ''; rosto.draggable = false; rosto.addEventListener('error', () => rosto.remove()); rosto.src = IMAGEM; tela.setAttribute('aria-hidden', 'true'); palavra.setAttribute('role', 'status');
  botao.append(el('i', 'nc-marcas'), el('span', 'nc-disco', rosto, tela));
  const parar = bt('nc-parar', textos.parar, () => { estado('parado'); apagar(); fechar(); botao.focus(); aoParar(); }), botoes = el('div', 'nc-botoes', parar), fala = el('div', 'nc-fala', palavra, botoes), peca = el('div', 'nc', botao, fala);

  const apresenta = () => { clearTimeout(sai); peca.removeAttribute('data-discreto'); sai = setTimeout(() => peca.setAttribute('data-discreto', ''), 3000); };

  const arco = el('i', 'nc-arco'), controle = el('span', 'so-leitor'); arco.setAttribute('aria-hidden', 'true'); controle.setAttribute('role', 'status'); peca.append(arco, controle);
  function conduzindo(sim) { if (peca.hasAttribute('data-conduz') === Boolean(sim)) return; peca.toggleAttribute('data-conduz', Boolean(sim)); controle.textContent = sim ? textos.conduzindo : textos.controle; }

  const frase = el('p', 'nc-legenda'), falas = el('div', 'nc-falas'), campo = el('input'), escreve = el('form', 'nc-campo');
  const mic = aoDizer && bt('nc-mic', textos.microfone, () => { if (pode) aoMicrofone(!escuta()); else explica(); }), balao = el('p', 'nc-balao'), folha = bt('nc-folha', textos.ler, () => ler(!peca.hasAttribute('data-le'))), mudo = aoSom && bt('nc-som', textos.semSom, () => { const sim = mudo.getAttribute('aria-pressed') === 'true'; comSom(sim); aoSom(sim); });
  if (aoDizer) {
    peca.setAttribute('role', 'group'); peca.setAttribute('aria-label', textos.nome); falas.setAttribute('role', 'log'); falas.setAttribute('aria-label', textos.conversa); frase.setAttribute('aria-hidden', 'true');
    Object.assign(campo, { type: 'text', maxLength: 1500, autocomplete: 'off', enterKeyHint: 'send', placeholder: textos.escreva }); campo.setAttribute('aria-label', textos.escreva);
    const enviar = bt('nc-enviar', textos.enviar, () => {}); enviar.type = 'submit'; balao.setAttribute('role', 'status'); escreve.append(mic, campo, enviar, balao); ouve(pode); campo.addEventListener('input', () => explica(false)); folha.setAttribute('aria-pressed', 'false');
    escreve.addEventListener('submit', e => { e.preventDefault(); const t = campo.value.trim(); if (!t) return; campo.value = ''; pessoa(t); aoDizer(t); });
    palavra.before(el('b', 'nc-nome', textos.nome)); palavra.after(falas, frase, escreve); botoes.prepend(folha, ...(mudo ? [mudo] : [])); mudo?.append(el('span', '', textos.semSom)); mudo?.setAttribute('aria-pressed', 'false');
    if (privacidade) { const a = el('a', 'nc-privacidade', textos.privacidade); a.href = privacidade; fala.append(a); }
    // Esc undoes one step at a time: first what opened last, then the caption
    peca.addEventListener('keydown', e => { if (e.key !== 'Escape' || !aberta) return; e.preventDefault(); e.stopPropagation(); if (balao.textContent) explica(false); else if (peca.hasAttribute('data-le')) { ler(false); folha.focus(); } else { fechar(); botao.focus(); } });
    // The phone keyboard covers the foot of the screen: the conversation rises with it
    const v = window.visualViewport, sobe = () => peca.style.setProperty('--teclado', `${Math.max(0, Math.round(innerHeight - v.height - v.offsetTop))}px`); v?.addEventListener('resize', sobe); v?.addEventListener('scroll', sobe);
  }
  // Only the circle loose on the page steps away. When the person chooses his place, chamado/mover.js does it. Held inside a screen, or projecting a scene, he does not move
  let subiu = 0, olho = 0;
  const olhar = () => {
    olho = 0; if (peca.hasAttribute('data-movido')) { if (subiu) peca.style.setProperty('--desvia', '0px'); subiu = 0; return; } if (!peca.isConnected || peca.querySelector('.pj') || getComputedStyle(peca).position !== 'fixed') return;
    const partes = [botao, fala].map(e => e.getBoundingClientRect()).filter(q => q.width), folga = botao.offsetWidth * .16; if (!partes.length) return;
    const lugar = { esquerda: Math.min(...partes.map(q => q.left)) - folga, direita: Math.max(...partes.map(q => q.right)), topo: Math.min(...partes.map(q => q.top)) + subiu - folga, pe: Math.max(...partes.map(q => q.bottom)) + subiu };
    const novo = desvio(lugar, [...document.querySelectorAll(NUMEROS)].filter(e => !peca.contains(e)).map(e => e.getBoundingClientRect()).filter(q => q.width && q.bottom > 0 && q.top < innerHeight)); if (Math.abs(novo - subiu) < 2) return;
    subiu = novo; peca.style.setProperty('--desvia', `${novo}px`);
  };
  const pede = () => { olho ||= requestAnimationFrame(olhar); };
  if (aoDizer) { for (const g of ['scroll', 'resize', 'toggle']) addEventListener(g, pede, { capture: true, passive: true }); const vigia = new ResizeObserver(pede); vigia.observe(peca); vigia.observe(document.body); }
  const vira = (b, marca, sim) => { peca.toggleAttribute(marca, sim); b.setAttribute('aria-pressed', String(sim)); };
  function escrever(sim) { if (!aoDizer) return; if (sim) { abrir(); campo.focus({ preventScroll: true }); } else campo.blur(); }
  function ler(sim) { if (!aoDizer) return; if (sim) abrir(); vira(folha, 'data-le', Boolean(sim)); if (sim) falas.tabIndex = 0; else falas.removeAttribute('tabindex'); desce(); }
  function abrir() { if (!aoDizer || aberta) return; aberta = true; peca.toggleAttribute('data-aberta', true); nomear(); if (!pode) campo.focus({ preventScroll: true }); }
  function fechar() { aberta = false; explica(false); apresenta(); peca.toggleAttribute('data-aberta', false); vira(folha, 'data-le', false); falas.removeAttribute('tabindex'); nomear(); }
  const nomear = () => { const t = !aberta && aoDizer && agora !== 'parado' ? textos.abrir : agora === 'falando' ? textos.interromper : textos.conversar; botao.title = t; botao.setAttribute('aria-label', t); palavra.textContent = (escuta() ? textos.escuto : calado() ? textos.mudo : textos.estados[agora]) ?? ''; };
  const escuta = () => mic?.getAttribute('aria-pressed') === 'true';
  const calado = () => pode && agora === 'ouvindo' && mic?.getAttribute('aria-pressed') === 'false';
  const desce = () => { falas.scrollTop = falas.scrollHeight; }, por = (classe, ...x) => { const p = el('p', classe, ...x); falas.append(p); desce(); return p; };
  const mostra = (t, dela) => { frase.textContent = t; frase.classList.toggle('dela', dela); };
  const terminou = () => { falaDele = null; dito = ''; falas.removeAttribute('aria-busy'); };
  function pessoa(t) { terminou(); por('pessoa', el('span', 'so-leitor', `${textos.voce}: `), t); mostra(t, true); }
  function ia(pedaco) { if (!falaDele) { falas.setAttribute('aria-busy', 'true'); falaDele = por('ele', el('span', 'so-leitor', 'NeoCOP: ')); } falaDele.append(pedaco); dito += pedaco; mostra(legenda(dito), false); desce(); }
  function nota(x) { terminou(); por('nota', x); ler(true); }
  function apagar() { terminou(); falas.replaceChildren(); campo.value = ''; mostra('', false); }

  /** Really listening: the button lights up, the field says so, and so does the screen reader */
  function microfone(sim) { if (!mic || !pode) return; mic.setAttribute('aria-pressed', String(Boolean(sim))); peca.toggleAttribute('data-ouve', Boolean(sim)); campo.placeholder = sim ? textos.escuto : textos.escreva; nomear(); pintar(); }
  /** Can this browser hear? If not, the button stays in view, grey */
  function ouve(sim) { if (!mic) return; if (!sim) microfone(false); pode = Boolean(sim && aoMicrofone); if (pode) { mic.removeAttribute('aria-disabled'); mic.setAttribute('aria-pressed', 'false'); } else { mic.setAttribute('aria-disabled', 'true'); mic.removeAttribute('aria-pressed'); } }
  /** The little balloon leaves by itself, or when the person starts writing */
  function explica(sim = true) { clearTimeout(some); balao.textContent = sim ? textos.semOuvido : ''; if (sim) some = setTimeout(explica, 7000, false); }
  const comSom = sim => mudo?.setAttribute('aria-pressed', String(!sim));

  function pinta(ms = 0) {
    quadro = 0; const l = tela.clientWidth, dpr = devicePixelRatio || 1, lado = Math.round(l * dpr), c = tela.getContext('2d'); if (tela.width !== lado) tela.width = tela.height = lado;
    const t = ms / 1000, passos = Math.min(6, (ms - antes) * .06), v = volume() || 0; antes = ms; pico = Math.max(pico * .9 ** passos, Math.min(1, v));
    const alvo = agora === 'falando' ? Math.min(1, pico + .1 * Math.sin(22 * t)) : agora !== 'ouvindo' ? .35 : v > 0 ? .25 + .75 * Math.min(1, v) : .3 + .2 * Math.sin(9 * t); nivel += (alvo - nivel) * (1 - .75 ** passos);
    const cresce = Math.min(2, Math.max(1, 220 / l)), largo = lado * ONDA.largura * (1 + (cresce - 1) * .3), n = Math.min(BARRAS, Math.max(9, Math.floor(largo / 3.2) | 1)), passo = largo / n, grosso = Math.max(1.2, passo * .42), meio = lado * ONDA.y;
    c.clearRect(0, 0, lado, lado); c.shadowColor = 'rgb(255 196 90 / .9)'; c.shadowBlur = grosso * 5;
    onda(calado() ? 'parado' : agora, quieto.matches ? .78 : t, quieto.matches ? .6 : nivel, n).forEach((h, i) => {
      const alto = Math.max(grosso, h * lado * ONDA.altura * cresce), tinta = c.createLinearGradient(0, meio - alto / 2, 0, meio + alto / 2); for (const [p, cor] of [[0, '255 214 140 / .15'], [.5, '255 226 160'], [1, '255 214 140 / .15']]) tinta.addColorStop(p, `rgb(${cor})`);
      c.fillStyle = tinta; c.fillRect(lado * ONDA.x - largo / 2 + (i + .5) * passo - grosso / 2, meio - alto / 2, grosso, alto);
    });
    if (quieto.matches || !peca.isConnected) return; if (agora === 'parado' && !aberta) pausa = setTimeout(pintar, 70); else pintar();
  }
  const pintar = () => { clearTimeout(pausa); if (!quadro) quadro = requestAnimationFrame(pinta); };
  new ResizeObserver(pintar).observe(tela);
  function estado(novo) { if (!ESTADOS.includes(novo)) throw new Error(`Estado desconhecido: ${novo}`); if (novo !== 'falando' && novo !== 'pensando') terminou(); if (novo === 'parado') conduzindo(false); if (agora === 'parado') apresenta(); agora = novo; peca.dataset.estado = novo; nomear(); pintar(); }
  estado('parado');
  return { peca, estado, som: f => { volume = f; }, abrir, recolher: fechar, escrever, ler, conduzindo, pessoa, ia, nota, apagar, microfone, ouve, comSom, rascunho: t => { campo.value = t; campo.scrollLeft = campo.scrollWidth; } };
}
