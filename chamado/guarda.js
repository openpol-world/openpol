// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The conversation with NeoCOP goes on when the page changes: only in this tab, only in this visit, and only after the yes.
// It stays in this browser's sessionStorage: closing the tab erases it. Half an hour without use erases it too, and danger or Stop erases it at once.
const CHAVE = 'openpol-neocop', VENCE = 30 * 60_000;
const cofre = () => { try { return globalThis.sessionStorage ?? null; } catch { return null; } };
export function ler(agora = Date.now(), s = cofre()) {
  try { const x = JSON.parse(s.getItem(CHAVE)); if (x?.v === 1 && agora - x.quando < VENCE && Array.isArray(x.turnos)) return x; } catch { }
  apagar(s); return null;
}
/** resto: the sentences not yet said, with the sound. If it does not fit, it goes without the sound */
export function guardar({ turnos, voz, aberta, resto = [], clipe = false }, agora = Date.now(), s = cofre()) {
  for (const r of [resto, resto.map(({ audio, ...f }) => f), []]) try { s.setItem(CHAVE, JSON.stringify({ v: 1, quando: agora, turnos, voz, aberta, resto: r, clipe })); return true; } catch { /* full or forbidden */ }
  return false;
}
export function apagar(s = cofre()) { try { s.removeItem(CHAVE); } catch { } }
export function prazo({ aoVencer, agora = () => Date.now(), marcar = (f, ms) => setTimeout(f, ms), soltar = id => clearTimeout(id) }) {
  let uso = agora(), id = null; const desde = quando => { uso = quando; soltar(id); id = marcar(venceu, Math.max(0, VENCE - (agora() - uso)) + 50); };
  function venceu() { if (agora() - uso < VENCE) { desde(uso); return false; } soltar(id); aoVencer(); return true; }
  return { usou: () => desde(agora()), desde, venceu, get uso() { return uso; } };
}
