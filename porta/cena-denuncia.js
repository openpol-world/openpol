// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The Report scene. No one knows who spoke, and what was told stays: the centre of the honeycomb starts as the person and ends as the fact.
// It is a drawing. The conversation beside it says everything in words, so the screen reader skips this part. The pace is set by cena.js.
// Without motion (prefers-reduced-motion), each step is born in its final state.
import { hexagono, anel } from '../design/pecas/hex.js';
import { h } from './tela.js';
import D from './denuncia.js';

// One account in the centre, 6 in the first ring, and the rings of each case: 1, 7 and, in the scam, 43. The sum closes by itself on the grid
const ANEIS = 20, GIRA = 7, DURA = 2300, mdc = (a, b) => b ? mdc(b, a % b) : a;
export const DENUNCIA_ALTO = { caixa: [200, 168], passo: 17, eu: 30, quem: [122, -132], cerco: 150, conta: [0, 130, 34] }, DENUNCIA_BAIXO = { caixa: [184, 112], passo: 16.5, eu: 26, quem: [130, -84], cerco: 104, conta: [-146, 6, 30] };
const GENTE = 'M0-13a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13ZM-12 15c0-8 5-12 12-12s12 4 12 12Z';
// What the file shows in each example: simple lines, no face and no real place
const FOTO = {
  golpe: '<rect class="cd-escuro" x="44" y="10" width="32" height="58" rx="6"/><rect class="cd-claro" x="48" y="17" width="24" height="38" rx="2"/><path class="cd-risco" d="M36 26c-6 8-6 18 0 26M84 26c6 8 6 18 0 26M28 20c-10 12-10 26 0 38M92 20c10 12 10 26 0 38"/><path class="cd-risco" d="M54 28h12M54 35h12M54 42h7"/>',
  crime: '<path class="cd-escuro" d="M24 22h40v24H24ZM66 29h13l9 10v7H66Z"/><circle class="cd-escuro" cx="37" cy="49" r="5.500"/><circle class="cd-escuro" cx="76" cy="49" r="5.500"/><path class="cd-agua" d="M0 58q10-5 20 0t20 0 20 0 20 0 20 0 20 0v20H0Z"/><path class="cd-mancha" d="M20 40c-8 4-9 12-8 20 4 6 14 6 16 0 1-8 0-14-2-20Z"/>',
  ameaca: '<rect class="cd-escuro" x="34" y="6" width="52" height="72" rx="2"/><circle class="cd-ouro" cx="78" cy="44" r="2.500"/><rect class="cd-claro" x="46" y="22" width="24" height="19" transform="rotate(-5 58 31)"/><path class="cd-risco" d="M50 28l14-1M50.500 33l15-1M51 38l9-.8"/>',
  trabalho: '<rect class="cd-escuro" x="26" y="8" width="33" height="70"/><rect class="cd-escuro" x="61" y="8" width="33" height="70"/><path class="cd-risco cd-largo" d="M50 44q10 14 20 0"/><path class="cd-risco cd-largo" d="M50 36v10M70 36v10"/><rect class="cd-ouro" x="55" y="50" width="10" height="9" rx="2"/>',
  animal: '<circle class="cd-ouro" cx="96" cy="18" r="9"/><path class="cd-escuro" d="M20 44l20-18 20 18v30H20Z"/><path class="cd-claro" d="M33 74V58a7 7 0 0 1 14 0v16Z"/><path class="cd-escuro" d="M72 74c0-10 4-15 11-15l3-7 5 5 6 1-2 5-5 2v9Z"/><path class="cd-risco" d="M0 75h120"/>',
  racismo: '<rect class="cd-escuro" x="42" y="16" width="32" height="54" rx="5"/><path class="cd-escuro" d="M47 16V3h5v13Z"/><rect class="cd-claro" x="48" y="23" width="20" height="13" rx="2"/><path class="cd-risco" d="M49 44h18M49 50h18M49 56h18"/><circle class="cd-ouro" cx="67" cy="13" r="3"/><path class="cd-risco" d="M84 16c6 7 6 17 0 24M92 10c10 11 10 25 0 36"/>',
  mulher: '<rect class="cd-escuro" x="0" y="0" width="120" height="78"/><rect class="cd-ouro" x="38" y="12" width="44" height="42"/><path d="M60 12v42M38 33h44" fill="none" stroke="#1a2c52" stroke-width="3"/><path class="cd-claro" d="M38 12h14q2 20-4 42H38ZM82 12H68q-2 20 4 42h10Z" opacity=".8"/><rect class="cd-claro" x="33" y="54" width="54" height="4"/><path class="cd-risco" d="M92 24q5 7 0 14M99 18q9 13 0 26"/>',
  justica: '<path class="cd-claro" d="M14 8h46v62H14Z"/><path class="cd-risco" d="M21 18h32M21 26h32M21 34h22M21 56q5-9 9 0t9-2M42 58q4-8 7 0t6-2"/><path class="cd-escuro" d="M76 18l22 12-7 13-22-12Z"/><path class="cd-escuro" d="M80 38l5 3-15 27-5-3Z"/><rect class="cd-ouro" x="78" y="62" width="32" height="8" rx="2"/><path class="cd-risco" d="M100 48l6 4M96 53l3 6M104 40l7 0"/>',
  preso: '<rect class="cd-escuro" x="30" y="4" width="60" height="74"/><path d="M42 4v74M54 4v74M66 4v74M78 4v74" stroke="#33476f" stroke-width="1.6"/><rect class="cd-ouro" x="50" y="38" width="20" height="17" rx="3"/><path class="cd-risco cd-largo" d="M54 38v-6a6 6 0 0 1 12 0v6"/><circle class="cd-escuro" cx="60" cy="46" r="2.500"/>',
  autoridade: '<path class="cd-risco" d="M6 30h108M6 66h108"/><path class="cd-escuro" d="M16 12h26v18H16Z"/><path class="cd-claro" d="M52 34h30v32H52Z"/><path class="cd-escuro" d="M52 34l-9-9h30l9 9ZM82 34l9-9-9 0Z"/><path class="cd-risco" d="M58 45h18M58 51h12"/><path d="M92 14h16v16H92ZM14 46h20v20H14Z" fill="none" stroke="#5d6472" stroke-width="1.6" stroke-dasharray="3 3"/>',
  desastre: '<rect class="cd-escuro" x="22" y="6" width="32" height="66" rx="3"/><rect class="cd-escuro" x="58" y="6" width="32" height="66" rx="3"/><path class="cd-risco" d="M27 15h22M27 24h22M27 33h22M27 42h22M63 15h22M63 24h22M63 33h22"/><circle class="cd-ouro" cx="74" cy="53" r="9"/><path class="cd-escuro" d="M70.500 47v12M77.500 47v12" stroke="#1a2c52" stroke-width="3.400"/><path class="cd-risco cd-largo" d="M98 68l12-22"/><circle class="cd-ouro" cx="111" cy="43" r="4.500"/>'
};

// The safe of the case: three rings, from the center out, one per lock. Out of place, the cuts do not meet and the bolt does not drop
const TRANCAS = [22, 36, 50], COFRE = `<svg viewBox="-62 -62 124 124">${TRANCAS.map((r, i) => `<g class="cd-anel cd-a${i}"><path class="cd-borda" pathLength="60" d="${hexagono(0, 0, r)}"/><path class="cd-aro" pathLength="60" d="${hexagono(0, 0, r)}"/></g>`).join('')}<path class="cd-pino" d="M0-58V-12"/><path class="cd-ouro cd-miolo" d="${hexagono(0, 0, 10)}"/></svg>`;

/** svg: where to draw. caso: one of D.casos, with its id. What comes back is the steps of the story, one per scene */
export function criarMundo(lugar, L, caso, calmo) {
  const { passo, caixa: [X, Y] } = L, cabe = ([x, y]) => Math.abs(x) < X + 40 && Math.abs(y) < Y - 4, r = passo * .5; let andando = [], parada = false;
  const aneis = Array.from({ length: ANEIS }, (_, k) => anel(k, passo)), fora = Math.floor(Math.random() * 6), casa = [5, Math.floor(Math.random() * 30)]; // the person's place changes every time, and no one keeps it
  const celulas = aneis.flatMap((l, k) => l.map((p, i) => ({ k, i, p }))).filter(c => cabe(c.p));
  const usa = caso.aneis ?? [1], LONGE = Math.max(...usa), perto = aneis[1], longe = aneis[LONGE], meio = usa.filter(k => k > 1), pontos = meio.flatMap(k => aneis[k]), total = pontos.length + 7, cada = DURA / (pontos.length || 1);
  let salto = Math.round(pontos.length * .62); while (pontos.length && mdc(salto, pontos.length) > 1) salto++; const ordem = i => (i * salto + fora * 5) % pontos.length; // out of order: the drawing only makes sense at the end
  const risco = (l, classe, fecha = true) => `<path class="${classe}" pathLength="1" d="M${l.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L')}${fecha ? 'Z' : ''}"/>`;
  const cantos = [0, 1, 2, 3, 4, 5].map(i => longe[i * LONGE]), viu = (p, i, atraso, classe) => `<path class="cd-viu ${classe}" style="--d:${atraso}ms" d="${hexagono(...p, r * .96)}"/>`;
  const gentinha = ([x, y]) => `<path class="cd-gentinha" d="M${x.toFixed(1)} ${(y - 4.2).toFixed(1)}a1.900 1.900 0 1 0 .01 0ZM${(x - 3.6).toFixed(1)} ${(y + 4).toFixed(1)}c0-2.500 1.500-3.700 3.600-3.700s3.600 1.200 3.600 3.700Z"/>`, [cx, cy, corpo] = L.conta;
  // The ends of the Network: one light per agent, far from each other and with no face. At the end, all of them reach the fact
  const agentes = caso.rede ? Math.max(1, caso.rede.length - 1) : 0, pontas = [[-.62, -.5], [.66, -.3], [-.3, .62]].slice(0, agentes).map(([x, y]) => celulas.reduce((a, c) => Math.hypot(c.p[0] - x * X, c.p[1] - y * Y) < Math.hypot(a.p[0] - x * X, a.p[1] - y * Y) ? c : a).p);
  lugar.innerHTML = `<svg viewBox="${-X} ${-Y} ${2 * X} ${2 * Y}">
    <g class="cd-malha">${celulas.map(({ k, i, p }) => `<g data-k="${k}" data-i="${i}" style="--k:${k}"><path d="${hexagono(...p, r)}"/>${k ? gentinha(p) : ''}</g>`).join('')}</g>
    <g class="cd-teia">${risco(perto, 'cd-fio cd-f1')}${cantos.map((p, i) => risco([[0, 0], p], `cd-fio cd-f2 cd-raio`, false).replace('<path', `<path style="--d:${i * 90}ms"`)).join('')}${meio.map(k => risco(aneis[k], 'cd-fio cd-f3')).join('')}${risco(cantos.map((_, i) => longe[(i * LONGE + (LONGE >> 1)) % longe.length]), 'cd-fio cd-f4')}</g>
    <g class="cd-vistos">${perto.map((p, i) => viu(p, i, 500 + ((i * 5 + fora) % 6) * 150, 'cd-v1')).join('')}${pontos.map((p, i) => viu(p, i, Math.round(1900 + ordem(i) * cada), 'cd-v2')).join('')}</g>
    <g class="cd-rede">${pontas.map(p => `<g class="cd-ponta">${risco([p, [0, 0]], 'cd-laco', false)}<path class="cd-agente" d="${hexagono(...p, r * 1.5)}"/><path class="cd-ouro" d="${hexagono(...p, r * .55)}"/></g>`).join('')}</g>
    <path class="cd-cerco" pathLength="1" d="${hexagono(0, 0, L.cerco, 14)}"/><path class="cd-rota" d="M0 0L${L.quem.join(' ')}"/>
    <g class="cd-fato"><circle class="ce-halo" r="${L.eu * 2}" fill="url(#op-brilho)"/><path class="cd-ouro" d="${hexagono(0, 0, L.eu * .62)}"/><path class="cd-linhas" transform="scale(${(L.eu / 34).toFixed(2)})" d="M-7-5H7M-7 0H7M-7 5H2"/></g>
    <g class="cd-eu"><circle class="ce-halo" r="${L.eu * 1.8}" fill="url(#op-brilho)"/><g class="cd-corpo"><path class="cd-eu-hex" d="${hexagono(0, 0, L.eu)}"/><path class="ce-gente" transform="scale(${(L.eu / 32).toFixed(2)})" d="${GENTE}"/></g></g>
    <g class="cd-quem" transform="translate(${L.quem.join(' ')})"><path class="ce-hex" d="${hexagono(0, 0, 21)}"/><path class="ce-traco cd-espera" d="M-5 0h.1M0 0h.1M5 0h.1"/><path class="ce-traco cd-ok" d="M-7 0l5 5L7-6"/><text y="36">${caso.destino}</text></g><path class="cd-pacote" d="${hexagono(0, 0, 8)}"/><g class="cd-conta" transform="translate(${cx} ${cy})"><text class="cd-n" style="font-size:${corpo}px"></text><text class="cd-r" y="${corpo * .55}"></text></g></svg>`;
  const palco = h('div.cd-palco'); lugar.append(palco); const acha = s => lugar.querySelector(s), acende = (s, c = 'aceso') => acha(s)?.classList.add(c), apaga = (s, c = 'aceso') => acha(s)?.classList.remove(c), px = ([x, y]) => `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  const anima = (e, quadros, o) => { if (!e?.animate || calmo()) return; const a = e.animate(quadros, o); andando.push(a); if (parada) a.pause(); a.finished.catch(() => {}).then(() => { andando = andando.filter(x => x !== a); }); return a; };
  const sobre = (e, limpo = false) => { palco.replaceChildren(...(e ? [e] : [])); lugar.classList.toggle('cd-coberto', !!e); lugar.classList.toggle('cd-limpo', limpo); };
  const n = i => ({ style: `--n:${i}` });
  /** The safe with the state of each lock: waiting, turning, jammed, closed or open */
  const cofre = estado => { const c = h('div.cd-cofre'), l = D.trancas.nomes.map((_, k) => estado(k)); c.innerHTML = COFRE; l.forEach((e, k) => c.querySelector(`.cd-a${k}`)?.classList.add(`cd-${e}`)); c.append(h('div.cd-lista', D.trancas.nomes.map((t, k) => h(`p.cd-${l[k]}`, h('i'), h('span', ['emperra', 'aberta'].includes(l[k]) ? D.trancas.faltam[k] : t))))); sobre(c, true); return c; };
  return {
    /** The account appears in full. What gives the person away becomes a golden bar, one piece at a time. The fact stays */
    relato() { let i = 0; sobre(h('div.cd-papel', h('p', caso.relato.map(p => typeof p === 'string' ? p : h('span.cd-tira', n(i++), h('span', p[0]), h('i', D.tiras[p[1]]))), h('b', caso.fato)))); },
    /** The paper shrinks and becomes a golden dot in the centre. The person loses their face, enters the honeycomb, and the whole honeycomb is shuffled */
    some() {
      palco.firstElementChild?.classList.add('cd-encolhe'); lugar.classList.remove('cd-coberto'); acende('.cd-malha', 'com-gente'); acende('.cd-eu', 'sumiu'); acende('.cd-fato');
      // Each ring turns one way, like the dial of a safe. All the hexagons are alike: in the end, no one knows which was which
      const roda = (k, i, s) => aneis[k][(i + s + 6 * k * 9) % (6 * k)], casas = k => (k % 2 ? 1 : -1) * (2 + k % 3);
      acha('.cd-malha')?.querySelectorAll('g').forEach(e => { const k = +e.dataset.k, i = +e.dataset.i, p = aneis[k][i]; if (!k || k > GIRA) return; const passos = Math.abs(casas(k)), lado = Math.sign(casas(k)); anima(e, Array.from({ length: passos + 1 }, (_, s) => { const q = roda(k, i, s * lado); return { transform: px([q[0] - p[0], q[1] - p[1]]) }; }), { duration: 2300, delay: 1100 + k * 60, easing: 'cubic-bezier(.5, 0, .2, 1)' }); });
      const caminho = [[0, 0], aneis[1][fora], aneis[2][(fora * 2 + 3) % 12], aneis[3][(fora * 3 + 7) % 18], aneis[4][(fora * 4 + 13) % 24], aneis[casa[0]][casa[1]]];
      anima(acha('.cd-eu'), caminho.map(p => ({ transform: px(p) })), { duration: 2500, delay: 1000, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'both' });
    },
    foto() { apaga('.cd-malha', 'com-gente'); const f = h('div.cd-foto'); f.innerHTML = `<svg viewBox="0 0 120 78">${FOTO[caso.id] ?? FOTO.crime}</svg>`; sobre(h('div.cd-revela', f, h('div.cd-etiquetas', (caso.limpa?.slice(1) ?? D.foto.etiquetas).map((t, i) => h('span', n(i), t))))); },
    separa() { sobre(h('div.cd-separa', caso.separa.map(([k, t], i) => h(`div.cd-s-${k}`, n(i), h('span', t), h('b', D.separa[k]))))); },
    /** 1, 7 and all of them. The dots light up out of order, and only at the end can one see they were a drawing */
    rastro() { sobre(null); const conta = k => { const [x, y] = ['.cd-n', '.cd-r'].map(acha); if (x) { x.textContent = k; y.textContent = D.relatos(k); } }; acende('.cd-conta'); for (const s of ['.cd-teia', '.cd-vistos']) acende(s); if (calmo()) return conta(total); const t0 = performance.now(); let parei = 0, antes = t0; const anda = t => { if (!lugar.isConnected || !acha('.cd-vistos.aceso')) return; if (parada) parei += t - antes; antes = t; const s = t - t0 - parei; conta(s < 500 ? 1 : s < 1900 ? Math.min(7, 1 + Math.floor((s - 500) / 150)) : Math.min(total, 7 + Math.floor((s - 1900) / cada))); if (s < 4300) requestAnimationFrame(anda); }; requestAnimationFrame(anda); },
    /** Those who were already there: one light goes on at a time. With the last sentence, the threads reach the center */
    rede(n) { for (const s of ['.cd-conta', '.cd-teia', '.cd-vistos']) apaga(s); lugar.querySelectorAll('.cd-ponta')[n]?.classList.add('aceso'); if (n === caso.rede.length - 1) acende('.cd-rede', 'junta'); },
    lacre(codigo) { for (const s of ['.cd-conta', '.cd-rede']) apaga(s); apaga('.cd-rede', 'junta'); lugar.querySelectorAll('.cd-ponta').forEach(e => e.classList.remove('aceso')); sobre(h('div.cd-cartao', h('span.cd-lacre'), h('p.cd-codigo', [...codigo].map((c, i) => h('span', n(i), c))), h('p', D.lacre.guarde))); },
    chega() { sobre(null); for (const s of ['.cd-quem', '.cd-rota']) acende(s); anima(acha('.cd-pacote'), [{ transform: px([0, 0]), opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 1, offset: .85 }, { transform: px(L.quem), opacity: 0 }], { duration: 1500, delay: 500, easing: 'cubic-bezier(.45, 0, .2, 1)' }); },
    volta(codigo) { acende('.cd-quem', 'respondeu'); sobre(h('div.cd-cartao.cd-aberto', h('p.cd-codigo', codigo), h('p.cd-olho', D.volta.olho), h('p.cd-dito', caso.resposta))); },
    /** From what is in plain sight up to whoever profits: the chain climbs, one link at a time, and the light stops at whoever is at the top */
    quem() { sobre(h('div.cd-cadeia', caso.quem.elos.map((t, i, l) => h(`div${i === l.length - 1 ? '.cd-alvo' : ''}`, n(i), h('i'), h('span', t)))), true); },
    /** Whoever should have acted kept silent. The case does not wait: it goes up to whoever has power over them */
    cobra() { const { quem, desculpa, acima } = caso.cobra; sobre(h('div.cd-cobra', h('div.cd-acima', h('span', acima), h('b', D.cobra.subiu)), h('i.cd-sobe'), h('div.cd-calou', h('span', quem), h('b', desculpa))), true); },
    /** The three locks. This turn's one spins and settles; the one still to do tries, goes back, and stays in sight */
    tranca(qual, gira) { cofre(k => k === qual ? (gira ? 'gira' : 'emperra') : k > qual ? 'espera' : caso.aberta === k ? 'aberta' : 'fechada'); },
    retorno(i) { sobre(h('div.cd-cartao.cd-retorno', h('div.cd-marcas', D.retorno.map((_, k) => h(`i${k <= i ? '.foi' : ''}`))), h('p.cd-dito', caso.volta[i]))); },
    /** The end: all three in place, the bolt drops and the case closes. Or one is missing, and the screen says which */
    fecho() { cofre(k => caso.aberta === k ? 'aberta' : 'fechada').classList.add(caso.aberta === undefined ? 'cd-inteiro' : 'cd-falta'); },
    /** Nobody knows which one is the person: the Guard's light covers the whole hive, from the center out */
    guarda() { sobre(null); for (const s of ['.cd-teia', '.cd-vistos', '.cd-rota']) apaga(s); acende('.cd-malha', 'com-gente'); acende('.cd-malha'); acende('.cd-cerco'); },
    pausada(sim) { parada = sim; for (const a of andando) { if (sim) a.pause(); else a.play(); } }
  };
}
