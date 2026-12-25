// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import { VOTO } from '../conselho/marco.js';
// The drawn ending that links a donation to a notice made before it: the last four digits of the amount, in satoshis.
/** From 1001 to 9999, never a round number: a round amount is what anyone would send. */
export function sortearFinal(sorte = () => crypto.getRandomValues(new Uint32Array(1))[0]) { let n; do n = 1000 + sorte() % 9000; while (n % 100 === 0); return String(n); }
/** Does the amount reach the notice's hours? `valor` in satoshis, `dolar` = bitcoin price on payment day. No price means no. With 0 hours any amount works and adds nothing. */
export const bastou = (valor, dolar, horas) => Number.isInteger(horas) && horas >= 0 && valor * dolar >= Math.round(horas * VOTO.hora * (1 - VOTO.folga) * 1e8);
export function menorValor(final, dolar, horas) { const pede = Math.ceil(horas * VOTO.hora * 1e8 / dolar), v = Math.floor(pede / 10000) * 10000 + Number(final); return v < pede ? v + 10000 : v; }
const VENCE = VOTO.vence * 3600;
/** The payment must end with the notice's ending, enter the public record after it, within 48 hours, and reach its hours. `quando` and `aviso` in seconds. */
export const confere = ({ valor, quando, dolar }, { final, aviso, horas }) => bastou(valor, dolar, horas) && /^[1-9]\d{3}$/.test(final) && !/00$/.test(final) && valor > 0 && String(valor).padStart(4, '0').slice(-4) === final && quando > aviso && quando - aviso <= VENCE;
/** One payment counts for one person, one notice for one payment. An ending another account holds and is still valid is refused, so nobody rides on another's donation.
 * Each account has one open notice: a new one cancels the old, even if refused, so nobody keeps all the endings.
 * avisos: [{ conta, final, aviso, horas }]. envios: [{ id, valor, quando, dolar }]. */
export function horasPelaDoacao(avisos, envios) {
  const abertos = new Map(), contam = [], recusados = [], usados = new Set(), fila = [...envios].sort((a, b) => a.quando - b.quando), ordem = [...avisos].sort((x, y) => x.aviso - y.aviso), depois = new Map(), ate = new Map();
  for (const a of [...ordem].reverse()) { const c = a.conta.toLowerCase(); ate.set(a, Math.min(a.aviso + VENCE, depois.get(c) ?? Infinity)); depois.set(c, a.aviso); }
  for (const a of ordem) {
    const conta = a.conta.toLowerCase(), iguais = abertos.get(a.final) ?? [];
    if (iguais.some(b => b.conta !== conta && b.ate > a.aviso && !(b.usado < a.aviso))) { recusados.push(a.conta); continue; }
    const e = fila.find(x => !usados.has(x.id) && x.quando <= ate.get(a) && confere(x, a)); abertos.set(a.final, [...iguais, { conta, ate: ate.get(a), usado: e?.quando }]);
    if (e) { usados.add(e.id); contam.push({ conta: a.conta, envio: e.id, horas: a.horas }); }
  }
  return { contam, recusados };
}
