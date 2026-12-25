// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The drawing of the sky: where each light sits and how the lines glow. Always the same for the same cases.
export function posicionar(todos, fios, { largura, altura, folga = 46, borda = [60, 60, 60, 60] }) {
  const presos = new Set(fios.flatMap(f => [f.de, f.para])), nos = todos.filter(n => presos.has(n.id)), sos = todos.filter(n => !presos.has(n.id));
  let semente = 417; const sorte = () => (semente = (semente * 16807) % 2147483647) / 2147483647;
  const grupos = [...new Set(nos.map(n => n.grupo).filter(Boolean))], centro = new Map(grupos.map((g, i) => { const a = i / grupos.length * 6.283 - 2.2; return [g, [Math.cos(a) * .3, Math.sin(a) * .3]]; }));
  const p = nos.map((n, i) => { const c = n.grupo ? centro.get(n.grupo) : [Math.cos(i * 2.4) * .62, Math.sin(i * 2.4) * .62]; return { x: c[0] + sorte() * .12, y: c[1] + sorte() * .12, vx: 0, vy: 0 }; });
  const onde = new Map(nos.map((n, i) => [n.id, i])), liga = fios.map(f => [onde.get(f.de), onde.get(f.para), f.fraco ? .004 : .05]), k = .021 * Math.sqrt(48 / nos.length);
  for (let passo = 0; passo < 700; passo++) {
    const frio = 1 - passo / 700;
    for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) { let dx = p[i].x - p[j].x, dy = p[i].y - p[j].y; const d2 = dx * dx + dy * dy + 1e-4, mesmo = nos[i].grupo && nos[i].grupo === nos[j].grupo, f = k * k * (mesmo ? .8 : 2.6) / d2; dx *= f; dy *= f; p[i].vx += dx; p[i].vy += dy; p[j].vx -= dx; p[j].vy -= dy; }
    for (const [a, b, forca] of liga) { const dx = p[b].x - p[a].x, dy = p[b].y - p[a].y; p[a].vx += dx * forca; p[a].vy += dy * forca; p[b].vx -= dx * forca; p[b].vy -= dy * forca; }
    p.forEach((q, i) => { const g = nos[i].grupo ? .012 : .006; q.vx -= q.x * g; q.vy -= q.y * g; const v = Math.hypot(q.vx, q.vy), teto = .05 * frio + .002, m = v > teto ? teto / v : 1; q.x += q.vx * m; q.y += q.vy * m; q.vx *= .6; q.vy *= .6; });
  }
  const xs = p.map(q => q.x), ys = p.map(q => q.y), mx = Math.min(...xs), Mx = Math.max(...xs), my = Math.min(...ys), My = Math.max(...ys), [c, d, b, e] = borda;
  const r = p.map(q => ({ x: e + (q.x - mx) / (Mx - mx || 1) * (largura - e - d), y: c + (q.y - my) / (My - my || 1) * (altura - c - b) }));
  for (let v = 0; v < 260; v++) { let mexeu = false; for (let i = 0; i < r.length; i++) for (let j = i + 1; j < r.length; j++) { let dx = r[i].x - r[j].x, dy = r[i].y - r[j].y; const dist = Math.hypot(dx, dy) || .01; if (dist < folga) { const m = (folga - dist) / 2 + .2; dx = dx / dist * m || m; dy = dy / dist * m; r[i].x += dx; r[i].y += dy; r[j].x -= dx; r[j].y -= dy; mexeu = true; } } for (const q of r) { q.x = Math.min(largura - d, Math.max(e, q.x)); q.y = Math.min(altura - b, Math.max(c, q.y)); } if (!mexeu) break; }
  for (const n of sos) {
    let melhor = null, longe = -1;
    for (let i = 0; i < 260; i++) { const x = e + sorte() * (largura - e - d), y = c + sorte() * (altura - c - b), perto = Math.min(...r.map(q => Math.hypot(q.x - x, q.y - y))); if (perto > longe) { longe = perto; melhor = { x, y }; } }
    r.push(melhor);
  }
  return new Map([...nos, ...sos].map((n, i) => [n.id, { x: r[i].x, y: r[i].y }]));
}

export class Ceu {
  #tela; #c; #cores; #quadro = 0; #antes = 0; #pede = true; #t0 = performance.now();
  constructor(tela, calmo) { this.#tela = tela; this.#c = tela.getContext('2d'); this.calmo = calmo; const s = getComputedStyle(tela), v = n => s.getPropertyValue(n).trim(); this.#cores = { ceu: v('--ceu') || '#86b1ff', luz: v('--luz') || '#e9cf72', texto: v('--texto') || '#f4f1ea', suave: v('--suave') || '#b9c1d1' }; this.nasceu = new Map(); document.addEventListener('visibilitychange', () => this.pintar()); }
  mostrar(cena) { const agora = performance.now(); for (const n of cena.nos) if (!this.nasceu.has(n.id)) this.nasceu.set(n.id, agora); for (const id of this.nasceu.keys()) if (!cena.nos.some(n => n.id === id)) this.nasceu.delete(id); this.cena = cena; this.pintar(); }
  medir(l, a) { this.z = l < 700 ? 1 : 1.35; const d = Math.min(devicePixelRatio || 1, 2); this.#tela.width = l * d; this.#tela.height = a * d; this.l = l; this.a = a; this.d = d; }
  pintar() { cancelAnimationFrame(this.#quadro); this.#pede = true; if (this.cena && this.l) this.#quadro = requestAnimationFrame(t => this.#pinta(t)); }
  #brilho(x, y, r, cor, a) { const c = this.#c, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, cor); g.addColorStop(1, 'transparent'); c.globalAlpha = a; c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  #pinta(t) {
    if (!this.#pede && t - this.#antes < 30) { this.#quadro = requestAnimationFrame(x => this.#pinta(x)); return; } this.#antes = t; this.#pede = false;
    const c = this.#c, { nos, fios, onde, foco } = this.cena, k = this.#cores, s = (t - this.#t0) / 1000, tem = foco?.size > 0;
    const idade = id => this.calmo ? 1 : Math.min(1, (t - (this.nasceu.get(id) ?? 0)) / 900), dentro = id => !tem || foco.has(id);
    c.setTransform(this.d, 0, 0, this.d, 0, 0); c.clearRect(0, 0, this.l, this.a); c.lineCap = 'round';
    for (const n of nos) if (n.tipo === 'sinal' && !n.comum) { const p = onde.get(n.id); this.#brilho(p.x, p.y, 150 * this.z, '#2a5fc9', (dentro(n.id) ? .24 : .13) * idade(n.id)); }
    fios.forEach((f, i) => {
      const a = onde.get(f.de), b = onde.get(f.para), v = Math.min(idade(f.de), idade(f.para)), vivo = tem && foco.has(f.de) && foco.has(f.para), dx = b.x - a.x, dy = b.y - a.y, mx = a.x + dx / 2 - dy * .12, my = a.y + dy / 2 + dx * .12;
      const ate = v, x2 = a.x + dx * ate, y2 = a.y + dy * ate;
      c.beginPath(); c.moveTo(a.x, a.y); c.quadraticCurveTo(a.x + (mx - a.x) * ate, a.y + (my - a.y) * ate, x2, y2);
      c.setLineDash(f.comum ? [1, 7] : f.parecido ? [8, 6] : []); c.strokeStyle = vivo ? (f.comum ? k.texto : k.luz) : f.comum ? k.suave : k.ceu;
      if (vivo && !f.comum) { c.globalAlpha = .16; c.lineWidth = 7; c.stroke(); }
      c.globalAlpha = vivo ? .95 : tem ? .26 : f.comum ? .4 : .6; c.lineWidth = (vivo ? 2.2 : 1.3) * this.z; c.stroke(); c.setLineDash([]);
      if (!this.calmo && !f.comum && v === 1 && (vivo || !tem)) { const u = (s * .22 + i * .37) % 1.6; if (u < 1) { const w = 1 - u, px = w * w * a.x + 2 * w * u * mx + u * u * b.x, py = w * w * a.y + 2 * w * u * my + u * u * b.y; this.#brilho(px, py, vivo ? 9 : 6, vivo ? '#fbefc9' : k.ceu, Math.sin(u * 3.14) * (vivo ? 1 : .8)); } }
    });
    for (const n of nos) {
      const p = onde.get(n.id), v = idade(n.id), claro = dentro(n.id), vivo = tem && claro, z = this.z; c.setLineDash([]);
      if (n.tipo === 'sinal') { this.#brilho(p.x, p.y, 26 * z, vivo && !n.comum ? k.luz : k.ceu, (claro ? .55 : .2) * v * (n.comum ? .4 : 1)); c.globalAlpha = claro ? v : .5; c.strokeStyle = vivo && !n.comum ? k.luz : n.comum ? k.suave : k.ceu; c.lineWidth = 2.4; c.fillStyle = '#04070f'; c.beginPath(); c.arc(p.x, p.y, 6.5 * z, 0, 7); c.fill(); c.stroke(); continue; }
      const pulsa = this.calmo || n.estado !== 'acao' ? 1 : 1 + .16 * Math.sin(s * 2.2 + p.x), chega = v < 1 ? 1 + (1 - v) * 2.4 : 1;
      this.#brilho(p.x, p.y, (n.estado === 'vigilia' ? 20 : 34) * z * pulsa * chega, '#fff3d0', (claro ? n.estado === 'vigilia' ? .32 : .65 : .2) * v);
      c.globalAlpha = (claro ? 1 : .55) * v; c.fillStyle = vivo ? '#fbefc9' : k.texto; c.beginPath(); c.arc(p.x, p.y, 3.9 * z, 0, 7); c.fill();
      c.strokeStyle = vivo ? k.luz : k.texto; c.globalAlpha *= .75; c.lineWidth = 1.4; c.beginPath(); if (n.estado === 'solucionado') c.arc(p.x, p.y, 10 * z, 0, 7); else c.arc(p.x, p.y, 10 * z, -.9, 4.1); c.stroke();
    }
    c.globalAlpha = 1; const nasce = [...this.nasceu.values()].some(x => t - x < 950);
    if (!document.hidden && (!this.calmo || nasce)) this.#quadro = requestAnimationFrame(x => this.#pinta(x));
  }
}
