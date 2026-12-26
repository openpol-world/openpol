// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Takes the pictures of the press kit again: node imprensa/kit/fotos.mjs [folder] [only these, with commas]. Then run montar.mjs, and look at each picture.
// The face (neocop.png) is not made here: it comes from design/identidade/neocop.py, at 1,600 pixels.
// The screens come from the live site or, with SITE=http://127.0.0.1:port/ before the command, from the finished copy that is about to go there. Only the address of the site answers: the visit counter and the AI server are blocked, and no question is sent.
// Every screen with a made-up case carries the SELO sentence inside the picture, one on each panel. Without it, the program stops.
import { execFileSync, spawn } from 'node:child_process'; import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
import { gravar, ler } from './png.mjs'; import { IMAGENS } from './montar.mjs';
export const SELO = { pt: 'Demonstração. Caso inventado.', en: 'Demonstration. Made-up case.' }, COM_CASO = ['tela-delegacia', 'tela-denuncia'], PAINEIS = { 'tela-delegacia': ['.dg-conversa', '.dg-cena'], 'tela-denuncia': ['.dg-conversa', '.dg-cena'], 'tela-detento': ['.cr'] };
const SITE = process.env.SITE ?? 'https://openpol-world.github.io/openpol/', CASA = new URL('../../', import.meta.url).href, leve = (png, passo = 6) => gravar(ler(png), passo), dorme = ms => new Promise(r => setTimeout(r, ms));
// The country on the screens is the same in both languages
const FUSO = 'America/Jamaica';
const LINGUAS = {
  pt: { raiz: 'pt/', local: 'pt', golpe: 'Paguei um golpe', perigo: 'Perigo agora', pergunta: 'O que é a OpenPOL?', capa: 'capa.png' },
  en: { raiz: '', local: 'en', golpe: 'I paid a scammer', perigo: 'Danger now', pergunta: 'What is OpenPOL?', capa: 'capa.en.png' }
};

const programa = [process.env.NAVEGADOR, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(x => x && existsSync(x));
if (!programa) throw new Error('Não achei Edge nem Chrome. Diga onde está em NAVEGADOR.');
const FLAGS = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--disable-sync', '--disable-breakpad', '--disable-background-networking', '--mute-audio'], novoPerfil = () => mkdtempSync(join(tmpdir(), 'imprensa-')), semPerfil = p => { try { rmSync(p, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch { /* the system cleans up later */ } };
/** A still page, with nothing to play. The Plan, in high resolution, blocks the capture any other way. Here, outside the site, no address exists */
function parada(arquivo, url, l, w, h, passo) {
  const perfil = novoPerfil(), cru = join(perfil, 'foto.png');
  try { execFileSync(programa, [...FLAGS, `--lang=${LINGUAS[l].local}`, '--force-device-scale-factor=2', `--window-size=${w},${h}`, '--virtual-time-budget=8000', `--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE ${new URL(SITE).hostname}`, `--user-data-dir=${perfil}`, `--screenshot=${cru}`, url], { stdio: 'ignore', timeout: 90000 }); writeFileSync(arquivo, leve(readFileSync(cru), passo)); console.log(arquivo); } finally { semPerfil(perfil); }
}

async function navegador() {
  const perfil = novoPerfil(), porta = 9391, nav = spawn(programa, [...FLAGS, `--remote-debugging-port=${porta}`, `--user-data-dir=${perfil}`, 'about:blank'], { stdio: 'ignore' });
  let alvo; for (let i = 0; i < 160 && !alvo; i++) { await dorme(500); try { alvo = (await (await fetch(`http://127.0.0.1:${porta}/json`)).json()).find(t => t.type === 'page'); } catch { /* ainda abrindo */ } }
  const ws = new WebSocket(alvo.webSocketDebuggerUrl), espera = new Map(); await new Promise(r => { ws.onopen = r; }); let n = 0;
  const cdp = (method, params = {}, segundos = 20) => new Promise((ok, no) => { const id = ++n; espera.set(id, [ok, no]); ws.send(JSON.stringify({ id, method, params })); setTimeout(() => no(new Error(`demorou: ${method}`)), segundos * 1000).unref(); });
  ws.onmessage = e => {
    const m = JSON.parse(e.data); if (m.id) { const [ok, no] = espera.get(m.id); return m.error ? no(new Error(m.error.message)) : ok(m.result); }
    if (m.method !== 'Fetch.requestPaused') return; const { requestId, request: { url } } = m.params, pode = url.startsWith(SITE) || url.startsWith(CASA) || /^(data|blob):/.test(url);
    cdp(pode ? 'Fetch.continueRequest' : 'Fetch.failRequest', { requestId, ...(pode ? {} : { errorReason: 'BlockedByClient' }) }).catch(() => {});
  };
  await cdp('Page.enable'); await cdp('Runtime.enable'); await cdp('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
  await cdp('Page.addScriptToEvaluateOnNewDocument', { source: "Object.defineProperty(Navigator.prototype, 'globalPrivacyControl', { get: () => true }); navigator.sendBeacon = () => true;" });
  const js = async x => { const r = await cdp('Runtime.evaluate', { expression: `(async () => { ${x} })()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? 'erro na página'); return r.result.value; };
  return {
    js, tela: (width, height, deviceScaleFactor) => cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor, mobile: false }),
    async lugar(L) { await cdp('Emulation.setLocaleOverride', { locale: L.local }); await cdp('Emulation.setTimezoneOverride', { timezoneId: FUSO }); },
    async ir(url, ms) { await cdp('Page.navigate', { url: 'about:blank' }); await cdp('Page.navigate', { url }); await dorme(ms); },
    tocar: nome => js(`const nome = ${JSON.stringify(nome)}, b = [...document.querySelectorAll('button')].find(b => b.offsetWidth && b.textContent.trim() === nome); if (!b) throw new Error('não achei o botão ' + nome); b.click();`),
    async foto(f, passo) { writeFileSync(f, leve(Buffer.from((await cdp('Page.captureScreenshot', { format: 'png' })).data, 'base64'), passo)); console.log(f); },
    vazado: () => cdp('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } }),
    async fim() { await Promise.race([cdp('Browser.close').catch(() => {}), dorme(4000)]); await dorme(1000); /* only the browser this program opened */ if (nav.exitCode === null) { if (process.platform === 'win32') try { execFileSync('taskkill', ['/T', '/F', '/PID', String(nav.pid)], { stdio: 'ignore' }); } catch { /* already closed */ } else nav.kill(); } semPerfil(perfil); }
  };
}

/** The sentence goes at the top of each panel, so it is still there if someone crops the picture. It only counts if it can be seen: the page hides what is not its own */
const selar = (n, l, paineis) => n.js(`return ${JSON.stringify(paineis)}.filter(onde => {
  const painel = document.querySelector(onde), s = document.createElement('div'); s.textContent = ${JSON.stringify(SELO[l])}; painel.append(s); const q = painel.getBoundingClientRect();
  s.style.cssText = 'position:fixed;z-index:99999;padding:6px 14px;border-radius:99px;background:#0f1931;color:#e9cf72;font:700 16px/1.3 var(--letra, sans-serif);white-space:nowrap;margin:0;left:auto;right:auto;top:' + (q.top + 9) + 'px;' + (onde === '.cr' ? 'left:' + (q.left + 22) + 'px' : 'right:' + (document.documentElement.clientWidth - q.right + 22) + 'px');
  const v = s.getBoundingClientRect(); return v.width > 200 && v.left > q.left && v.right < q.right && [[4, 14], [v.width / 2, v.height / 2], [v.width - 4, 14]].every(([x, y]) => document.elementFromPoint(v.left + x, v.top + y) === s);
}).length;`);

const TELAS = {
  'tela-inicio': async (n, L, l) => { await n.ir(`${SITE}${L.raiz}?l=${l}#inicio`, 7000); },
  'tela-delegacia': async (n, L, l) => { await n.ir(`${SITE}${L.raiz}porta/?l=${l}`, 5000); await n.tocar(L.golpe); await dorme(24000); },
  'tela-denuncia': async (n, L, l) => { await n.ir(`${SITE}${L.raiz}porta/?l=${l}#denuncia`, 5000); },
  'tela-casos': async (n, L, l) => { await n.ir(`${SITE}${L.raiz}casos/?l=${l}`, 9000); },
  'tela-agentes': async (n, L, l) => { await n.ir(`${SITE}${L.raiz}agentes/?l=${l}`, 9000); },
  'tela-detento': async (n, L, l) => { await n.ir(`${SITE}${L.raiz}carceragem/?l=${l}`, 8000); },
  'tela-escuta': async (n, L, l) => { await n.ir(`${SITE}${L.raiz}contatos/?l=${l}`, 3000); await n.js("sessionStorage.setItem('openpol-neo-lugar', '[0.97,0.05]')"); await n.ir(`${SITE}${L.raiz}carceragem/laboratorio/?l=${l}`, 5000); await n.js("document.querySelector('#escuta .lb-mesa .op-botao').click()"); await dorme(2500); await n.js("const b = document.querySelector('#escuta input[type=range]'); b.value = b.max; b.dispatchEvent(new Event('input', { bubbles: true }))"); await dorme(3000); },
  'tela-neocop': async (n, L, l) => { await n.tela(1024, 640, 2.8125); await n.ir(`${SITE}${L.raiz}contatos/?l=${l}`, 3000); await n.js("sessionStorage.setItem('openpol-neo-lugar', '[0.56,0.8]')"); await n.ir(`${SITE}${L.raiz}?l=${l}#inicio`, 7000); await n.js("document.querySelector('.nc-rosto').click()"); await dorme(16000); await n.js(`const c = document.querySelector('.nc-campo input'); c.value = ${JSON.stringify(L.pergunta)}; c.focus({ preventScroll: true });`); await dorme(500); },
  'tela-contatos': async (n, L, l) => { await n.ir(`${SITE}${L.raiz}contatos/?l=${l}`, 5000); await n.tocar(L.perigo); await dorme(1500); }
};

/** Each screen has its own browser, and three chances: in high resolution, the capture sometimes gets stuck */
async function tirar(arquivo, prepara, passo) {
  for (let vez = 1; ; vez++) { const n = await navegador(); try { await prepara(n); await n.foto(arquivo, passo); return; } catch (e) { if (vez === 3) throw e; console.log(`${e.message}. Tento de novo.`); } finally { await n.fim(); } }
}

/** The symbol comes from the drawings of the house: the SVG is a copy, and the PNG has 2,000 pixels and a transparent background */
async function simbolo(pasta, nome, origem) {
  const svg = readFileSync(new URL(`../../design/identidade/svg/${origem}.svg`, import.meta.url), 'utf8'); writeFileSync(join(pasta, `${nome}.svg`), svg);
  await tirar(join(pasta, `${nome}.png`), async n => { await n.tela(1000, 1000, 2); await n.vazado(); await n.ir('about:blank', 300); await n.js(`document.body.style.margin = 0; document.body.innerHTML = ${JSON.stringify(svg)}; document.querySelector('svg').style.cssText = 'display:block;width:1000px;height:1000px'; await new Promise(r => setTimeout(r, 300));`); }, 1);
}
/** The thumbnails of the press page, in mini/. They do not go into the .zip. The dark symbol gets a light background, because the page is dark */
async function miniaturas(pasta, nomes) {
  mkdirSync(join(pasta, 'mini'), { recursive: true }); const n = await navegador();
  try {
    await n.ir('about:blank', 300);
    for (const f of nomes) {
      const dados = await n.js(`const i = new Image(); i.src = 'data:image/png;base64,${readFileSync(join(pasta, f)).toString('base64')}'; await i.decode(); const largo = 640, c = document.createElement('canvas'); c.width = largo; c.height = Math.round(largo * i.naturalHeight / i.naturalWidth); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; ${f === 'simbolo.png' ? "g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, c.width, c.height); g.drawImage(i, 80, 80, 480, 480);" : 'g.drawImage(i, 0, 0, c.width, c.height);'} return c.toDataURL('image/webp', .82).split(',')[1];`);
      writeFileSync(join(pasta, 'mini', f.replace('.png', '.webp')), Buffer.from(dados, 'base64'));
    }
  } finally { await n.fim(); }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const pasta = process.argv[2] ?? fileURLToPath(new URL('.', import.meta.url)), so = process.argv[3]?.split(','), quer = nome => !so || so.includes(nome);
  for (const [nome, origem] of [['simbolo', 'simbolo-claro'], ['simbolo-fundo-escuro', 'simbolo-noite']]) if (quer(nome)) await simbolo(pasta, nome, origem);
  for (const [l, L] of Object.entries(LINGUAS)) {
    for (const [nome, prepara] of Object.entries(TELAS)) if (quer(`${nome}-${l}`)) await tirar(join(pasta, `${nome}-${l}.png`), async n => {
      await n.lugar(L); await n.tela(1440, 900, 2); await prepara(n, L, l); if (PAINEIS[nome] && await selar(n, l, PAINEIS[nome]) !== PAINEIS[nome].length) throw new Error(`${nome} ficou sem o selo`);
    });
    const frase = readFileSync(new URL('../../design/identidade/capa.mjs', import.meta.url), 'utf8').match(new RegExp(`'${L.capa}': '([^']+)'`))[1];
    if (quer(`tela-plano-${l}`)) parada(join(pasta, `tela-plano-${l}.png`), `${SITE}${L.raiz}plano/?l=${l}`, l, 1440, 900);
    if (quer(`capa-${l}`)) parada(join(pasta, `capa-${l}.png`), `${CASA}design/identidade/capa.html?frase=${encodeURIComponent(frase)}`, l, 1200, 630, 4);
  }
  await miniaturas(pasta, IMAGENS.filter(f => f.endsWith('.png') && f !== 'simbolo-fundo-escuro.png' && (!so || so.includes(f.replace('.png', '')) || so.includes('mini'))));
}
